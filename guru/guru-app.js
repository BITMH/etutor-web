(function () {
  "use strict";

  var Api = window.ETGuruApi;
  var Auth = window.ETGuruAuth;
  var R = window.ETGuruRubric;

  var state = {
    profile: null,
    classes: [],
    activeClassId: "",
    classDetail: null,
    paper2Submissions: [],
    spmSubmissions: [],
    activeSpmSubId: "",
    spmDirty: false,
    teacherWallet: null,
    activeTab: "classes",
    activeAssignmentId: "",
    manifests: { kssm: [], nota: [], klon: [], trial: [] }
  };

  var selectSeq = 0;
  var bootstrapSeq = 0;

  function toast(msg) {
    var el = document.getElementById("guruToast");
    if (!el) return;
    el.textContent = String(msg || "");
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 3400);
  }

  function syncTabUi(tab) {
    document.querySelectorAll("[data-guru-tab]").forEach(function (b) {
      var active = b.getAttribute("data-guru-tab") === tab;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    var tabIds = {
      classes: "guruTabClasses",
      tasks: "guruTabTasks",
      grading: "guruTabGrading",
      reports: "guruTabReports",
      rph: "guruTabRph"
    };
    Object.keys(tabIds).forEach(function (key) {
      var el = document.getElementById(tabIds[key]);
      if (el) el.hidden = tab !== key;
    });
  }

  function switchTab(tab) {
    if (tab !== state.activeTab && state.spmDirty) {
      if (!window.confirm("Ada perubahan semakan belum disimpan. Tukar tab tanpa simpan draf?")) return;
      state.spmDirty = false;
    }
    state.activeTab = tab;
    syncTabUi(tab);
    renderActiveTab();
  }

  function renderActiveTab() {
    if (state.activeTab === "classes") window.ETGuruClasses.renderClassesTab(state);
    else if (state.activeTab === "tasks") window.ETGuruAssignments.renderTasksTab(state);
    else if (state.activeTab === "grading") window.ETGuruGrading.renderGradingTab(state);
    else if (state.activeTab === "reports") window.ETGuruReports.renderReportsTab(state);
    else if (state.activeTab === "rph" && window.ETGuruRph) window.ETGuruRph.renderRphTab(state);
  }

  function syncClassPicker() {
    var sel = document.getElementById("guruActiveClassSelect");
    var active = (state.classes || []).filter(function (c) { return !c.isArchived; });
    if (!active.length) {
      state.activeClassId = "";
      if (sel) sel.innerHTML = '<option value="">Tiada kelas aktif</option>';
      return;
    }
    if (!state.activeClassId || !active.some(function (c) { return c.id === state.activeClassId; })) {
      state.activeClassId = active[0].id;
    }
    if (!sel) return;
    sel.innerHTML = active.map(function (c) {
      return '<option value="' + R.esc(c.id) + '"' + (c.id === state.activeClassId ? " selected" : "") + ">" + R.esc(c.className + " • " + c.subject) + "</option>";
    }).join("");
  }

  function resetState() {
    selectSeq += 1;
    state.profile = null;
    state.classes = [];
    state.activeClassId = "";
    state.classDetail = null;
    state.paper2Submissions = [];
    state.spmSubmissions = [];
    state.activeSpmSubId = "";
    state.spmDirty = false;
    state.teacherWallet = null;
    state.activeTab = "classes";
    state.activeAssignmentId = "";
    syncTabUi("classes");
    syncClassPicker();
  }

  function handleAuthExpired(res) {
    resetState();
    Auth.showScreen("login");
    toast((res && res.error) || "Sesi tamat. Sila log masuk semula.");
  }

  async function selectClass(classId) {
    var nextId = classId || "";
    if (nextId !== state.activeClassId && state.spmDirty) {
      if (!window.confirm("Ada perubahan semakan belum disimpan. Tukar kelas tanpa simpan draf?")) {
        syncClassPicker();
        return;
      }
      state.spmDirty = false;
    }
    var prevId = state.activeClassId;
    var reqSeq = ++selectSeq;
    state.activeClassId = nextId;
    if (nextId !== prevId) state.activeSpmSubId = "";
    syncClassPicker();
    var requestedId = state.activeClassId;
    if (!requestedId) {
      state.classDetail = null;
      state.paper2Submissions = [];
      state.spmSubmissions = [];
      state.activeSpmSubId = "";
      state.spmDirty = false;
      state.teacherWallet = null;
      renderActiveTab();
      return;
    }
    var both = await Promise.all([
      Api.getClassDetail(requestedId).catch(function (err) {
        return { ok: false, error: (err && err.message) || "Gagal memuatkan data kelas." };
      }),
      Api.listPaper2Submissions
        ? Api.listPaper2Submissions(requestedId).catch(function (err) {
            return { ok: false, submissions: [], error: err && err.message };
          })
        : Promise.resolve({ ok: false, submissions: [] }),
      Api.listSpmExamSubmissions
        ? Api.listSpmExamSubmissions(requestedId).catch(function (err) {
            return { ok: false, submissions: [], error: err && err.message };
          })
        : Promise.resolve({ ok: false, submissions: [] }),
      Api.getTeacherWallet
        ? Api.getTeacherWallet().catch(function () { return null; })
        : Promise.resolve(null)
    ]);
    if (reqSeq !== selectSeq || requestedId !== state.activeClassId) return;
    var res = both[0];
    var p2Res = both[1];
    var spmRes = both[2];
    var walletRes = both[3];
    var expiredRes = [res, p2Res, spmRes, walletRes].find(function (r) { return r && r.authExpired; });
    if (expiredRes) {
      handleAuthExpired(expiredRes);
      return;
    }
    if (!res || !res.ok) {
      toast((res && res.error) || "Gagal memuatkan data kelas.");
    }
    state.classDetail = (res && res.ok) ? res : null;
    state.paper2Submissions = (p2Res && p2Res.ok && Array.isArray(p2Res.submissions)) ? p2Res.submissions : [];
    state.spmSubmissions = (spmRes && spmRes.ok && Array.isArray(spmRes.submissions)) ? spmRes.submissions : [];
    state.teacherWallet = (walletRes && walletRes.ok) ? walletRes : null;
    renderActiveTab();
  }

  async function reloadClasses(preferClassId) {
    var res;
    try {
      res = await Api.listClasses();
    } catch (err) {
      res = { ok: false, error: (err && err.message) || "Gagal memuatkan senarai kelas." };
    }
    if (res && res.authExpired) {
      handleAuthExpired(res);
      return;
    }
    if (!res || !res.ok) {
      toast((res && res.error) || "Gagal memuatkan senarai kelas.");
      state.classes = [];
      state.activeClassId = "";
      syncClassPicker();
      await selectClass("");
      return;
    }
    state.classes = Array.isArray(res.classes) ? res.classes : [];
    state.activeClassId = preferClassId || state.activeClassId || "";
    syncClassPicker();
    await selectClass(state.activeClassId);
  }

  function openGradingFor(assignmentId) {
    state.activeAssignmentId = assignmentId || "";
    switchTab("grading");
  }

  async function bootstrapApp() {
    var reqBoot = ++bootstrapSeq;
    resetState();
    try {
      var sb = Api.getSb();
      if (!sb) {
        Auth.showScreen("login");
        return;
      }
      var sessRes = await sb.auth.getSession();
      if (reqBoot !== bootstrapSeq) return;
      var sess = sessRes && sessRes.data ? sessRes.data.session : null;
      if (!sess || !sess.user) {
        resetState();
        Auth.showScreen("login");
        return;
      }
      var profRes = await Api.getTeacherProfile();
      if (reqBoot !== bootstrapSeq) return;
      if (!profRes || !profRes.ok) {
        resetState();
        Auth.showScreen("login");
        if (profRes && profRes.error) toast(profRes.error);
        return;
      }
      state.profile = profRes.profile;
      if (!state.profile.teacherOnboardingCompleted) {
        Auth.showScreen("onboarding", state.profile, false);
        return;
      }
      Auth.showScreen("app", state.profile, false);
      var resAll = await Promise.all([Api.loadContentManifests(), Api.loadQuizCatalog()]);
      if (reqBoot !== bootstrapSeq) return;
      state.manifests = Object.assign({}, resAll[0], resAll[1]);
      await reloadClasses("");
    } catch (err) {
      if (reqBoot !== bootstrapSeq) return;
      resetState();
      Auth.showScreen("login");
      toast((err && err.message) || "Gagal memuatkan portal guru.");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    Auth.bindAuthEvents(bootstrapApp, resetState);
    document.querySelectorAll("[data-guru-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () { switchTab(btn.getAttribute("data-guru-tab")); });
    });
    var clsSel = document.getElementById("guruActiveClassSelect");
    if (clsSel) {
      clsSel.addEventListener("change", function () { selectClass(clsSel.value); });
    }
    window.addEventListener("beforeunload", function (e) {
      if (state.spmDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    });
    bootstrapApp();
  });

  window.ETGuru = {
    get profile() { return state.profile; },
    toast: toast,
    reloadClasses: reloadClasses,
    selectClass: selectClass,
    openGradingFor: openGradingFor,
    refreshWallet: async function () {
      if (!Api.getTeacherWallet) return;
      var w = await Api.getTeacherWallet().catch(function () { return null; });
      if (w && w.ok) state.teacherWallet = w;
    }
  };
})();
