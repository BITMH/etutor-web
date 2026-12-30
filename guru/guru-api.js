(function () {
  "use strict";

  var cachedClient = null;
  var cachedManifestParts = { kssm: null, nota: null };
  var cachedQuizCatalog = null;
  var cachedRphManifest = null;
  var cachedRphBooks = {};
  var LIVE_CATALOG_TTL_MS = 30 * 60 * 1000;

  function fetchWithTimeout(url, init, timeoutMs) {
    var ms = Number(timeoutMs) || 10000;
    if (typeof AbortController !== "function") {
      return fetch(url, init);
    }
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, ms);
    var opts = Object.assign({}, init || {}, { signal: ctrl.signal });
    return fetch(url, opts).then(
      function (res) { clearTimeout(timer); return res; },
      function (err) { clearTimeout(timer); throw err; }
    );
  }

  function getSb() {
    if (cachedClient) return cachedClient;
    var cfg = window.ETUTOR_CONFIG || {};
    var url = String(cfg.SUPABASE_URL || "").trim().replace(/\/+$/, "");
    var key = String(cfg.SUPABASE_ANON_KEY || "").trim();
    if (!url || !key || !window.supabase || typeof window.supabase.createClient !== "function") {
      return null;
    }
    cachedClient = window.supabase.createClient(url, key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" }
    });
    return cachedClient;
  }

  async function callRpc(name, params) {
    var sb = getSb();
    if (!sb) return { ok: false, error: "Supabase belum dikonfigurasi." };
    var res = await sb.rpc(name, params || {});
    if (res.error) return { ok: false, error: res.error.message || "Ralat pelayan." };
    return res.data || { ok: false, error: "Tiada respons." };
  }

  async function loadContentManifests() {
    if (cachedManifestParts.kssm && cachedManifestParts.nota) {
      return { kssm: cachedManifestParts.kssm, nota: cachedManifestParts.nota };
    }
    function grab(url) {
      return fetchWithTimeout(url, null, 10000)
        .then(function (r) { return r && r.ok ? r.json() : null; })
        .catch(function () { return null; });
    }
    var out = await Promise.all([
      cachedManifestParts.kssm ? Promise.resolve(null) : grab("../kssm/manifest.json"),
      cachedManifestParts.nota ? Promise.resolve(null) : grab("../nota-interaktif/manifest.json")
    ]);
    if (!cachedManifestParts.kssm && out[0] && Array.isArray(out[0].chapters)) {
      cachedManifestParts.kssm = out[0].chapters;
    }
    if (!cachedManifestParts.nota && out[1] && Array.isArray(out[1].chapters)) {
      cachedManifestParts.nota = out[1].chapters;
    }
    return {
      kssm: cachedManifestParts.kssm || [],
      nota: cachedManifestParts.nota || []
    };
  }

  function splitQuizCatalog(rawList) {
    var klon = [], trial = [];
    (Array.isArray(rawList) ? rawList : []).forEach(function (it) {
      if (!it || !it.fileId) return;
      var rec = {
        fileId: String(it.fileId),
        title: String(it.cleanTitle || it.title || it.fileName || "Set Soalan SPM"),
        subject: String(it.subject || "SPM"),
        setCode: String(it.setCode || ""),
        stateOrSource: String(it.stateOrSource || ""),
        year: String(it.year || "")
      };
      if (it.category === "klon") klon.push(rec);
      else trial.push(rec);
    });
    return { klon: klon, trial: trial };
  }

  async function loadQuizCatalog() {
    if (cachedQuizCatalog) return cachedQuizCatalog;
    var items = [];
    try {
      var snap = localStorage.getItem("etutor_live_catalog_v1");
      var parsed = snap ? JSON.parse(snap) : null;
      var savedAt = parsed ? Number(parsed.savedAt) : 0;
      if (parsed && Array.isArray(parsed.items) && parsed.items.length && savedAt > 0 && (Date.now() - savedAt) < LIVE_CATALOG_TTL_MS) {
        items = parsed.items;
      }
    } catch (_) {}

    if (!items.length) {
      var sb = getSb();
      if (sb) {
        try {
          var rpc = await sb.rpc("get_cached_quiz_catalog");
          if (rpc && !rpc.error && rpc.data && rpc.data.ok && Array.isArray(rpc.data.catalog)) {
            items = rpc.data.catalog;
          }
        } catch (_) {}
      }
    }

    if (!items.length) {
      var host = (window.location && window.location.hostname) || "";
      var isLocal = /^(localhost|127\.0\.0\.1)$/i.test(host);
      var workerUrl = (window.ETUTOR_CONFIG && window.ETUTOR_CONFIG.QUIZ_CLOUDFLARE_WORKER_URL) || "";
      var endpoint = isLocal ? "/api" : workerUrl;
      if (endpoint) {
        try {
          var isWorker = !isLocal && workerUrl && endpoint === workerUrl;
          var resp = await fetchWithTimeout(endpoint, {
            method: "POST",
            headers: { "Content-Type": isWorker ? "application/json" : "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "publicDashboard" }),
            redirect: "follow"
          }, 10000);
          var data = resp.ok ? await resp.json() : null;
          if (data && data.ok && Array.isArray(data.catalog)) items = data.catalog;
        } catch (_) {}
      }
    }

    var result = splitQuizCatalog(items);
    if (result.klon.length || result.trial.length) {
      cachedQuizCatalog = result;
    }
    return result;
  }

  async function loadRphSyllabusManifest() {
    if (cachedRphManifest) return cachedRphManifest;
    try {
      var r = await fetchWithTimeout("../data/rph-syllabus/manifest.json", null, 10000);
      if (r && r.ok) {
        var data = await r.json();
        if (data && Array.isArray(data.books)) cachedRphManifest = data;
      }
    } catch (_) {}
    return cachedRphManifest || { books: [] };
  }

  async function loadRphSyllabusBook(slug) {
    if (!slug) return null;
    if (cachedRphBooks[slug]) return cachedRphBooks[slug];
    try {
      var r = await fetchWithTimeout("../data/rph-syllabus/" + encodeURIComponent(slug) + ".json", null, 10000);
      if (r && r.ok) {
        var data = await r.json();
        if (data && typeof data === "object" && !Array.isArray(data)) {
          cachedRphBooks[slug] = data;
          return data;
        }
      }
    } catch (_) {}
    return null;
  }

  async function generateRphAi(payload) {
    var sb = getSb();
    var cfg = window.ETUTOR_CONFIG || {};
    var base = String(cfg.CIKGU_SUPABASE_EDGE_URL || "").replace(/\/+$/, "");
    if (!sb || !base) return { ok: false, detail: "Enjin AI belum dikonfigurasi." };
    var sessRes = await sb.auth.getSession();
    var token = sessRes && sessRes.data && sessRes.data.session ? sessRes.data.session.access_token : "";
    if (!token) return { ok: false, detail: "Sila log masuk semula." };
    try {
      var resp = await fetchWithTimeout(base + "/v1/rph-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify(payload || {})
      }, 45000);
      var data = await resp.json().catch(function () { return null; });
      if (!resp.ok || !data) return { ok: false, detail: (data && data.detail) || ("Ralat pelayan (" + resp.status + ")") };
      return data;
    } catch (err) {
      if (err && err.name === "AbortError") {
        return { ok: false, detail: "Masa menunggu pelayan AI tamat. Menggunakan draf templat." };
      }
      return { ok: false, detail: "Sambungan AI tergendala: " + String(err.message || err) };
    }
  }

  async function aiGradeStudentQuestion(payload) {
    var sb = getSb();
    var cfg = window.ETUTOR_CONFIG || {};
    var base = String(cfg.CIKGU_SUPABASE_EDGE_URL || "").replace(/\/+$/, "");
    if (!sb || !base) return { ok: false, error: "Enjin AI belum dikonfigurasi." };
    var sessRes = await sb.auth.getSession();
    var token = sessRes && sessRes.data && sessRes.data.session ? sessRes.data.session.access_token : "";
    if (!token) return { ok: false, error: "Sila log masuk semula." };
    try {
      var p = payload || {};
      var resp = await fetchWithTimeout(base + "/v1/semak", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({
          mod: "semak_pantask2",
          stream: false,
          subjek: String(p.subject || "SPM"),
          soalan: String(p.question || "").slice(0, 5800),
          jawapan_pelajar: String(p.studentAnswer || "").slice(0, 7500),
          skema_rasmi: String(p.scheme || "").slice(0, 4800),
          markah_penuh: Math.max(1, Math.min(100, Number(p.maxMarks) || 5)),
          sub_id: String(p.subId || "")
        })
      }, 35000);
      var data = await resp.json().catch(function () { return null; });
      if (!resp.ok || !data || !data.ulasan) {
        return { ok: false, error: (data && (data.detail || data.error)) || ("Ralat AI (" + resp.status + ")") };
      }
      if (data.sahsiah_signal === "biadab_tegah" || data.sahsiah_signal === "sapaan_sahaja") {
        return { ok: false, error: "Respons AI bukan keputusan pemarkahan sah (tiada markah dikesan). Sila semak manual." };
      }
      var raw = String(data.ulasan || "");
      var clean = raw.replace(/\*\*/g, "").trim();
      var m = clean.match(/\b(?:Markah|Skor|Jumlah)(?:\s+(?:Cikgu\s+AI|Cadangan|Diperoleh))?\s*[:=-]?\s*(\d+(?:\.\d+)?)\s*(?:\/|daripada)\s*(\d+(?:\.\d+)?)/i)
        || clean.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+)\s*markah/i);
      var parsedMarks = m ? Number(m[1]) : null;
      if (parsedMarks === null || isNaN(parsedMarks)) {
        return { ok: false, error: "Respons AI bukan keputusan pemarkahan sah (tiada markah dikesan). Sila semak manual." };
      }
      var maxM = Number(p.maxMarks) || (m ? Number(m[2]) : 5);
      parsedMarks = Math.min(maxM, Math.max(0, parsedMarks));
      return {
        ok: true,
        marks: parsedMarks,
        explanation: clean,
        tokenCost: Number(data.token_cost || 1),
        dailyRemaining: data.daily_remaining,
        paidBalance: data.paid_balance
      };
    } catch (err) {
      if (err && err.name === "AbortError") {
        return { ok: false, error: "Masa menunggu semakan AI tamat. Sila cuba semula atau semak manual." };
      }
      return { ok: false, error: "Sambungan AI tergendala: " + String(err.message || err) };
    }
  }

  window.ETGuruApi = {
    getSb: getSb,
    getTeacherProfile: function () { return callRpc("get_teacher_profile"); },
    completeOnboarding: function (p) { return callRpc("complete_teacher_onboarding", p); },
    listClasses: function () { return callRpc("teacher_list_classes"); },
    createClass: function (p) { return callRpc("teacher_create_class", p); },
    archiveClass: function (classId, archived) {
      return callRpc("teacher_archive_class", { p_class_id: classId, p_archived: archived });
    },
    regenerateJoinCode: function (classId) {
      return callRpc("teacher_regenerate_join_code", { p_class_id: classId });
    },
    removeStudent: function (classId, studentId) {
      return callRpc("teacher_remove_student", { p_class_id: classId, p_student_id: studentId });
    },
    createAssignment: function (p) { return callRpc("teacher_create_assignment", p); },
    updateAssignmentStatus: function (assignmentId, status) {
      return callRpc("teacher_update_assignment_status", { p_assignment_id: assignmentId, p_status: status });
    },
    getClassDetail: function (classId) { return callRpc("teacher_get_class_detail", { p_class_id: classId }); },
    gradeSubmission: function (p) { return callRpc("teacher_grade_submission", p); },
    listPaper2Submissions: function (classId) { return callRpc("teacher_list_paper2_submissions", { p_class_id: classId }); },
    gradePaper2Submission: function (p) { return callRpc("teacher_grade_paper2_submission", p); },
    getTeacherWallet: function () { return callRpc("get_my_ai_wallet"); },
    listSpmExamSubmissions: function (classId) { return callRpc("teacher_list_spm_exam_submissions", { p_class_id: classId }); },
    gradeSpmExamSubmission: function (p) { return callRpc("teacher_grade_spm_exam_submission", p); },
    aiGradeStudentQuestion: aiGradeStudentQuestion,
    loadContentManifests: loadContentManifests,
    loadQuizCatalog: loadQuizCatalog,
    loadRphSyllabusManifest: loadRphSyllabusManifest,
    loadRphSyllabusBook: loadRphSyllabusBook,
    generateRphAi: generateRphAi,
    listRph: function (p) { return callRpc("teacher_list_rph", p); },
    saveRph: function (p) { return callRpc("teacher_save_rph", p); },
    deleteRph: function (p) { return callRpc("teacher_delete_rph", p); },
    duplicateRph: function (p) { return callRpc("teacher_duplicate_rph", p); }
  };
})();
