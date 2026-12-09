/**
 * public-web/shared-content-unlock.js
 * Pembantu buka kunci kandungan kekal (1 Token) untuk /eduquest/ (Nota Interaktif)
 * & /cikgu-ajar/ (Board Notes), bermula 1 Jan 2027 (Bab 1-3 kekal Percuma 0 Token).
 */
(function () {
  if (typeof window === "undefined") return;

  var UNLOCK_KEY = "etutor_unlocked_contents_v1";
  var WALLET_KEY = "etutor_cikgu_daily_tokens_v1";
  var COST_STANDARD = 1;

  function cfg() { return window.ETUTOR_CONFIG || {}; }
  function mytKeys() {
    var iso = new Date(Date.now() + 8 * 3600 * 1000).toISOString();
    return { day: iso.slice(0, 10), month: iso.slice(0, 7) };
  }
  function isRulesActive(nowMsOverride) {
    var nowMs = typeof nowMsOverride === "number" ? nowMsOverride : Date.now();
    var c = cfg();
    if (c.NOTA_FREE_PROMO_MODE === true && c.NOTA_FREE_PROMO_UNTIL) {
      var uMs = Date.parse(String(c.NOTA_FREE_PROMO_UNTIL));
      if (!Number.isNaN(uMs) && nowMs <= uMs) return false;
    }
    var sMs = Date.parse(String(c.CONTENT_TOKEN_RULES_START || "2027-01-01T00:00:00+08:00"));
    return Number.isNaN(sMs) ? true : nowMs >= sMs;
  }
  function isJanPromo(nowMsOverride) {
    var nowMs = typeof nowMsOverride === "number" ? nowMsOverride : Date.now();
    var c = cfg();
    var sMs = Date.parse(String(c.UNLIMITED_MONTHLY_FREE_PROMO_START || "2027-01-01T00:00:00+08:00"));
    var eMs = Date.parse(String(c.UNLIMITED_MONTHLY_FREE_PROMO_END || "2027-01-31T23:59:59+08:00"));
    return !Number.isNaN(sMs) && !Number.isNaN(eMs) && nowMs >= sMs && nowMs <= eMs;
  }
  function extractBab(val) {
    if (typeof val === "number" && Number.isFinite(val)) return val > 0 ? Math.floor(val) : 0;
    var s = String(val || "").trim();
    if (/^\d+$/.test(s)) return Math.max(0, parseInt(s, 10));
    var m = s.toLowerCase().match(/(?:^|[-_:/])(?:bab|modul|mod|unit|b)[-_]?0*(\d+)/);
    return m ? Math.max(0, parseInt(m[1], 10)) : 0;
  }
  function isFreeChapter(babOrId) {
    var n = extractBab(babOrId);
    var maxFree = Number(cfg().FREE_CHAPTER_MAX) || 3;
    return n >= 1 && n <= maxFree;
  }
  function readUnlockedSet() {
    try {
      var arr = JSON.parse(localStorage.getItem(UNLOCK_KEY) || "[]");
      return new Set(Array.isArray(arr) ? arr.filter(function (k) { return typeof k === "string" && k; }) : []);
    } catch (_) { return new Set(); }
  }
  function saveUnlockedSet(setObj) {
    try { localStorage.setItem(UNLOCK_KEY, JSON.stringify(Array.from(setObj).slice(-400))); } catch (_) {}
  }
  function getCost(type, id, babNum, nowMsOverride) {
    if (!isRulesActive(nowMsOverride)) return 0;
    if ((type === "nota" || type === "cikgu_ajar") && isFreeChapter(babNum || id)) return 0;
    return COST_STANDARD;
  }
  function isUnlocked(type, id, babNum) {
    if (getCost(type, id, babNum) === 0) return true;
    return readUnlockedSet().has(type + ":" + String(id || "").trim());
  }
  function getBadgeLabel(type, id, babNum) {
    if (getCost(type, id, babNum) === 0) return isFreeChapter(babNum || id) ? "Percuma (Bab 1–3)" : "0 Token • Percuma";
    return isUnlocked(type, id, babNum) ? "Terbuka Kekal" : "1 Token • Kekal";
  }
  function getAuthToken() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && /^sb-.*-auth-token$/.test(k)) {
          var p = JSON.parse(localStorage.getItem(k) || "null");
          if (p && typeof p.access_token === "string" && p.access_token) return p.access_token;
        }
      }
    } catch (_) {}
    return "";
  }
  function callWalletRpc(fn, body) {
    var c = cfg();
    var url = String(c.SUPABASE_URL || "").trim().replace(/\/+$/, "");
    var anon = String(c.SUPABASE_ANON_KEY || "").trim();
    var tok = getAuthToken();
    if (!url || !anon || !tok || typeof fetch !== "function") return Promise.resolve(null);
    return fetch(url + "/rest/v1/rpc/" + encodeURIComponent(fn), {
      method: "POST",
      headers: { "Content-Type": "application/json", "apikey": anon, "Authorization": "Bearer " + tok },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r && r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  function syncWalletSnapshot(res) {
    if (!res || !res.ok) return;
    if (Array.isArray(res.unlockedKeys) && res.unlockedKeys.length) {
      var s = readUnlockedSet();
      res.unlockedKeys.forEach(function (k) { if (typeof k === "string" && k) s.add(k); });
      saveUnlockedSet(s);
    }
    if (typeof res.freeMonthlyRemaining === "number") {
      var k = mytKeys();
      try {
        var cur = JSON.parse(localStorage.getItem(WALLET_KEY) || "{}") || {};
        localStorage.setItem(WALLET_KEY, JSON.stringify(Object.assign(cur, {
          date: res.dayKey || k.day,
          monthKey: res.monthKey || k.month,
          freeDailyRemaining: typeof res.freeDailyRemaining === "number" ? res.freeDailyRemaining : Math.min(5, res.freeMonthlyRemaining),
          freeRemaining: typeof res.freeDailyRemaining === "number" ? res.freeDailyRemaining : Math.min(5, res.freeMonthlyRemaining),
          freeMonthlyRemaining: res.freeMonthlyRemaining,
          freeMonthlyUnlimited: Boolean(res.freeMonthlyUnlimited),
          quizBonusBalance: typeof res.quizBonusBalance === "number" ? res.quizBonusBalance : (cur.quizBonusBalance || 0),
          paidBalance: Number(res.paidBalance) || 0
        })));
      } catch (_) {}
    }
  }
  function syncFromServer() {
    if (!getAuthToken()) return Promise.resolve(null);
    return callWalletRpc("get_my_ai_wallet", {}).then(function (res) { syncWalletSnapshot(res); return res; });
  }
  function showInsufficientDialog(msg) {
    var id = "etUnlockPromptDialog";
    var old = document.getElementById(id);
    if (old) old.remove();
    var dlg = document.createElement("dialog");
    dlg.id = id;
    dlg.style.cssText = "max-width:400px;width:calc(100% - 32px);border:1px solid #cbd5e1;border-radius:16px;padding:20px;box-shadow:0 20px 50px rgba(15,23,42,.25);font-family:inherit;";
    var h = document.createElement("h3");
    h.textContent = "Buka Kunci Kekal (1 Token)";
    h.style.cssText = "margin:0 0 8px;font-size:1.05rem;color:#0f172a;";
    var p = document.createElement("p");
    p.textContent = msg || "Baki token anda tidak mencukupi. Dapatkan 65 Token serendah RM5 atau jawab Kuiz Harian.";
    p.style.cssText = "margin:0 0 16px;font-size:0.9rem;color:#475569;line-height:1.45;";
    var row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;";
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "Tutup";
    closeBtn.style.cssText = "padding:9px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-weight:600;cursor:pointer;";
    closeBtn.addEventListener("click", function () { dlg.close(); dlg.remove(); });
    var goBtn = document.createElement("a");
    goBtn.href = "../#pelan-token";
    goBtn.textContent = "Buka Dompet & Tambah Token";
    goBtn.style.cssText = "padding:9px 14px;border-radius:10px;background:#0f766e;color:#fff;font-weight:700;text-decoration:none;";
    row.appendChild(closeBtn);
    row.appendChild(goBtn);
    dlg.appendChild(h);
    dlg.appendChild(p);
    dlg.appendChild(row);
    document.body.appendChild(dlg);
    if (typeof dlg.showModal === "function") dlg.showModal();
  }
  function spendLocalGuestToken() {
    var k = mytKeys(), unlim = isJanPromo(), raw = {};
    try { raw = JSON.parse(localStorage.getItem(WALLET_KEY) || "{}") || {}; } catch (_) {}
    var mRem = (raw.monthKey === k.month && typeof raw.freeMonthlyRemaining === "number") ? Math.max(0, raw.freeMonthlyRemaining) : 30;
    var dRem = (raw.date === k.day && typeof raw.freeDailyRemaining === "number")
      ? Math.max(0, Math.min(5, unlim ? raw.freeDailyRemaining : Math.min(mRem, raw.freeDailyRemaining)))
      : (unlim ? 5 : Math.min(5, mRem));
    var paid = Math.max(0, Number(raw.paidBalance) || 0);
    if (dRem + paid < COST_STANDARD) return false;
    var uFree = dRem >= COST_STANDARD ? COST_STANDARD : 0;
    var uPaid = COST_STANDARD - uFree;
    try {
      localStorage.setItem(WALLET_KEY, JSON.stringify(Object.assign(raw, {
        date: k.day, monthKey: k.month,
        freeDailyRemaining: dRem - uFree, freeRemaining: dRem - uFree,
        freeMonthlyRemaining: unlim ? mRem : Math.max(0, mRem - uFree),
        freeMonthlyUnlimited: unlim, paidBalance: paid - uPaid
      })));
    } catch (_) {}
    return true;
  }
  function ensureUnlocked(type, id, title, babNum) {
    var cleanId = String(id || "").trim();
    if (!cleanId || isUnlocked(type, cleanId, babNum)) return Promise.resolve({ ok: true, cost: 0 });
    var key = type + ":" + cleanId;
    if (getAuthToken()) {
      return callWalletRpc("unlock_portal_content", {
        p_content_type: type, p_content_id: cleanId, p_title: String(title || cleanId).slice(0, 180)
      }).then(function (res) {
        if (res && res.ok) {
          var s = readUnlockedSet();
          s.add(res.unlockedKey || key);
          saveUnlockedSet(s);
          syncWalletSnapshot(res);
          return { ok: true, cost: Number(res.cost) || 0 };
        }
        if (res && !res.authExpired) {
          showInsufficientDialog(res.detail || res.error);
          return { ok: false, error: res.error || "insufficient_tokens" };
        }
        return spendLocalGuestToken() ? (function () {
          var s2 = readUnlockedSet(); s2.add(key); saveUnlockedSet(s2); return { ok: true, cost: COST_STANDARD };
        })() : (showInsufficientDialog(), { ok: false, error: "insufficient_tokens" });
      });
    }
    if (!spendLocalGuestToken()) {
      showInsufficientDialog();
      return Promise.resolve({ ok: false, error: "insufficient_tokens" });
    }
    var s = readUnlockedSet();
    s.add(key);
    saveUnlockedSet(s);
    return Promise.resolve({ ok: true, cost: COST_STANDARD });
  }

  window.etutorContentUnlock = {
    isRulesActive: isRulesActive,
    isFreeChapter: isFreeChapter,
    getCost: getCost,
    isUnlocked: isUnlocked,
    getBadgeLabel: getBadgeLabel,
    syncFromServer: syncFromServer,
    ensureUnlocked: ensureUnlocked
  };
})();
