/**
 * public-web/integrations/cikgu-ai/grading/paper2-batch-bridge.js
 * Jambatan semakan pukal Kertas 2 ("Semak Semua Kertas 2" — kadar rata 3 Token).
 */

import {
  CIKGU_STORAGE_KEYS,
  DAILY_AI_TOKEN_LIMIT,
  loadDailyTokenState,
  loadRuntimeEndpoints,
  resolveCikguUserKey,
  resolveSupabaseAccessToken,
  saveDailyTokenState
} from "../config.js";
import { detectSubjectFromText, resolveStudentLoginName } from "../sensor/iframe-screen-sensor.js";
import { postTokenSyncToIframe } from "./paper2-bridge.js";

let batchSeq_ = 0;
let activeBatchReq_ = null;

function postToQuizIframe_(targetWin, replyOrigin, payload) {
  try {
    targetWin.postMessage(payload, replyOrigin || "*");
  } catch {}
}

function formatErrorDetail_(detail) {
  if (!detail) return "";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail
      .map((x) => (x && typeof x === "object" ? (x.msg || x.message || x.detail || "") : String(x || "")))
      .filter(Boolean)
      .join("; ");
  }
  if (typeof detail === "object") {
    const picked = detail.msg || detail.message || detail.detail;
    if (picked) return String(picked);
    try {
      return JSON.stringify(detail);
    } catch {
      return "";
    }
  }
  return String(detail);
}

function isBatchSessionStillActive_(ctx) {
  if (!ctx || !activeBatchReq_ || activeBatchReq_.seq !== ctx.seq) return false;
  const stage = document.getElementById("examStage");
  if (stage && stage.hidden) return false;
  const curFrame = document.getElementById("examIframe");
  if (!curFrame || curFrame.contentWindow !== ctx.targetWin) return false;
  if ((curFrame.srcdoc || "") !== ctx.srcdoc) return false;
  const curSrc = typeof curFrame.getAttribute === "function" ? (curFrame.getAttribute("src") || "") : "";
  if (curSrc !== ctx.src) return false;
  const curTitle = ((document.getElementById("examStageTitle") || {}).textContent || "").trim();
  if (ctx.stageTitle && curTitle && curTitle !== ctx.stageTitle) return false;
  return true;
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
  const hasPaidHeader = hPaid !== null && hPaid !== "" && !isNaN(Number(hPaid));
  const hasPaidData = Boolean(data && typeof data.paid_balance === "number");
  const prevPaid = Math.max(0, Math.floor(Number(prev.paidBalance) || 0));
  const nextPaid = hasPaidHeader
    ? Math.max(0, Math.floor(Number(hPaid)))
    : (hasPaidData ? Math.max(0, Math.floor(data.paid_balance)) : prevPaid);
  const prevBonus = Math.max(0, Math.floor(Number(prev.quizBonusBalance) || 0));
  const prevDaily = Math.max(
    0,
    Math.floor(Number(typeof prev.freeDailyRemaining === "number" ? prev.freeDailyRemaining : prev.freeRemaining) || 0)
  );
  const nonPaidRem = Math.max(0, Math.floor(nextRem) - nextPaid);
  let nextFreeDaily = 0;
  let nextQuizBonus = 0;
  if (nonPaidRem <= prevDaily + prevBonus) {
    const spentNonPaid = (prevDaily + prevBonus) - nonPaidRem;
    const usedFromDaily = Math.min(prevDaily, spentNonPaid);
    nextFreeDaily = Math.max(0, prevDaily - usedFromDaily);
    const usedFromBonus = spentNonPaid - usedFromDaily;
    nextQuizBonus = Math.max(0, prevBonus - usedFromBonus);
  } else {
    nextQuizBonus = Math.max(0, Math.min(prevBonus, nonPaidRem));
    nextFreeDaily = Math.max(0, Math.min(DAILY_AI_TOKEN_LIMIT, nonPaidRem - nextQuizBonus));
    if (nextFreeDaily + nextQuizBonus < nonPaidRem) {
      nextQuizBonus = Math.max(0, nonPaidRem - nextFreeDaily);
    }
  }

  const extra = {
    freeRemaining: nextFreeDaily,
    quizBonusBalance: nextQuizBonus,
    ...((hasPaidHeader || hasPaidData) ? { paidBalance: nextPaid } : {})
  };
  let st = saveDailyTokenState(nextRem, nextLim, extra);
  if (st && st.quizBonusBalance !== nextQuizBonus) {
    st = {
      ...st,
      freeDailyRemaining: nextFreeDaily,
      freeRemaining: nextFreeDaily,
      quizBonusBalance: nextQuizBonus,
      ...(nextQuizBonus <= 0 ? { quizBonusNextExpiry: "" } : {})
    };
    try {
      localStorage.setItem(CIKGU_STORAGE_KEYS.DAILY_TOKENS, JSON.stringify(st));
    } catch {}
    postTokenSyncToIframe(st);
    try {
      window.dispatchEvent(new CustomEvent("etutor:cikgu-token-updated", { detail: st }));
    } catch {}
  } else {
    postTokenSyncToIframe(st);
  }
  try {
    window.dispatchEvent(new CustomEvent("etutor:wallet-synced", {
      detail: {
        remaining: st.remaining,
        limit: st.limit,
        paidBalance: st.paidBalance,
        quizBonusBalance: typeof st.quizBonusBalance === "number" ? st.quizBonusBalance : nextQuizBonus,
        freeDailyRemaining: st.freeDailyRemaining,
        freeMonthlyRemaining: st.freeMonthlyRemaining
      }
    }));
  } catch {}
  try {
    if (resolveSupabaseAccessToken()) {
      window.dispatchEvent(new CustomEvent("etutor:refresh-wallet-requested"));
    }
  } catch {}
  return st;
}

