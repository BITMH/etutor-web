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
  var RPC_TIMEOUT_MS = 7000;
  var MAX_UNLOCKED_CACHE = 1000;
  var inFlight = {};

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
    try { localStorage.setItem(UNLOCK_KEY, JSON.stringify(Array.from(setObj).slice(0, MAX_UNLOCKED_CACHE))); } catch (_) {}
  }
  function prependUnlockedKeys(keys) {
    var next = new Set();
    if (Array.isArray(keys)) {
      keys.forEach(function (k) { if (typeof k === "string" && k) next.add(k); });
    }
    readUnlockedSet().forEach(function (k) { next.add(k); });
    saveUnlockedSet(next);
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
  function getAuthState() {
    var hasExpired = false;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && /^sb-.*-auth-token$/.test(k)) {
          var p = JSON.parse(localStorage.getItem(k) || "null");
          var sess = (p && p.currentSession && typeof p.currentSession === "object") ? p.currentSession : p;
          if (sess && typeof sess.access_token === "string" && sess.access_token) {
            var exp = Number(sess.expires_at);
            if (Number.isFinite(exp) && exp > 0 && Date.now() >= exp * 1000) {
              hasExpired = true;
              continue;
            }
            return { hasSession: true, expired: false, token: sess.access_token };
          }
        }
      }
    } catch (_) {}
    return { hasSession: hasExpired, expired: hasExpired, token: "" };
  }
  function getAuthToken() {
    return getAuthState().token;
  }
  function callWalletRpc(fn, body) {
    var c = cfg();
    var url = String(c.SUPABASE_URL || "").trim().replace(/\/+$/, "");
    var anon = String(c.SUPABASE_ANON_KEY || "").trim();
    var auth = getAuthState();
    if (auth.expired) return Promise.resolve({ ok: false, authExpired: true });
    if (!url || !anon || !auth.token || typeof fetch !== "function") return Promise.resolve(null);
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timedOut = false;
    var timer = controller ? setTimeout(function () {
      timedOut = true;
      try { controller.abort(); } catch (_) {}
    }, RPC_TIMEOUT_MS) : null;
    var opts = {
      method: "POST",
      headers: { "Content-Type": "application/json", "apikey": anon, "Authorization": "Bearer " + auth.token },
      body: JSON.stringify(body || {})
    };
    if (controller) opts.signal = controller.signal;
    return fetch(url + "/rest/v1/rpc/" + encodeURIComponent(fn), opts)
      .then(function (r) {
        if (!r) return { ok: false, networkError: true };
        if (!r.ok) return { ok: false, authExpired: r.status === 401 || r.status === 403, httpError: true, status: r.status };
        return r.json().catch(function () { return { ok: false, httpError: true, status: r.status }; });
      })
      .catch(function () {
        return { ok: false, networkError: true, timedOut: timedOut };
      })
      .then(function (res) {
        if (timer !== null) clearTimeout(timer);
        return res;
      }, function (err) {
        if (timer !== null) clearTimeout(timer);
        throw err;
      });
  }
  function syncWalletSnapshot(res) {
    if (!res || !res.ok) return;
    if (Array.isArray(res.unlockedKeys) && res.unlockedKeys.length) {
      prependUnlockedKeys(res.unlockedKeys);
    }
    if (typeof res.freeMonthlyRemaining === "number") {
      var k = mytKeys();
      try {
        var cur = JSON.parse(localStorage.getItem(WALLET_KEY) || "{}") || {};
        var nextDay = res.dayKey || k.day;
        var mRem = Math.max(0, Math.floor(res.freeMonthlyRemaining));
        var dRem = typeof res.freeDailyRemaining === "number"
          ? Math.max(0, Math.floor(res.freeDailyRemaining))
          : Math.max(0, Math.min(5, mRem));
        var paid = Math.max(0, Math.floor(Number(res.paidBalance) || 0));
        var qBonus = typeof res.quizBonusBalance === "number"
          ? Math.max(0, Math.floor(res.quizBonusBalance))
          : Math.max(0, Math.floor(Number(cur.quizBonusBalance) || 0));
        var curExp = typeof cur.quizBonusNextExpiry === "string" ? cur.quizBonusNextExpiry : "";
        var curExpMs = curExp ? Date.parse(curExp) : NaN;
        if (curExp && !Number.isNaN(curExpMs) && curExpMs <= Date.now()) curExp = "";
        var qExp = qBonus <= 0
          ? ""
          : (typeof res.quizBonusNextExpiry === "string"
            ? res.quizBonusNextExpiry
            : (res.quizBonusNextExpiry === null ? "" : curExp));
        var qLots = Array.isArray(res.quizBonusLots)
          ? res.quizBonusLots
          : (qBonus <= 0 ? [] : (Array.isArray(cur.quizBonusLots) ? cur.quizBonusLots : []));
        var next = Object.assign(cur, {
          date: nextDay,
          monthKey: res.monthKey || k.month,
          freeDailyRemaining: dRem,
          freeRemaining: dRem,
          freeMonthlyRemaining: mRem,
          freeMonthlyUnlimited: Boolean(res.freeMonthlyUnlimited),
          quizBonusBalance: qBonus,
          quizBonusNextExpiry: qExp,
          quizBonusLots: qLots,
          paidBalance: paid,
          remaining: dRem + qBonus + paid,
          limit: Math.max(5, 5 + qBonus + paid)
        });
        if (typeof res.dailyQuizCompletedToday === "boolean") {
          next.dailyQuizCompletedToday = res.dailyQuizCompletedToday;
        } else if (cur.date && cur.date !== nextDay) {
          next.dailyQuizCompletedToday = false;
        }
        if ("dailyQuizTodayAttempt" in res) {
          next.dailyQuizTodayAttempt = res.dailyQuizTodayAttempt || null;
        } else if (cur.date && cur.date !== nextDay) {
          next.dailyQuizTodayAttempt = null;
        }
        localStorage.setItem(WALLET_KEY, JSON.stringify(next));
      } catch (_) {}
    }
  }
  function syncFromServer() {
    var auth = getAuthState();
    if (!auth.token) {
      return Promise.resolve(auth.expired ? { ok: false, authExpired: true } : null);
    }
    return callWalletRpc("get_my_ai_wallet", {}).then(function (res) { syncWalletSnapshot(res); return res; });
  }
  function showUnlockDialog(opts) {
    var o = opts || {};
    var id = "etUnlockPromptDialog";
    var old = document.getElementById(id);
    if (old) old.remove();
    var dlg = document.createElement("dialog");
    dlg.id = id;
    dlg.style.cssText = "max-width:400px;width:calc(100% - 32px);border:1px solid #cbd5e1;border-radius:16px;padding:20px;box-shadow:0 20px 50px rgba(15,23,42,.25);font-family:inherit;";
    var h = document.createElement("h3");
    h.textContent = o.title || "Buka Kunci Kekal (1 Token)";
    h.style.cssText = "margin:0 0 8px;font-size:1.05rem;color:#0f172a;";
    var p = document.createElement("p");
    p.textContent = o.msg || "Baki token anda tidak mencukupi. Dapatkan 65 Token serendah RM5 atau jawab Kuiz Harian.";
    p.style.cssText = "margin:0 0 16px;font-size:0.9rem;color:#475569;line-height:1.45;";
    var row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;";
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "Tutup";
    closeBtn.style.cssText = "padding:9px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-weight:600;cursor:pointer;";
    closeBtn.addEventListener("click", function () { dlg.close(); dlg.remove(); });
    row.appendChild(closeBtn);
    if (!o.hideActionLink) {
      var goBtn = document.createElement("a");
      goBtn.href = o.actionHref || "../#pelan-token";
      goBtn.textContent = o.actionText || "Buka Dompet & Tambah Token";
      goBtn.style.cssText = "padding:9px 14px;border-radius:10px;background:#0f766e;color:#fff;font-weight:700;text-decoration:none;";
      row.appendChild(goBtn);
    }
    dlg.appendChild(h);
    dlg.appendChild(p);
    dlg.appendChild(row);
    document.body.appendChild(dlg);
    if (typeof dlg.showModal === "function") dlg.showModal();
  }
  function showInsufficientDialog(msg) {
    showUnlockDialog({ msg: msg });
  }
  function showAuthExpiredDialog() {
    showUnlockDialog({
      title: "Sesi Log Masuk Tamat",
      msg: "Sesi log masuk anda telah tamat. Sila log masuk semula di Portal utama untuk mengesahkan baki token dan membuka kunci kandungan.",
      actionHref: "../#portal",
      actionText: "Log Masuk Semula"
    });
  }
  function showConnectionErrorDialog(res) {
    var msg = (res && res.timedOut)
      ? "Sambungan ke pelayan mengambil masa terlalu lama. Sila semak sambungan internet anda dan cuba lagi."
      : "Gagal menghubungi pelayan untuk mengesahkan baki token anda. Sila cuba lagi sebentar lagi.";
    showUnlockDialog({
      title: "Ralat Sambungan Pelayan",
      msg: msg,
      hideActionLink: true
    });
  }
  function getActiveLocalBonus(raw, nowMs) {
    var rawBonus = Math.max(0, Math.floor(Number(raw && raw.quizBonusBalance) || 0));
    var expIso = (raw && typeof raw.quizBonusNextExpiry === "string") ? raw.quizBonusNextExpiry : "";
    if (rawBonus <= 0) return { bonus: 0, nextExpiry: "" };
    if (expIso) {
      var expMs = Date.parse(expIso);
      if (!Number.isNaN(expMs) && expMs <= nowMs) return { bonus: 0, nextExpiry: "" };
    }
    return { bonus: rawBonus, nextExpiry: expIso };
  }
  function spendLocalGuestToken() {
    var k = mytKeys(), unlim = isJanPromo(), raw = {};
    try { raw = JSON.parse(localStorage.getItem(WALLET_KEY) || "{}") || {}; } catch (_) {}
    var mRem = (raw.monthKey === k.month && typeof raw.freeMonthlyRemaining === "number")
      ? Math.max(0, Math.floor(raw.freeMonthlyRemaining)) : 30;
    var rawDaily = typeof raw.freeDailyRemaining === "number" ? raw.freeDailyRemaining : raw.freeRemaining;
    var dRem = (raw.date === k.day && typeof rawDaily === "number")
      ? Math.max(0, Math.min(5, unlim ? Math.floor(rawDaily) : Math.min(mRem, Math.floor(rawDaily))))
      : (unlim ? 5 : Math.min(5, mRem));
    var bonusInfo = getActiveLocalBonus(raw, Date.now());
    var bonus = bonusInfo.bonus;
    var paid = Math.max(0, Math.floor(Number(raw.paidBalance) || 0));
    if (dRem + bonus + paid < COST_STANDARD) return false;
    var uFree = Math.min(COST_STANDARD, dRem);
    var remAfterFree = COST_STANDARD - uFree;
    var uBonus = Math.min(remAfterFree, bonus);
    var uPaid = remAfterFree - uBonus;
    var nextFreeDaily = dRem - uFree;
    var nextBonus = bonus - uBonus;
    var nextPaid = paid - uPaid;
    var nextExp = nextBonus <= 0 ? "" : bonusInfo.nextExpiry;
    var nextLots = nextBonus <= 0 ? [] : (Array.isArray(raw.quizBonusLots) ? raw.quizBonusLots : []);
    try {
      localStorage.setItem(WALLET_KEY, JSON.stringify(Object.assign(raw, {
        date: k.day, monthKey: k.month,
        freeDailyRemaining: nextFreeDaily, freeRemaining: nextFreeDaily,
        freeMonthlyRemaining: unlim ? mRem : Math.max(0, mRem - uFree),
        freeMonthlyUnlimited: unlim,
        quizBonusBalance: nextBonus,
        quizBonusNextExpiry: nextExp,
        quizBonusLots: nextLots,
        paidBalance: nextPaid,
        remaining: nextFreeDaily + nextBonus + nextPaid,
        limit: Math.max(5, 5 + nextBonus + nextPaid)
      })));
    } catch (_) {}
    return true;
  }
  function ensureUnlocked(type, id, title, babNum) {
    var cleanId = String(id || "").trim();
    if (!cleanId || isUnlocked(type, cleanId, babNum)) return Promise.resolve({ ok: true, cost: 0 });
    var key = type + ":" + cleanId;
    if (inFlight[key]) return inFlight[key];
    var auth = getAuthState();
    if (auth.expired) {
      showAuthExpiredDialog();
      return Promise.resolve({ ok: false, authExpired: true, error: "auth_expired" });
    }
    var reqPromise;
    if (auth.token) {
      reqPromise = callWalletRpc("unlock_portal_content", {
        p_content_type: type, p_content_id: cleanId, p_title: String(title || cleanId).slice(0, 180)
      }).then(function (res) {
        if (res && res.ok) {
          prependUnlockedKeys([res.unlockedKey || key]);
          syncWalletSnapshot(res);
          return { ok: true, cost: Number(res.cost) || 0 };
        }
        if (res && res.authExpired) {
          showAuthExpiredDialog();
          return { ok: false, authExpired: true, error: "auth_expired" };
        }
        if (!res || res.networkError || res.httpError) {
          showConnectionErrorDialog(res);
          return { ok: false, error: (res && res.networkError) ? "network_error" : "server_error" };
        }
        showInsufficientDialog(res.detail || res.error);
        return { ok: false, error: res.error || "insufficient_tokens" };
      });
    } else {
      reqPromise = Promise.resolve().then(function () {
        if (isUnlocked(type, cleanId, babNum)) return { ok: true, cost: 0 };
        if (!spendLocalGuestToken()) {
          showInsufficientDialog();
          return { ok: false, error: "insufficient_tokens" };
        }
        prependUnlockedKeys([key]);
        return { ok: true, cost: COST_STANDARD };
      });
    }
    inFlight[key] = reqPromise.then(function (result) {
      delete inFlight[key];
      return result;
    }, function (err) {
      delete inFlight[key];
      throw err;
    });
    return inFlight[key];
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
