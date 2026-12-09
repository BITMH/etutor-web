/**
 * public-web/integrations/cikgu-ai/grading/paper2-batch-bridge.js
 * Jambatan semakan pukal Kertas 2 ("Semak Semua Kertas 2" — kadar rata 3 Token).
 */

import {
  DAILY_AI_TOKEN_LIMIT,
  loadDailyTokenState,
  loadRuntimeEndpoints,
  resolveCikguUserKey,
  resolveSupabaseAccessToken,
  saveDailyTokenState
} from "../config.js";
import { detectSubjectFromText, resolveStudentLoginName } from "../sensor/iframe-screen-sensor.js";
import { postTokenSyncToIframe } from "./paper2-bridge.js";

function postToQuizIframe_(targetWin, replyOrigin, payload) {
  try {
    targetWin.postMessage(payload, replyOrigin || "*");
  } catch {}
}

function syncWalletAfterBatch_(resp, data) {
  const prev = loadDailyTokenState();
  const hRem = resp && resp.headers ? resp.headers.get("X-Cikgu-Daily-Remaining") : null;
  const hLim = resp && resp.headers ? resp.headers.get("X-Cikgu-Daily-Limit") : null;
  const hPaid = resp && resp.headers ? resp.headers.get("X-Cikgu-Paid-Balance") : null;
  const nextRem = (hRem !== null && hRem !== "" && !isNaN(Number(hRem)))
    ? Number(hRem)
    : (data && typeof data.daily_remaining === "number" ? data.daily_remaining : Math.max(0, prev.remaining - 3));
  const nextLim = (hLim !== null && hLim !== "" && !isNaN(Number(hLim)))
    ? Number(hLim)
    : (data && typeof data.daily_limit === "number" ? data.daily_limit : (prev.limit || DAILY_AI_TOKEN_LIMIT));
  const extra = (hPaid !== null && hPaid !== "" && !isNaN(Number(hPaid)))
    ? { paidBalance: Number(hPaid) }
    : (data && typeof data.paid_balance === "number" ? { paidBalance: data.paid_balance } : null);
  const st = saveDailyTokenState(nextRem, nextLim, extra);
  postTokenSyncToIframe(st);
  try {
    window.dispatchEvent(new CustomEvent("etutor:wallet-synced", {
      detail: {
        remaining: st.remaining,
        limit: st.limit,
        paidBalance: st.paidBalance,
        freeDailyRemaining: st.freeDailyRemaining,
        freeMonthlyRemaining: st.freeMonthlyRemaining
      }
    }));
  } catch {}
  return st;
}

export async function handlePaper2BatchGradeRequest(ev, d) {
  const frame = document.getElementById("examIframe");
  if (!frame || !frame.contentWindow || !ev || ev.source !== frame.contentWindow) return;
  if (ev.origin !== "null" && ev.origin !== window.location.origin) return;
  const targetWin = frame.contentWindow;
  const replyOrigin = ev.origin && ev.origin !== "null" ? ev.origin : "*";

  const items = Array.isArray(d.items) ? d.items.slice(0, 30) : [];
  if (items.length === 0) {
    postToQuizIframe_(targetWin, replyOrigin, {
      type: "ETUTOR_AI_BATCH_GRADE_ERR",
      message: "Tiada jawapan Kertas 2 yang diisi untuk disemak."
    });
    return;
  }

  const curTok = loadDailyTokenState();
  if (curTok.remaining < 3) {
    postToQuizIframe_(targetWin, replyOrigin, {
      type: "ETUTOR_AI_BATCH_GRADE_LIMIT",
      remaining: curTok.remaining,
      limit: curTok.limit,
      message: `Baki token tidak mencukupi (${curTok.remaining} baki, perlukan 3 Token untuk semak semua Kertas 2).`
    });
    return;
  }

  const stageTitle = ((document.getElementById("examStageTitle") || {}).textContent || "").trim();
  const detectedSubj = d.subject || detectSubjectFromText(`${stageTitle} ${d.quizTitle || ""}`) || "auto";

  postToQuizIframe_(targetWin, replyOrigin, {
    type: "ETUTOR_AI_BATCH_GRADE_PROGRESS",
    message: `Menyemak ${items.length} sub-soalan Kertas 2 bersama Cikgu AI...`
  });

  const { primaryUrl, backupUrl } = loadRuntimeEndpoints();
  const endpoints = [primaryUrl, backupUrl].filter((u, idx, arr) => u && arr.indexOf(u) === idx);
  const jwt = resolveSupabaseAccessToken();
  const headers = {
    "Content-Type": "application/json",
    "X-Etutor-User": resolveCikguUserKey()
  };
  if (jwt) headers.Authorization = `Bearer ${jwt}`;

  const payload = {
    subjek: detectedSubj,
    mod: "semak_batch_k2",
    soalan: `Semak Semua Kertas 2 (${items.length} sub-soalan)`,
    nama_pelajar: resolveStudentLoginName(d.candidateName),
    sesi_sudah_sapa: true,
    stream: false,
    batch_items: items
  };

  let lastErrMsg = "Pelayan Cikgu AI sibuk sementara. Tiada token ditolak — sila cuba lagi.";
  for (const base of endpoints) {
    try {
      const resp = await fetch(`${base}/v1/semak`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(55000)
      });
      if (resp.status === 429 || resp.status === 402) {
        const jErr = await resp.json().catch(() => ({}));
        if (jErr && (jErr.error === "daily_token_limit" || jErr.error === "vision_paid_required")) {
          const st = saveDailyTokenState(0, jErr.daily_limit || DAILY_AI_TOKEN_LIMIT);
          postTokenSyncToIframe(st);
          postToQuizIframe_(targetWin, replyOrigin, {
            type: "ETUTOR_AI_BATCH_GRADE_LIMIT",
            remaining: st.remaining,
            limit: st.limit,
            message: String(jErr.detail || "Baki token harian tidak mencukupi (3 Token diperlukan).")
          });
          return;
        }
      }
      if (!resp.ok) {
        const jErr = await resp.json().catch(() => ({}));
        if (jErr && jErr.detail) lastErrMsg = String(jErr.detail);
        continue;
      }
      const data = await resp.json();
      const st = syncWalletAfterBatch_(resp, data);
      postToQuizIframe_(targetWin, replyOrigin, {
        type: "ETUTOR_AI_BATCH_GRADE_DONE",
        ok: true,
        provider: String(data.provider || ""),
        results: Array.isArray(data.results) ? data.results : [],
        remaining: st.remaining,
        limit: st.limit
      });
      return;
    } catch (err) {
      if (err && err.message) lastErrMsg = String(err.message);
    }
  }

  postToQuizIframe_(targetWin, replyOrigin, {
    type: "ETUTOR_AI_BATCH_GRADE_ERR",
    message: lastErrMsg
  });
}
