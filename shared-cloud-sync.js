/**
 * public-web/shared-cloud-sync.js
 * Pembantu ringan untuk sync progres EduQuest / Cikgu Ajar dan penjejakan analitik ke Supabase
 * tanpa bergantung pada bundle penuh portal utama.
 */
(function () {
  if (typeof window === "undefined") return;

  var DEFAULT_KSSM_MCQ_TOTAL = 20;
  var KSSM_SYNC_BATCH_LIMIT = 200;
  var RPC_TIMEOUT_MS = 9000;

  function isPlainObj(v) {
    return Boolean(v && typeof v === "object" && !Array.isArray(v));
  }

  function readStorageItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function getCfg() {
    var cfg = window.ETUTOR_CONFIG || {};
    var url = String(cfg.SUPABASE_URL || "").trim().replace(/\/+$/, "");
    var anon = String(cfg.SUPABASE_ANON_KEY || "").trim();
    return url && anon ? { url: url, anon: anon } : null;
  }

  function getAuthStorageKey(supabaseUrl) {
    try {
      var host = new URL(supabaseUrl).hostname || "";
      var ref = host.split(".")[0] || "";
      return ref ? ("sb-" + ref + "-auth-token") : "";
    } catch (_) {
      var m = String(supabaseUrl || "").match(/^https?:\/\/([^./:]+)/i);
      return m && m[1] ? ("sb-" + m[1] + "-auth-token") : "";
    }
  }

  function readJwtExp(token) {
    try {
      var parts = String(token || "").split(".");
      if (parts.length < 2 || typeof atob !== "function") return NaN;
      var b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      var payload = JSON.parse(atob(b64));
      return payload && Number.isFinite(Number(payload.exp)) ? Number(payload.exp) : NaN;
    } catch (_) {
      return NaN;
    }
  }

  function getAccessTokenInfo() {
    var cfg = getCfg();
    if (!cfg) return { token: "", expired: false };
    var key = getAuthStorageKey(cfg.url);
    if (!key) return { token: "", expired: false };
    try {
      var raw = readStorageItem(key);
      var parsed = raw ? JSON.parse(raw) : null;
      if (!isPlainObj(parsed)) return { token: "", expired: false };
      var session = isPlainObj(parsed.currentSession) ? parsed.currentSession : parsed;
      var tok = typeof session.access_token === "string" ? session.access_token : "";
      if (!tok) return { token: "", expired: false };
      var exp = Number(session.expires_at);
      if (!Number.isFinite(exp) || exp <= 0) exp = readJwtExp(tok);
      var nowSec = Math.floor(Date.now() / 1000);
      if (Number.isFinite(exp) && exp > 0 && exp <= nowSec + 30) {
        return { token: "", expired: true };
      }
      return { token: tok, expired: false };
    } catch (_) {
      return { token: "", expired: false };
    }
  }

  function detectDevice() {
    var w = window.innerWidth || 0;
    if (w > 0 && w <= 767) return "mobile";
    if (w > 767 && w <= 1024) return "tablet";
    return "desktop";
  }

  function warnRpc(msg) {
    if (typeof console !== "undefined" && typeof console.warn === "function") {
      console.warn("[etutorCloudSync] " + msg);
    }
  }

  function callRpc(fnName, body, requireUser) {
    var cfg = getCfg();
    if (!cfg || typeof fetch !== "function") return Promise.resolve({ ok: false, skipped: true });
    var tokInfo = getAccessTokenInfo();
    if (requireUser && !tokInfo.token) {
      return Promise.resolve(tokInfo.expired ? { ok: false, authExpired: true, skipped: true } : { ok: false, skipped: true });
    }
    var bearer = tokInfo.token || cfg.anon;
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timerId = controller ? setTimeout(function () {
      try { controller.abort(); } catch (_) {}
    }, RPC_TIMEOUT_MS) : null;
    function clearTimer() {
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
    }
    var fetchOpts = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": cfg.anon,
        "Authorization": "Bearer " + bearer
      },
      body: JSON.stringify(body || {})
    };
    if (controller) fetchOpts.signal = controller.signal;
    return fetch(cfg.url + "/rest/v1/rpc/" + encodeURIComponent(fnName), fetchOpts)
      .then(function (r) {
        clearTimer();
        if (!r) return { ok: false, status: 0 };
        if (!r.ok) {
          warnRpc("RPC " + fnName + " HTTP " + r.status);
          return { ok: false, status: r.status, authExpired: r.status === 401 };
        }
        return r.json().then(function (data) {
          if (!isPlainObj(data)) return { ok: false, status: r.status, invalidJson: true };
          if (data.ok === false) {
            warnRpc("RPC " + fnName + " ok=false" + (data.error ? ": " + data.error : ""));
          }
          return data;
        }, function () {
          warnRpc("RPC " + fnName + " invalid JSON");
          return { ok: false, status: r.status, invalidJson: true };
        });
      })
      .catch(function (err) {
        clearTimer();
        var timedOut = Boolean(err && err.name === "AbortError");
        warnRpc("RPC " + fnName + (timedOut ? " timed out" : " network error"));
        return { ok: false, timeout: timedOut, networkError: !timedOut };
      });
  }

  function readJson(key, fallback) {
    try {
      var raw = readStorageItem(key);
      var parsed = raw ? JSON.parse(raw) : null;
      return isPlainObj(parsed) ? parsed : fallback;
    } catch (_) { return fallback; }
  }

  function trackEvent(eventName, props) {
    var p = isPlainObj(props) ? props : {};
    return callRpc("log_portal_analytics_event", {
      p_event_name: String(eventName || "").trim().toLowerCase(),
      p_device_type: detectDevice(),
      p_is_inapp_webview: false,
      p_form_level: String(p.formLevel || "").trim().slice(0, 8),
      p_subject: String(p.subject || "").trim().slice(0, 64),
      p_meta: isPlainObj(p.meta) ? p.meta : {}
    }, false);
  }

  function calcKssmStars(xp, mcqTotal) {
    var maxXp = Math.max(1, mcqTotal) * 10;
    var pct = (Math.max(0, Number(xp) || 0) / maxXp) * 100;
    return pct >= 80 ? 3 : (pct >= 50 ? 2 : (xp > 0 ? 1 : 0));
  }

  function collectKssmAndNotaItems() {
    var kssmStore = readJson("etutor_kssm_bab_xp_v1", {});
    var chapMap = isPlainObj(kssmStore.chapters) ? kssmStore.chapters : {};
    var notaMap = readJson("etutor_nota_progress_v1", {});
    var byKey = {};
    var updatedByKey = {};

    Object.keys(chapMap).forEach(function (ck) {
      var rec = chapMap[ck];
      var m = String(ck).match(/^(.+)-t([1-5])-bab-(\d+)$/);
      if (!m || !isPlainObj(rec)) return;
      var xp = Math.max(0, Number(rec.earnedXp) || 0);
      var ansCnt = isPlainObj(rec.answers) ? Object.keys(rec.answers).length : 0;
      if (xp <= 0 && ansCnt <= 0) return;
      var rawTotal = Number(rec.mcqTotal || rec.totalQuestions);
      var mcqTotal = (Number.isFinite(rawTotal) && rawTotal >= 1) ? Math.min(100, Math.round(rawTotal)) : DEFAULT_KSSM_MCQ_TOTAL;
      var rawCorrect = Number(rec.mcqCorrect);
      var mcqCorrect = (Number.isFinite(rawCorrect) && rawCorrect >= 0)
        ? Math.min(mcqTotal, Math.round(rawCorrect))
        : Math.min(mcqTotal, Math.round(xp / 10));
      var stars = calcKssmStars(xp, mcqTotal);
      byKey[ck] = {
        chapterKey: ck, subjectSlug: m[1], formNum: Number(m[2]), bab: Number(m[3]),
        mcqCorrect: mcqCorrect, mcqTotal: mcqTotal,
        earnedXp: xp, notaCompleted: Boolean(rec.notaCompleted), notaStars: Math.max(stars, Number(rec.notaStars) || 0)
      };
      updatedByKey[ck] = Math.max(0, Number(rec.updatedMs) || 0);
    });

    Object.keys(notaMap).forEach(function (notaId) {
      var nr = notaMap[notaId];
      if (!isPlainObj(nr)) return;
      var pct = Number(nr.masteryPct) || 0;
      var tot = Math.max(1, Number(nr.totalUnits) || 6);
      var done = Math.max(0, Number(nr.completedUnits) || 0);
      var notaXp = Math.max(0, Number(nr.xp) || 0);
      var isDone = pct >= 80 || done >= tot;
      var stars = Math.max(Number(nr.stars) || 0, pct >= 80 ? 3 : (pct >= 50 ? 2 : (done > 0 || notaXp > 0 ? 1 : 0)));
      if (!isDone && stars === 0 && notaXp <= 0) return;
      var nm = String(notaId).match(/^(.+?)-t([1-5])-(?:bab|b|mod)-?(\d+)/i);
      var ck = "";
      var matched = null;
      if (nm) {
        ck = nm[1].toLowerCase() + "-t" + nm[2] + "-bab-" + Number(nm[3]);
        matched = byKey[ck] || null;
        if (!matched) {
          byKey[ck] = {
            chapterKey: ck, subjectSlug: nm[1].toLowerCase(), formNum: Number(nm[2]), bab: Number(nm[3]),
            mcqCorrect: 0, mcqTotal: DEFAULT_KSSM_MCQ_TOTAL, earnedXp: 0, notaCompleted: false, notaStars: 0
          };
          matched = byKey[ck];
        }
      } else {
        var fm = String(notaId).match(/^(.+?)-t([1-5])-([a-z0-9-]+)$/i);
        if (fm) {
          ck = String(notaId).toLowerCase();
          matched = byKey[ck] || null;
          if (!matched) {
            byKey[ck] = {
              chapterKey: ck, subjectSlug: fm[1].toLowerCase(), formNum: Number(fm[2]), bab: 1,
              mcqCorrect: 0, mcqTotal: DEFAULT_KSSM_MCQ_TOTAL, earnedXp: 0, notaCompleted: false, notaStars: 0
            };
            matched = byKey[ck];
          }
        }
      }
      if (matched) {
        matched.notaCompleted = matched.notaCompleted || isDone;
        matched.notaStars = Math.max(matched.notaStars, stars);
        matched.earnedXp = Math.max(matched.earnedXp, notaXp);
        updatedByKey[ck] = Math.max(updatedByKey[ck] || 0, Number(nr.updatedMs) || 0);
      }
    });

    return Object.keys(byKey)
      .sort(function (a, b) { return (updatedByKey[b] || 0) - (updatedByKey[a] || 0); })
      .map(function (k) { return byKey[k]; });
  }

  function syncKssmFromLocal() {
    var items = collectKssmAndNotaItems();
    if (!items.length) return Promise.resolve({ ok: true, synced: 0 });
    if (items.length <= KSSM_SYNC_BATCH_LIMIT) {
      return callRpc("student_sync_kssm_progress", { p_items: items }, true);
    }
    var idx = 0;
    var totalSynced = 0;
    function nextBatch() {
      var chunk = items.slice(idx, idx + KSSM_SYNC_BATCH_LIMIT);
      if (!chunk.length) return Promise.resolve({ ok: true, synced: totalSynced });
      idx += chunk.length;
      return callRpc("student_sync_kssm_progress", { p_items: chunk }, true).then(function (res) {
        if (!res || !res.ok) return res || { ok: false };
        totalSynced += Number(res.synced) || chunk.length;
        return nextBatch();
      });
    }
    return nextBatch();
  }

  function failResult(res) {
    var out = { ok: false };
    if (isPlainObj(res)) {
      if (res.authExpired) out.authExpired = true;
      if (res.skipped) out.skipped = true;
      if (typeof res.status === "number") out.status = res.status;
      if (res.timeout) out.timeout = true;
      if (res.networkError) out.networkError = true;
    }
    return out;
  }

  function pullKssmToLocal() {
    return callRpc("student_get_kssm_progress", {}, true).then(function (res) {
      if (!res || !res.ok || !Array.isArray(res.items)) return failResult(res);
      var kssmStore = readJson("etutor_kssm_bab_xp_v1", {});
      if (!isPlainObj(kssmStore.chapters)) kssmStore.chapters = {};
      var changed = false;
      res.items.forEach(function (it) {
        if (!isPlainObj(it) || !it.chapterKey) return;
        var cur = isPlainObj(kssmStore.chapters[it.chapterKey]) ? kssmStore.chapters[it.chapterKey] : {};
        var curXp = Math.max(0, Number(cur.earnedXp) || 0);
        var remXp = Math.max(0, Number(it.earnedXp) || 0);
        var curStars = Math.max(0, Number(cur.notaStars) || 0);
        var remStars = Math.max(0, Number(it.notaStars) || 0);
        var remDone = Boolean(it.notaCompleted);
        if (remXp > curXp || (remDone && !cur.notaCompleted) || remStars > curStars) {
          kssmStore.chapters[it.chapterKey] = Object.assign({}, cur, {
            earnedXp: Math.max(curXp, remXp),
            notaCompleted: Boolean(cur.notaCompleted || remDone),
            notaStars: Math.max(curStars, remStars)
          });
          changed = true;
        }
      });
      if (changed) {
        var sum = 0;
        Object.keys(kssmStore.chapters).forEach(function (k) { sum += Math.max(0, Number(kssmStore.chapters[k] && kssmStore.chapters[k].earnedXp) || 0); });
        kssmStore.totalXp = Math.max(Number(kssmStore.totalXp) || 0, sum);
        try { localStorage.setItem("etutor_kssm_bab_xp_v1", JSON.stringify(kssmStore)); } catch (_) {}
      }
      return { ok: true, changed: changed };
    }).catch(function () { return { ok: false }; });
  }

  function mergeTpRecord(baseRec, incomingRec) {
    var b = isPlainObj(baseRec) ? baseRec : {};
    var inc = isPlainObj(incomingRec) ? incomingRec : {};
    var bLevels = isPlainObj(b.levels) ? b.levels : {};
    var iLevels = isPlainObj(inc.levels) ? inc.levels : {};
    var mergedLevels = Object.assign({}, bLevels);
    var levelsChanged = false;
    Object.keys(iLevels).forEach(function (lk) {
      if (iLevels[lk] && !mergedLevels[lk]) {
        mergedLevels[lk] = true;
        levelsChanged = true;
      }
    });
    var bMax = Number(b.maxTp) || 0;
    var iMax = Number(inc.maxTp) || 0;
    var nextMax = Math.max(bMax, iMax);
    Object.keys(mergedLevels).forEach(function (lk) {
      if (mergedLevels[lk]) nextMax = Math.max(nextMax, Number(lk) || 0);
    });
    return {
      record: Object.assign({}, b, inc, { levels: mergedLevels, maxTp: nextMax }),
      changed: nextMax > bMax || levelsChanged
    };
  }

  function pullGamificationToLocal() {
    return callRpc("get_student_gamification_state", {}, true).then(function (res) {
      if (!res || !res.ok || !isPlainObj(res.state)) return failResult(res);
      var rem = res.state, changed = false;
      var remCaXp = Math.max(0, Number(rem.cikguAjarXp) || 0);
      var locCaXp = Math.max(0, parseInt(readStorageItem("cikgu_ajar_xp_v2") || "0", 10) || 0);
      if (remCaXp > locCaXp) {
        try { localStorage.setItem("cikgu_ajar_xp_v2", String(remCaXp)); } catch (_) {}
        changed = true;
      }
      if (isPlainObj(rem.eduquestTp)) {
        var tpWrap = readJson("etutor_kssm_tp_v1", {});
        var tpCh = isPlainObj(tpWrap.chapters) ? tpWrap.chapters : {};
        var tpChanged = false;
        Object.keys(rem.eduquestTp).forEach(function (ck) {
          var rRec = rem.eduquestTp[ck];
          if (!isPlainObj(rRec)) return;
          var merged = mergeTpRecord(tpCh[ck], rRec);
          if (merged.changed) {
            tpCh[ck] = merged.record;
            tpChanged = true;
          }
        });
        if (tpChanged) {
          try { localStorage.setItem("etutor_kssm_tp_v1", JSON.stringify({ chapters: tpCh })); } catch (_) {}
          changed = true;
        }
      }
      return { ok: true, changed: changed };
    }).catch(function () { return { ok: false }; });
  }

  function syncGamificationPatch(patch) {
    if (!isPlainObj(patch)) return Promise.resolve({ ok: false });
    return callRpc("get_student_gamification_state", {}, true).then(function (res) {
      if (!res || !res.ok || !isPlainObj(res.state)) {
        return failResult(res);
      }
      var locGamif = readJson("etutor_gamification_v1", {});
      var next = Object.assign({}, locGamif, res.state);
      if (patch.cikguAjarXp != null) {
        next.cikguAjarXp = Math.max(Number(next.cikguAjarXp) || 0, Number(patch.cikguAjarXp) || 0);
      }
      if (isPlainObj(patch.eduquestTp)) {
        var mergedTp = Object.assign({}, isPlainObj(next.eduquestTp) ? next.eduquestTp : {});
        Object.keys(patch.eduquestTp).forEach(function (ck) {
          if (!isPlainObj(patch.eduquestTp[ck])) return;
          mergedTp[ck] = mergeTpRecord(mergedTp[ck], patch.eduquestTp[ck]).record;
        });
        next.eduquestTp = mergedTp;
      }
      try { localStorage.setItem("etutor_gamification_v1", JSON.stringify(next)); } catch (_) {}
      return callRpc("save_student_gamification_state", { p_state: next }, true);
    }).catch(function () { return { ok: false }; });
  }

  var eqTimer = null;
  function flushEduquestSync() {
    if (!eqTimer) return;
    clearTimeout(eqTimer);
    eqTimer = null;
    syncKssmFromLocal();
    var tpWrap = readJson("etutor_kssm_tp_v1", {});
    if (isPlainObj(tpWrap.chapters) && Object.keys(tpWrap.chapters).length) {
      syncGamificationPatch({ eduquestTp: tpWrap.chapters });
    }
  }

  function scheduleEduquestSync() {
    clearTimeout(eqTimer);
    eqTimer = setTimeout(flushEduquestSync, 1200);
  }

  if (typeof window.addEventListener === "function") {
    window.addEventListener("pagehide", flushEduquestSync);
  }
  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") flushEduquestSync();
    });
  }

  function initEduquestSync(formNum, subjectSlug, onPullChanged) {
    trackEvent("eduquest_enter", { formLevel: "T" + formNum, subject: subjectSlug });
    return Promise.all([
      pullKssmToLocal().catch(function () { return { ok: false }; }),
      pullGamificationToLocal().catch(function () { return { ok: false }; })
    ]).then(function (arr) {
      if (((arr[0] && arr[0].changed) || (arr[1] && arr[1].changed)) && typeof onPullChanged === "function") {
        onPullChanged();
      }
      return syncKssmFromLocal();
    }).catch(function () { return { ok: false }; });
  }

  window.etutorCloudSync = {
    trackEvent: trackEvent,
    syncKssmFromLocal: syncKssmFromLocal,
    pullKssmToLocal: pullKssmToLocal,
    pullGamificationToLocal: pullGamificationToLocal,
    syncGamificationPatch: syncGamificationPatch,
    scheduleEduquestSync: scheduleEduquestSync,
    flushEduquestSync: flushEduquestSync,
    initEduquestSync: initEduquestSync
  };
})();
