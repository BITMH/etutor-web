/**
 * public-web/integrations/cikgu-ai/api/sse-stream-reader.js
 * Pembaca aliran Server-Sent Events (SSE) masa nyata dan penyelarasan baki kuota token harian.
 */

import {
  DAILY_AI_TOKEN_LIMIT,
  loadDailyTokenState,
  saveDailyTokenState
} from "../config.js";

export async function consumeSseSemakStream(resp, tier, { syncedFromHeaders = false, onMeta, onToken } = {}) {
  let syncedFromServer = Boolean(syncedFromHeaders);

  if (!resp.body) {
    const fallbackJson = await resp.json();
    if (typeof fallbackJson.daily_remaining === "number") {
      saveDailyTokenState(
        fallbackJson.daily_remaining,
        fallbackJson.daily_limit || DAILY_AI_TOKEN_LIMIT
      );
      syncedFromServer = true;
    } else if (!syncedFromServer) {
      const cur = loadDailyTokenState();
      saveDailyTokenState(Math.max(0, cur.remaining - 1), cur.limit);
    }
    if (onToken && fallbackJson.ulasan) onToken(fallbackJson.ulasan);
    return { tier };
  }

  const reader = resp.body.getReader();
  const decoder = new TextDecoder("utf-8");
  let buffer = "";
  let politeBlocked = false;

  const finalizeTokensIfNeeded = () => {
    if (!syncedFromServer && !politeBlocked) {
      const cur = loadDailyTokenState();
      saveDailyTokenState(Math.max(0, cur.remaining - 1), cur.limit);
      syncedFromServer = true;
    }
  };

  let streamEnded = false;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        streamEnded = true;
        break;
      }
      buffer += decoder.decode(value, { stream: true });

      const parts = buffer.split("\n\n");
      buffer = parts.pop() || "";

      for (const block of parts) {
        const line = block.trim();
        if (!line.startsWith("data:")) continue;
        const dataStr = line.slice(5).trim();
        if (dataStr === "[DONE]") {
          finalizeTokensIfNeeded();
          if (typeof reader.cancel === "function") {
            await Promise.resolve(reader.cancel()).catch(() => {});
          }
          streamEnded = true;
          return { tier };
        }
        let evt;
        try {
          evt = JSON.parse(dataStr);
        } catch {
          // Abaikan serpihan JSON separa
          continue;
        }
        if (!evt || typeof evt !== "object") continue;
        if (evt.type === "meta") {
          if (evt.sahsiah_signal === "tiada_sapaan_disekat") politeBlocked = true;
          if (typeof evt.daily_remaining === "number") {
            const extra = typeof evt.paid_balance === "number" ? { paidBalance: evt.paid_balance } : null;
            saveDailyTokenState(
              evt.daily_remaining,
              evt.daily_limit || DAILY_AI_TOKEN_LIMIT,
              extra
            );
            syncedFromServer = true;
          }
          if (onMeta) onMeta({ ...evt, tier });
        } else if (evt.type === "token" && evt.token && onToken) {
          onToken(evt.token);
        }
      }
    }
  } finally {
    if (!streamEnded && typeof reader.cancel === "function") {
      await Promise.resolve(reader.cancel()).catch(() => {});
    }
    if (typeof reader.releaseLock === "function") {
      reader.releaseLock();
    }
  }

  finalizeTokensIfNeeded();
  return { tier };
}
