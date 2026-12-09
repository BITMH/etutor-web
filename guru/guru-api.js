(function () {
  "use strict";

  var cachedClient = null;
  var cachedManifests = null;
  var cachedQuizCatalog = null;
  var cachedRphManifest = null;
  var cachedRphBooks = {};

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
    if (cachedManifests) return cachedManifests;
    function grab(url) {
      return fetch(url).then(function (r) { return r && r.ok ? r.json() : null; }).catch(function () { return null; });
    }
    var out = await Promise.all([grab("../kssm/manifest.json"), grab("../nota-interaktif/manifest.json")]);
    cachedManifests = {
      kssm: out[0] && Array.isArray(out[0].chapters) ? out[0].chapters : [],
      nota: out[1] && Array.isArray(out[1].chapters) ? out[1].chapters : []
    };
    return cachedManifests;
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
      if (parsed && Array.isArray(parsed.items) && parsed.items.length) items = parsed.items;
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
          var resp = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": isWorker ? "application/json" : "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "publicDashboard" }),
            redirect: "follow"
          });
          var data = resp.ok ? await resp.json() : null;
          if (data && data.ok && Array.isArray(data.catalog)) items = data.catalog;
        } catch (_) {}
      }
    }

    cachedQuizCatalog = splitQuizCatalog(items);
    return cachedQuizCatalog;
  }

  async function loadRphSyllabusManifest() {
    if (cachedRphManifest) return cachedRphManifest;
    try {
      var r = await fetch("../data/rph-syllabus/manifest.json");
      if (r && r.ok) cachedRphManifest = await r.json();
    } catch (_) {}
    return cachedRphManifest || { books: [] };
  }

  async function loadRphSyllabusBook(slug) {
    if (!slug) return { topics: [] };
    if (cachedRphBooks[slug]) return cachedRphBooks[slug];
    try {
      var r = await fetch("../data/rph-syllabus/" + encodeURIComponent(slug) + ".json");
      if (r && r.ok) cachedRphBooks[slug] = await r.json();
    } catch (_) {}
    return cachedRphBooks[slug] || { topics: [] };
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
      var resp = await fetch(base + "/v1/rph-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify(payload || {})
      });
      var data = await resp.json().catch(function () { return null; });
      if (!resp.ok || !data) return { ok: false, detail: (data && data.detail) || ("Ralat pelayan (" + resp.status + ")") };
      return data;
    } catch (err) {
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
      var resp = await fetch(base + "/v1/semak", {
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
      });
      var data = await resp.json().catch(function () { return null; });
      if (!resp.ok || !data || !data.ulasan) {
        return { ok: false, error: (data && (data.detail || data.error)) || ("Ralat AI (" + resp.status + ")") };
      }
      var raw = String(data.ulasan || "");
      var clean = raw.replace(/\*\*/g, "").trim();
      var m = clean.match(/\b(?:Markah|Skor|Jumlah)(?:\s+(?:Cikgu\s+AI|Cadangan|Diperoleh))?\s*[:=-]?\s*(\d+(?:\.\d+)?)\s*(?:\/|daripada)\s*(\d+(?:\.\d+)?)/i)
        || clean.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+)\s*markah/i);
      var parsedMarks = m ? Number(m[1]) : null;
      var maxM = Number(p.maxMarks) || (m ? Number(m[2]) : 5);
      if (parsedMarks !== null && !isNaN(parsedMarks)) parsedMarks = Math.min(maxM, Math.max(0, parsedMarks));
      return {
        ok: true,
        marks: parsedMarks,
        explanation: clean,
        tokenCost: Number(data.token_cost || 1),
        dailyRemaining: data.daily_remaining,
        paidBalance: data.paid_balance
      };
    } catch (err) {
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
    removeStudent: function (classId, studentId) {
      return callRpc("teacher_remove_student", { p_class_id: classId, p_student_id: studentId });
    },
    createAssignment: function (p) { return callRpc("teacher_create_assignment", p); },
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
