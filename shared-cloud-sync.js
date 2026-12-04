/**
 * public-web/shared-cloud-sync.js
 * Pembantu ringan untuk sync progres EduQuest / Cikgu Ajar dan penjejakan analitik ke Supabase
 * tanpa bergantung pada bundle penuh portal utama.
 */
(function () {
  if (typeof window === "undefined") return;

  function getCfg() {
    var cfg = window.ETUTOR_CONFIG || {};
    var url = String(cfg.SUPABASE_URL || "").trim().replace(/\/+$/, "");
    var anon = String(cfg.SUPABASE_ANON_KEY || "").trim();
    return url && anon ? { url: url, anon: anon } : null;
  }

  function getAccessToken() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && /^sb-.*-auth-token$/.test(k)) {
          var raw = localStorage.getItem(k);
          var parsed = raw ? JSON.parse(raw) : null;
          if (parsed && typeof parsed.access_token === "string" && parsed.access_token) {
            return parsed.access_token;
          }
        }
      }
    } catch (_) {}
    return "";
  }

  function detectDevice() {
    var w = window.innerWidth || 0;
    if (w > 0 && w <= 767) return "mobile";
    if (w > 767 && w <= 1024) return "tablet";
    return "desktop";
  }

  function callRpc(fnName, body, requireUser) {
    var cfg = getCfg();
    if (!cfg || typeof fetch !== "function") return Promise.resolve({ ok: false, skipped: true });
    var userTok = getAccessToken();
    if (requireUser && !userTok) return Promise.resolve({ ok: false, skipped: true });
    var bearer = userTok || cfg.anon;
    return fetch(cfg.url + "/rest/v1/rpc/" + encodeURIComponent(fnName), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": cfg.anon,
        "Authorization": "Bearer " + bearer
      },
      body: JSON.stringify(body || {})
    })
      .then(function (r) { return r && r.ok ? r.json() : { ok: false }; })
      .catch(function () { return { ok: false }; });
  }

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      var parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (_) { return fallback; }
  }

  function trackEvent(eventName, props) {
    var p = props && typeof props === "object" ? props : {};
    return callRpc("log_portal_analytics_event", {
      p_event_name: String(eventName || "").trim().toLowerCase(),
      p_device_type: detectDevice(),
      p_is_inapp_webview: false,
      p_form_level: String(p.formLevel || "").trim().slice(0, 8),
      p_subject: String(p.subject || "").trim().slice(0, 64),
      p_meta: (p.meta && typeof p.meta === "object" && !Array.isArray(p.meta)) ? p.meta : {}
    }, false);
  }

  function collectKssmAndNotaItems() {
    var kssmStore = readJson("etutor_kssm_bab_xp_v1", {});
    var chapMap = (kssmStore.chapters && typeof kssmStore.chapters === "object") ? kssmStore.chapters : {};
    var notaMap = readJson("etutor_nota_progress_v1", {});
    var byKey = {};

    Object.keys(chapMap).forEach(function (ck) {
      var rec = chapMap[ck];
      var m = String(ck).match(/^(.+)-t([1-5])-bab-(\d+)$/);
      if (!m || !rec || typeof rec !== "object") return;
      var xp = Math.max(0, Number(rec.earnedXp) || 0);
      var ansCnt = rec.answers && typeof rec.answers === "object" ? Object.keys(rec.answers).length : 0;
      if (xp <= 0 && ansCnt <= 0) return;
      var stars = xp >= 80 ? 3 : (xp >= 50 ? 2 : (xp > 0 ? 1 : 0));
      byKey[ck] = {
        chapterKey: ck, subjectSlug: m[1], formNum: Number(m[2]), bab: Number(m[3]),
        mcqCorrect: Math.min(10, Math.round(xp / 10)), mcqTotal: 10,
        earnedXp: xp, notaCompleted: Boolean(rec.notaCompleted), notaStars: Math.max(stars, Number(rec.notaStars) || 0)
      };
    });

    Object.keys(notaMap).forEach(function (notaId) {
      var nr = notaMap[notaId];
      if (!nr || typeof nr !== "object") return;
      var pct = Number(nr.masteryPct) || 0;
      var tot = Math.max(1, Number(nr.totalUnits) || 6);
      var done = Math.max(0, Number(nr.completedUnits) || 0);
      var notaXp = Math.max(0, Number(nr.xp) || 0);
      var isDone = pct >= 80 || done >= tot;
      var stars = Math.max(Number(nr.stars) || 0, pct >= 80 ? 3 : (pct >= 50 ? 2 : (done > 0 || notaXp > 0 ? 1 : 0)));
      if (!isDone && stars === 0 && notaXp <= 0) return;
      var matched = Object.keys(byKey).map(function (k) { return byKey[k]; }).find(function (it) {
        return notaId.indexOf(it.subjectSlug) !== -1 && notaId.indexOf("t" + it.formNum) !== -1 &&
          (notaId.indexOf("bab-" + it.bab) !== -1 || notaId.indexOf("-b" + it.bab) !== -1);
      });
      if (!matched) {
        var nm = String(notaId).match(/^(.+?)-t([1-5])-b(?:ab-)?(\d+)/);
        if (nm) {
          var ck = nm[1] + "-t" + nm[2] + "-bab-" + nm[3];
          byKey[ck] = byKey[ck] || {
            chapterKey: ck, subjectSlug: nm[1], formNum: Number(nm[2]), bab: Number(nm[3]),
            mcqCorrect: 0, mcqTotal: 10, earnedXp: 0, notaCompleted: false, notaStars: 0
          };
          matched = byKey[ck];
        }
      }
      if (matched) {
        matched.notaCompleted = matched.notaCompleted || isDone;
        matched.notaStars = Math.max(matched.notaStars, stars);
        matched.earnedXp = Math.max(matched.earnedXp, notaXp);
      }
    });

    return Object.keys(byKey).map(function (k) { return byKey[k]; }).slice(0, 120);
  }

  function syncKssmFromLocal() {
    var items = collectKssmAndNotaItems();
    if (!items.length) return Promise.resolve({ ok: true, synced: 0 });
    return callRpc("student_sync_kssm_progress", { p_items: items }, true);
  }

  function pullKssmToLocal() {
    return callRpc("student_get_kssm_progress", {}, true).then(function (res) {
      if (!res || !res.ok || !Array.isArray(res.items)) return { ok: false };
      var kssmStore = readJson("etutor_kssm_bab_xp_v1", {});
      if (!kssmStore.chapters || typeof kssmStore.chapters !== "object") kssmStore.chapters = {};
      var changed = false;
      res.items.forEach(function (it) {
        if (!it || !it.chapterKey) return;
        var cur = kssmStore.chapters[it.chapterKey] || {};
        var remXp = Math.max(0, Number(it.earnedXp) || 0);
        if (remXp > (Number(cur.earnedXp) || 0)) {
          kssmStore.chapters[it.chapterKey] = Object.assign({}, cur, {
            earnedXp: remXp,
            notaCompleted: Boolean(cur.notaCompleted || it.notaCompleted),
            notaStars: Math.max(Number(cur.notaStars) || 0, Number(it.notaStars) || 0)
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
    });
  }

  function pullGamificationToLocal() {
    return callRpc("get_student_gamification_state", {}, true).then(function (res) {
      if (!res || !res.ok || !res.state || typeof res.state !== "object") return { ok: false };
      var rem = res.state, changed = false;
      var remCaXp = Math.max(0, Number(rem.cikguAjarXp) || 0);
      var locCaXp = Math.max(0, parseInt(localStorage.getItem("cikgu_ajar_xp_v2") || "0", 10) || 0);
      if (remCaXp > locCaXp) {
        try { localStorage.setItem("cikgu_ajar_xp_v2", String(remCaXp)); } catch (_) {}
        changed = true;
      }
      if (rem.eduquestTp && typeof rem.eduquestTp === "object") {
        var tpWrap = readJson("etutor_kssm_tp_v1", {});
        var tpCh = (tpWrap.chapters && typeof tpWrap.chapters === "object") ? tpWrap.chapters : {};
        var tpChanged = false;
        Object.keys(rem.eduquestTp).forEach(function (ck) {
          var rMax = Number(rem.eduquestTp[ck] && rem.eduquestTp[ck].maxTp) || 0;
          var lMax = Number(tpCh[ck] && tpCh[ck].maxTp) || 0;
          if (rMax > lMax) {
            tpCh[ck] = Object.assign({}, tpCh[ck] || {}, rem.eduquestTp[ck], { maxTp: rMax });
            tpChanged = true;
          }
        });
        if (tpChanged) {
          try { localStorage.setItem("etutor_kssm_tp_v1", JSON.stringify({ chapters: tpCh })); } catch (_) {}
          changed = true;
        }
      }
      return { ok: true, changed: changed };
    });
  }

  function syncGamificationPatch(patch) {
    if (!patch || typeof patch !== "object") return Promise.resolve({ ok: false });
    return callRpc("get_student_gamification_state", {}, true).then(function (res) {
      var base = (res && res.ok && res.state && typeof res.state === "object") ? Object.assign({}, res.state) : {};
      var locGamif = readJson("etutor_gamification_v1", {});
      var next = Object.assign({}, locGamif, base);
      if (patch.cikguAjarXp != null) {
        next.cikguAjarXp = Math.max(Number(next.cikguAjarXp) || 0, Number(patch.cikguAjarXp) || 0);
      }
      if (patch.eduquestTp && typeof patch.eduquestTp === "object") {
        next.eduquestTp = Object.assign({}, next.eduquestTp || {}, patch.eduquestTp);
      }
      try { localStorage.setItem("etutor_gamification_v1", JSON.stringify(next)); } catch (_) {}
      return callRpc("save_student_gamification_state", { p_state: next }, true);
    });
  }

  var eqTimer = null;
  function scheduleEduquestSync() {
    clearTimeout(eqTimer);
    eqTimer = setTimeout(function () {
      syncKssmFromLocal();
      var tpWrap = readJson("etutor_kssm_tp_v1", {});
      if (tpWrap.chapters && Object.keys(tpWrap.chapters).length) {
        syncGamificationPatch({ eduquestTp: tpWrap.chapters });
      }
    }, 1200);
  }

  function initEduquestSync(formNum, subjectSlug, onPullChanged) {
    trackEvent("eduquest_enter", { formLevel: "T" + formNum, subject: subjectSlug });
    return Promise.all([pullKssmToLocal(), pullGamificationToLocal()]).then(function (arr) {
      if (((arr[0] && arr[0].changed) || (arr[1] && arr[1].changed)) && typeof onPullChanged === "function") {
        onPullChanged();
      }
      return syncKssmFromLocal();
    });
  }

  window.etutorCloudSync = {
    trackEvent: trackEvent,
    syncKssmFromLocal: syncKssmFromLocal,
    pullKssmToLocal: pullKssmToLocal,
    pullGamificationToLocal: pullGamificationToLocal,
    syncGamificationPatch: syncGamificationPatch,
    scheduleEduquestSync: scheduleEduquestSync,
    initEduquestSync: initEduquestSync
  };
})();
