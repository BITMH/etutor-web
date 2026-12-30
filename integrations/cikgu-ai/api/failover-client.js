/**
 * public-web/integrations/cikgu-ai/api/failover-client.js
 * Penghala Pintar Dwi-Awan Sifar Kos (Primary: Modal GPU / Cloud Run -> Auto-Failover: Sandaran).
 * Menyokong penstriman SSE masa nyata dan pertukaran pelayan tanpa gangguan apabila pelayan utama
 * mencapai had kuota (HTTP 429 + X-Cikgu-Failover: hf-spaces) atau tidak dapat dihubungi.
 */

import {
  DAILY_AI_TOKEN_LIMIT,
  DEFAULT_CIKGU_CONFIG,
  loadDailyTokenState,
  loadRuntimeEndpoints,
  resolveCikguUserKey,
  resolveSupabaseAccessToken,
  saveDailyTokenState
} from "../config.js";
import { consumeSseSemakStream } from "./sse-stream-reader.js";

export class CikguFailoverClient {
  constructor() {
    this.primaryCooldownUntil = 0;
    this.activeTier = "cloud-run";
    this.lastTelemetry = null;
  }

  _resolveCandidateOrder() {
    const { mode, primaryUrl, backupUrl } = loadRuntimeEndpoints();
    if (mode === "hf-spaces") {
      return backupUrl
        ? [{ tier: "hf-spaces", url: backupUrl }]
        : [{ tier: "cloud-run", url: primaryUrl }];
    }
    if (mode === "cloud-run") {
      return [{ tier: "cloud-run", url: primaryUrl }];
    }
    const now = Date.now();
    if (now < this.primaryCooldownUntil && backupUrl) {
      return [
        { tier: "hf-spaces", url: backupUrl },
        { tier: "cloud-run", url: primaryUrl }
      ];
    }
    const list = [{ tier: "cloud-run", url: primaryUrl }];
    if (backupUrl && backupUrl !== primaryUrl) {
      list.push({ tier: "hf-spaces", url: backupUrl });
    }
    return list;
  }

  _markPrimaryFailover() {
    this.primaryCooldownUntil = Date.now() + DEFAULT_CIKGU_CONFIG.failoverCooldownMs;
    this.activeTier = "hf-spaces";
  }

  async warmup({ onFailover } = {}) {
    const candidates = this._resolveCandidateOrder();
    let lastError = null;

    for (let i = 0; i < candidates.length; i++) {
      const candidate = candidates[i];
      if (candidate.url.includes(".supabase.co/functions/v1/")) {
        const edgeData = {
          status: "ready",
          provider: "supabase-edge",
          remaining_quota_pct: 100,
          rag_documents: 2992,
          mesej: "Cikgu dah sedia di meja! Pilih subjek dan hantar soalan atau jawapan kamu."
        };
        this.activeTier = candidate.tier;
        this.lastTelemetry = {
          tier: candidate.tier,
          provider: "supabase-edge",
          remainingQuotaPct: 100,
          ragDocuments: 2992
        };
        return { ready: true, waking: false, tier: candidate.tier, data: edgeData };
      }
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), DEFAULT_CIKGU_CONFIG.warmupTimeoutMs);