export async function handlePaper2BatchGradeRequest(ev, d) {
  const frame = document.getElementById("examIframe");
  if (!frame || !frame.contentWindow || !ev || ev.source !== frame.contentWindow) return;
  if (ev.origin !== "null" && ev.origin !== window.location.origin) return;
  const examStage = document.getElementById("examStage");
  if (examStage && examStage.hidden) return;
  const targetWin = frame.contentWindow;
  const replyOrigin = ev.origin && ev.origin !== "null" ? ev.origin : "*";
  const requestFileId = String((d && d.fileId) || "");
  const stageTitle = ((document.getElementById("examStageTitle") || {}).textContent || "").trim();
  const requestSrcdoc = frame.srcdoc || "";
  const requestSrc = typeof frame.getAttribute === "function" ? (frame.getAttribute("src") || "") : "";

  const items = Array.isArray(d && d.items) ? d.items.slice(0, 30) : [];
  if (items.length === 0) {
    postToQuizIframe_(targetWin, replyOrigin, {
      type: "ETUTOR_AI_BATCH_GRADE_ERR",
      fileId: requestFileId,
      message: "Tiada jawapan Kertas 2 yang diisi untuk disemak."
    });
    return;
  }

  if (activeBatchReq_) {
    if (activeBatchReq_.fileId === requestFileId && isBatchSessionStillActive_(activeBatchReq_)) {
      postToQuizIframe_(targetWin, replyOrigin, {
        type: "ETUTOR_AI_BATCH_GRADE_PROGRESS",
        fileId: requestFileId,
        message: "Semakan Kertas 2 sedang berjalan — sila tunggu sebentar..."
      });
      return;
    }
    try {
      if (activeBatchReq_.controller) activeBatchReq_.controller.abort();
    } catch {}
    activeBatchReq_ = null;
  }

  const curTok = loadDailyTokenState();
  if (curTok.remaining < 3) {
    postToQuizIframe_(targetWin, replyOrigin, {
      type: "ETUTOR_AI_BATCH_GRADE_LIMIT",
      fileId: requestFileId,
      remaining: curTok.remaining,
      limit: curTok.limit,
      message: `Baki token tidak mencukupi (${curTok.remaining} baki, perlukan 3 Token untuk semak semua Kertas 2).`
    });
    return;
  }

  const detectedSubj = (d && d.subject) || detectSubjectFromText(`${stageTitle} ${(d && d.quizTitle) || ""}`) || "auto";

  postToQuizIframe_(targetWin, replyOrigin, {
    type: "ETUTOR_AI_BATCH_GRADE_PROGRESS",
    fileId: requestFileId,
    message: `Menyemak ${items.length} sub-soalan Kertas 2 bersama Cikgu AI...`
  });

  // Mod "semak_batch_k2" hanya disokong oleh Edge Gateway (primaryUrl); backupUrl Modal GPU tidak menyokongnya.
  const { primaryUrl } = loadRuntimeEndpoints();
  const endpoints = primaryUrl ? [primaryUrl] : [];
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
    nama_pelajar: resolveStudentLoginName(d && d.candidateName),
    sesi_sudah_sapa: true,
    stream: false,
    batch_items: items
  };

  const seq = ++batchSeq_;
  const controller = typeof AbortController === "function" ? new AbortController() : null;
  const reqCtx = {
    seq,
    fileId: requestFileId,
    stageTitle,
    srcdoc: requestSrcdoc,
    src: requestSrc,
    targetWin,
    controller
  };
  activeBatchReq_ = reqCtx;

  let stageObserver = null;
  if (typeof MutationObserver === "function") {
    try {
      stageObserver = new MutationObserver(() => {
        if (!isBatchSessionStillActive_(reqCtx)) {
          try {
            if (controller) controller.abort();
          } catch {}
        }
      });
      if (examStage) stageObserver.observe(examStage, { attributes: true, attributeFilter: ["hidden"] });
      stageObserver.observe(frame, { attributes: true, attributeFilter: ["srcdoc", "src"] });
    } catch {}
  }

  let lastErrMsg = "Pelayan Cikgu AI sibuk sementara. Tiada token ditolak — sila cuba lagi.";
  try {
    for (const base of endpoints) {
      let timedOut = false;
      const timerId = controller
        ? setTimeout(() => {
            timedOut = true;
            try {
              controller.abort();
            } catch {}
          }, 55000)
        : null;
      try {
        const fetchOpts = {
          method: "POST",
          headers,
          body: JSON.stringify(payload)
        };
        if (controller) fetchOpts.signal = controller.signal;
        const resp = await fetch(`${base}/v1/semak`, fetchOpts);
        if (timerId !== null) clearTimeout(timerId);
        if (!isBatchSessionStillActive_(reqCtx)) return;

        if (resp.status === 429 || resp.status === 402) {
          const jErr = await resp.json().catch(() => ({}));
          if (!isBatchSessionStillActive_(reqCtx)) return;
          if (jErr && (jErr.error === "daily_token_limit" || jErr.error === "vision_paid_required")) {
            const st = saveDailyTokenState(0, jErr.daily_limit || DAILY_AI_TOKEN_LIMIT);
            postTokenSyncToIframe(st);
            postToQuizIframe_(targetWin, replyOrigin, {
              type: "ETUTOR_AI_BATCH_GRADE_LIMIT",
              fileId: requestFileId,
              remaining: st.remaining,
              limit: st.limit,
              message: formatErrorDetail_(jErr.detail) || "Baki token harian tidak mencukupi (3 Token diperlukan)."
            });
            return;
          }
        }
        if (!resp.ok) {
          const jErr = await resp.json().catch(() => ({}));
          const detailMsg = formatErrorDetail_(jErr && jErr.detail);
          if (detailMsg) lastErrMsg = detailMsg;
          if (resp.status >= 400 && resp.status < 500) break;
          continue;
        }
        const data = await resp.json();
        const st = syncWalletAfterBatch_(resp, data);
        if (!isBatchSessionStillActive_(reqCtx)) return;
        postToQuizIframe_(targetWin, replyOrigin, {
          type: "ETUTOR_AI_BATCH_GRADE_DONE",
          fileId: requestFileId,
          ok: true,
          provider: String(data.provider || ""),
          results: Array.isArray(data.results) ? data.results : [],
          remaining: st.remaining,
          limit: st.limit
        });
        return;
      } catch (err) {
        if (timerId !== null) clearTimeout(timerId);
        if (!isBatchSessionStillActive_(reqCtx)) return;
        if (timedOut) {
          lastErrMsg = "Pelayan Cikgu AI mengambil masa terlalu lama untuk membalas. Tiada token ditolak — sila cuba lagi.";
        } else if (err && err.message) {
          lastErrMsg = String(err.message);
        }
      }
    }

    if (!isBatchSessionStillActive_(reqCtx)) return;
    postToQuizIframe_(targetWin, replyOrigin, {
      type: "ETUTOR_AI_BATCH_GRADE_ERR",
      fileId: requestFileId,
      message: lastErrMsg
    });
  } finally {
    if (stageObserver) {
      try {
        stageObserver.disconnect();
      } catch {}
    }
    if (activeBatchReq_ && activeBatchReq_.seq === seq) {
      activeBatchReq_ = null;
    }
  }
}