      try {
        const resp = await fetch(`${candidate.url}/warmup`, {
          method: "GET",
          signal: controller.signal
        });
        clearTimeout(timer);

        const failoverHeader = resp.headers.get("X-Cikgu-Failover");
        if (resp.status === 429 && failoverHeader === "hf-spaces") {
          this._markPrimaryFailover();
          if (onFailover) onFailover("Kuota selamat Cloud Run dicapai — beralih ke Hugging Face Spaces Free.");
          continue;
        }

        if (resp.status === 503) {
          this.activeTier = candidate.tier;
          return { ready: false, waking: true, tier: candidate.tier };
        }

        if (!resp.ok) {
          throw new Error(`HTTP ${resp.status}`);
        }

        const data = await resp.json();
        this.activeTier = candidate.tier;
        this.lastTelemetry = {
          tier: candidate.tier,
          provider: data.provider || candidate.tier,
          remainingQuotaPct: data.remaining_quota_pct ?? 100,
          ragDocuments: data.rag_documents ?? 2992
        };
        return { ready: true, waking: false, tier: candidate.tier, data };
      } catch (err) {
        clearTimeout(timer);
        lastError = err;
        if (candidate.tier === "cloud-run" && candidates.length > 1) {
          this._markPrimaryFailover();
          if (onFailover) {
            onFailover("Cloud Run tidak responsif — beralih secara automatik ke Hugging Face Spaces Free.");
          }
        }
      }
    }

    return {
      ready: false,
      waking: false,
      tier: this.activeTier,
      error: lastError ? String(lastError.message || lastError) : "Pelayan belum disambungkan"
    };
  }

  async fetchStatus() {
    const candidates = this._resolveCandidateOrder();
    const results = {};
    const userKey = resolveCikguUserKey();
    await Promise.all(
      candidates.map(async (c) => {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 5000);
        try {
          const r = await fetch(`${c.url}/v1/status`, {
            signal: ctrl.signal,
            headers: { "X-Etutor-User": userKey }
          });
          clearTimeout(t);
          if (r.ok) {
            const j = await r.json();
            results[c.tier] = j;
          } else {
            results[c.tier] = { ready: false, status: r.status };
          }
        } catch {
          clearTimeout(t);
          results[c.tier] = { ready: false, offline: true };
        }
      })
    );
    return results;
  }

  async streamSemak(payload, { onMeta, onToken, onFailover } = {}) {
    const localTok = loadDailyTokenState();
    if (localTok.remaining <= 0) {
      const limErr = new Error(
        `Kuota ${localTok.limit} token AI harian anda telah penuh untuk hari ini (reset jam 12:00 tengah malam MYT). Anda masih boleh membuka 'Skema Jawapan' tanpa had!`
      );
      limErr.isDailyLimit = true;
      throw limErr;
    }

    const candidates = this._resolveCandidateOrder();
    const userKey = resolveCikguUserKey();
    let lastErr = null;

    for (let i = 0; i < candidates.length; i++) {
      const candidate = candidates[i];
      const shouldTimeoutHeaders = i < candidates.length - 1;
      let streamStarted = false;
      try {
        const jwt = resolveSupabaseAccessToken();
        const hdrs = { "Content-Type": "application/json", "X-Etutor-User": userKey };
        if (jwt) hdrs.Authorization = `Bearer ${jwt}`;
        const postSemak = async (bodyObj) => {
          const ctrl =
            shouldTimeoutHeaders && typeof AbortController !== "undefined"
              ? new AbortController()
              : null;
          const timer = ctrl ? setTimeout(() => ctrl.abort(), 32000) : null;
          try {
            return await fetch(`${candidate.url}/v1/semak`, {
              method: "POST",
              headers: hdrs,
              ...(ctrl ? { signal: ctrl.signal } : {}),
              body: JSON.stringify({ ...bodyObj, id_pengguna: userKey, stream: true })
            });
          } finally {
            if (timer !== null) clearTimeout(timer);
          }
        };

        let resp = await postSemak(payload);

        // Keserasian automatik jika pelayan sandaran masih menjalankan skema lama (markah_penuh <= 20)
        if (resp.status === 422 && (Number(payload.markah_penuh) > 20 || String(payload.jawapan_pelajar || "").length > 3800 || String(payload.skema_rasmi || "").length > 2400)) {
          resp = await postSemak({
            ...payload,
            soalan: String(payload.soalan || "").slice(0, 3800),
            jawapan_pelajar: String(payload.jawapan_pelajar || "").slice(0, 3800),
            skema_rasmi: String(payload.skema_rasmi || "").slice(0, 2400),
            konteks_skrin: String(payload.konteks_skrin || "").slice(0, 4400),
            markah_penuh: Math.max(1, Math.min(20, Math.round(Number(payload.markah_penuh) || 4)))
          });
        }

        const failoverHdr = resp.headers.get("X-Cikgu-Failover");
        // Jika Modal penuh (> 8 semakan serentak) atau kuota Cloud Run capai had: beralih ke sandaran serta-merta tanpa cooldown panjang
        if (resp.status === 429 && (failoverHdr === "cloud-run" || failoverHdr === "google-cloud")) {
          if (i < candidates.length - 1) {
            if (onFailover) {
              onFailover("Trafik GPU tinggi (>8 serentak) — melencongkan semakan ke Google Cloud secara automatik...");
            }
            continue;
          }
        }

        if ((resp.status === 429 && failoverHdr === "hf-spaces") || resp.status >= 502) {
          if (i < candidates.length - 1) {
            if (candidate.tier === "cloud-run") {
              this._markPrimaryFailover();
              if (onFailover) {
                onFailover("Beralih secara automatik ke pelayan sandaran percuma Hugging Face Spaces...");
              }
            } else if (onFailover) {
              onFailover("Pelayan sandaran tidak responsif — mencuba semula pelayan utama...");
            }
            continue;
          }
        }

        if (!resp.ok) {
          let errMsg = `Ralat pelayan (${resp.status})`;
          let isDailyCap = false;
          let isVisCap = resp.status === 402;
          try {
            const j = await resp.json();
            if (j.detail) errMsg = j.detail;
            if (j.error === "vision_paid_required") {
              isDailyCap = true;
              isVisCap = true;
            } else if (j.error === "daily_token_limit") {
              isDailyCap = true;
              saveDailyTokenState(0, j.daily_limit || DAILY_AI_TOKEN_LIMIT);
            }
          } catch {}
          const eObj = new Error(errMsg);
          if (isDailyCap) eObj.isDailyLimit = true;
          if (isVisCap) {
            eObj.isDailyLimit = true;
            eObj.isVisionLimit = true;
          }
          throw eObj;
        }

        const hdrRem = resp.headers.get("X-Cikgu-Daily-Remaining");
        const hdrLim = resp.headers.get("X-Cikgu-Daily-Limit");
        const hdrPaid = resp.headers.get("X-Cikgu-Paid-Balance");
        let syncedFromHeaders = false;
        if (hdrRem !== null && hdrRem !== "" && !isNaN(Number(hdrRem))) {
          const extra = hdrPaid !== null && hdrPaid !== "" && !isNaN(Number(hdrPaid)) ? { paidBalance: Number(hdrPaid) } : null;
          saveDailyTokenState(Number(hdrRem), Number(hdrLim) || DAILY_AI_TOKEN_LIMIT, extra);
          syncedFromHeaders = true;
        }

        this.activeTier = candidate.tier;
        const streamRes = await consumeSseSemakStream(resp, candidate.tier, {
          syncedFromHeaders,
          onMeta: (meta) => {
            streamStarted = true;
            if (onMeta) onMeta(meta);
          },
          onToken: (tok) => {
            streamStarted = true;
            if (onToken) onToken(tok);
          }
        });
        if (candidate.tier === "cloud-run") {
          this.primaryCooldownUntil = 0;
        }
        return streamRes;
      } catch (err) {
        if (err && (err.isDailyLimit || streamStarted)) throw err;
        lastErr = err;
        if (i < candidates.length - 1) {
          if (candidate.tier === "cloud-run") {
            this._markPrimaryFailover();
            if (onFailover) {
              onFailover("Sambungan utama terganggu — menyambung semula melalui Hugging Face Spaces Free...");
            }
          } else if (onFailover) {
            onFailover("Sambungan pelayan sandaran terganggu — mencuba semula pelayan utama...");
          }
          continue;
        }
        throw err;
      }
    }

    throw lastErr || new Error("Kedua-dua pelayan percuma sedang bangun. Sila klik 'Hai Cikgu' sebentar lagi.");
  }
}
