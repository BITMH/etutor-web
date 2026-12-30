(function () {
  "use strict";

  var Api = window.ETGuruApi;
  var R = window.ETGuruRubric;
  var Picker = window.ETGuruRphPicker;
  var Preview = window.ETGuruRphPreview;
  var Fallback = window.ETGuruRphFallback;
  var LOCAL_KEY = "etutor_rph_local_v1";
  var isSaving = false;

  var rphState = {
    subView: "builder",
    editMode: false,
    manifest: null,
    bookCache: {},
    searchSk: "",
    selectedSpMap: {},
    generating: false,
    saving: false,
    lastProvider: "",
    currentRecord: null,
    savedRecords: [],
    filterWeek: "",
    lastClassSyncId: "",
    form: {
      curriculum: "KSSM",
      formCode: "T5",
      bookSlug: "",
      subject: "Bahasa Melayu",
      topicIdx: "0",
      weekNo: 1,
      lessonDate: new Date().toISOString().slice(0, 10),
      startTime: "08:00",
      endTime: "09:00",
      durationMinutes: 60,
      className: "",
      templateMode: "kpm_erph",
      lessonFocus: "normal",
      languageMode: "ms",
      pak21Strategies: ["Think-Pair-Share"],
      teacherNotes: ""
    }
  };

  function loadLocalRph() {
    try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]"); } catch (_) { return []; }
  }

  function saveLocalRph(rec) {
    var list = loadLocalRph().filter(function (x) { return x.id !== rec.id; });
    list.unshift(rec);
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify(list.slice(0, 60))); } catch (_) {}
  }

  function removeLocalRph(id) {
    if (!id) return;
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(loadLocalRph().filter(function (x) { return x.id !== id; })));
    } catch (_) {}
  }

  function addDaysIso(dateStr, days) {
    var m = String(dateStr || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    var d = m ? new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + days)) : new Date(Date.now() + days * 86400000);
    if (isNaN(d.getTime())) d = new Date(Date.now() + days * 86400000);
    return d.toISOString().slice(0, 10);
  }

  async function ensureManifestLoaded() {
    if (!rphState.manifest) {
      rphState.manifest = await Api.loadRphSyllabusManifest();
    }
  }

  function syncActiveClassDefaults(state) {
    var cls = state.classDetail && state.classDetail.classInfo;
    if (!cls || cls.id === rphState.lastClassSyncId) return;
    rphState.lastClassSyncId = cls.id;
    rphState.selectedSpMap = {};
    rphState.searchSk = "";
    rphState.form.topicIdx = "0";
    rphState.form.className = cls.className || "";
    var rawForm = String(cls.formCode || "T5");
    var normForm = rawForm.toUpperCase().indexOf("THN") === 0 ? ("Thn" + rawForm.replace(/\D/g, "")) : rawForm.toUpperCase();
    rphState.form.curriculum = normForm.indexOf("Thn") === 0 ? "KSSR" : "KSSM";
    rphState.form.formCode = normForm;
    if (rphState.manifest && Array.isArray(rphState.manifest.books)) {
      var lowSubj = String(cls.subject || "").toLowerCase().trim();
      var books = rphState.manifest.books;
      var match = books.find(function (b) {
        return b.curriculum === rphState.form.curriculum && b.form === normForm && b.subject.toLowerCase().trim() === lowSubj;
      }) || books.find(function (b) {
        return b.curriculum === rphState.form.curriculum && b.form === normForm && b.subject.toLowerCase().indexOf(lowSubj) !== -1;
      }) || books.find(function (b) {
        return b.curriculum === rphState.form.curriculum && b.subject.toLowerCase().trim() === lowSubj;
      });
      if (match) {
        rphState.form.formCode = match.form;
        rphState.form.bookSlug = match.slug;
      }
    }
  }

  async function ensureSyllabusLoaded() {
    await ensureManifestLoaded();
    var books = (rphState.manifest && rphState.manifest.books) || [];
    var currBooks = books.filter(function (b) { return b.curriculum === rphState.form.curriculum; });
    if (!currBooks.some(function (b) { return b.form === rphState.form.formCode; }) && currBooks[0]) {
      rphState.form.formCode = currBooks[0].form;
    }
    var subjBooks = currBooks.filter(function (b) { return b.form === rphState.form.formCode; });
    if (!subjBooks.some(function (b) { return b.slug === rphState.form.bookSlug; }) && subjBooks[0]) {
      rphState.form.bookSlug = subjBooks[0].slug;
    }
    var slug = rphState.form.bookSlug;
    if (slug && !rphState.bookCache[slug]) {
      rphState.bookCache[slug] = await Api.loadRphSyllabusBook(slug);
    }
  }

  async function handleGenerate(activeTopic, portalState) {
    if (rphState.generating) return;
    var spItems = Object.keys(rphState.selectedSpMap).map(function (k) { return rphState.selectedSpMap[k]; });
    var skMap = {};
    spItems.forEach(function (it) { if (it.skCode) skMap[it.skCode] = { code: it.skCode, title: it.skTitle || "" }; });
    var selectedSk = Object.keys(skMap).map(function (k) { return skMap[k]; });
    var topicTitle = activeTopic ? (activeTopic.code + " " + activeTopic.title) : rphState.form.subject;
    if (!spItems.length && !rphState.form.teacherNotes.trim()) {
      window.ETGuru.toast("Sila tick sekurang-kurangnya 1 Standard Pembelajaran (SP) atau isi catatan tajuk.");
      return;
    }
    rphState.generating = true;
    renderCurrentRphView(portalState);

    try {
      var etLinks = activeTopic && activeTopic.etutorLinks ? activeTopic.etutorLinks : null;
      var payload = {
        curriculum: rphState.form.curriculum,
        formCode: rphState.form.formCode.toUpperCase(),
        subject: rphState.form.subject,
        className: rphState.form.className || "Kelas",
        lessonDate: rphState.form.lessonDate,
        startTime: rphState.form.startTime,
        endTime: rphState.form.endTime,
        durationMinutes: Number(rphState.form.durationMinutes) || 60,
        templateMode: rphState.form.templateMode,
        languageMode: rphState.form.languageMode,
        lessonFocus: rphState.form.lessonFocus,
        topicTitle: topicTitle,
        selectedSk: selectedSk,
        selectedSp: spItems.map(function (s) { return { code: s.code, text: s.text }; }),
        pak21Strategies: rphState.form.pak21Strategies || [],
        teacherNotes: rphState.form.teacherNotes,
        etutorResources: etLinks
      };

      var res = await Api.generateRphAi(payload);
      var rphContent = (res && res.ok && res.rph) ? res.rph : Fallback.buildClientFallbackContent(payload);
      rphState.lastProvider = (res && res.ok)
        ? ("AI: " + (res.provider || "eTutor") + " (Baki: " + (res.daily_remaining ?? "?") + "/" + (res.daily_limit ?? 15) + ")")
        : "Templat Pantas Luar Talian";
      if (!res || !res.ok) window.ETGuru.toast((res && res.detail) || "AI sibuk; draf templat rasmi dijana untuk suntingan.");

      rphState.currentRecord = {
        id: "",
        classId: portalState.activeClassId || "",
        academicYear: new Date().getFullYear(),
        weekNo: Number(rphState.form.weekNo) || 1,
        lessonDate: rphState.form.lessonDate,
        startTime: rphState.form.startTime,
        endTime: rphState.form.endTime,
        durationMinutes: Number(rphState.form.durationMinutes) || 60,
        curriculum: rphState.form.curriculum,
        formCode: rphState.form.formCode,
        subject: rphState.form.subject,
        className: rphState.form.className,
        templateMode: rphState.form.templateMode,
        languageMode: rphState.form.languageMode,
        lessonFocus: rphState.form.lessonFocus,
        topicTitle: topicTitle,
        selectedSk: selectedSk,
        selectedSp: payload.selectedSp,
        rphContent: rphContent,
        reflectionData: {},
        etutorLinks: etLinks,
        status: "ready"
      };
    } catch (err) {
      window.ETGuru.toast((err && err.message) || "Gagal menjana RPH.");
    } finally {
      rphState.generating = false;
      renderCurrentRphView(portalState);
    }
  }

  async function handleSave(rec, portalState) {
    if (isSaving) return;
    isSaving = true;
    rphState.saving = true;
    var oldId = String((rec && rec.id) || "");
    var isLocal = oldId.indexOf("local-") === 0;
    try {
      var payload = Object.assign({}, rec, {
        id: isLocal ? "" : oldId,
        formCode: String(rec.formCode || "T5").toUpperCase()
      });
      var res = await Api.saveRph({ p_payload: payload });
      if (res && res.ok) {
        rec.id = res.id;
        if (isLocal) removeLocalRph(oldId);
        window.ETGuru.toast("RPH berjaya disimpan ke Cloud!");
        await refreshArchive(portalState);
        return;
      }
      if (!rec.id) rec.id = "local-" + Date.now();
      saveLocalRph(rec);
      window.ETGuru.toast("RPH disimpan secara lokal (peranti ini).");
    } catch (_) {
      if (!rec.id) rec.id = "local-" + Date.now();
      saveLocalRph(rec);
      window.ETGuru.toast("RPH disimpan secara lokal (peranti ini).");
    } finally {
      isSaving = false;
      rphState.saving = false;
    }
  }

  async function refreshArchive(portalState) {
    var res = await Api.listRph({ p_limit: 80 });
    var remote = (res && res.ok && Array.isArray(res.records)) ? res.records : [];
    var locals = loadLocalRph();
    var map = {};
    remote.concat(locals).forEach(function (r) { if (r && r.id && !map[r.id]) map[r.id] = r; });
    rphState.savedRecords = Object.keys(map).map(function (k) { return map[k]; });
    if (rphState.subView === "archive") renderCurrentRphView(portalState);
  }

  function renderArchive(host, portalState) {
    var list = (rphState.savedRecords || []).filter(function (r) {
      return !rphState.filterWeek || String(r.weekNo) === String(rphState.filterWeek);
    });
    var rows = list.length ? list.map(function (r) {
      return '<div class="rph-archive-item">' +
        '  <div><strong>Minggu ' + Number(r.weekNo || 1) + " &bull; " + R.esc(r.subject) + " (" + R.esc(r.className || Picker.formLabel(r.formCode)) + ")</strong>" +
        '  <div class="g-muted">' + R.esc(r.lessonDate + " • " + (r.topicTitle || "-")) + "</div></div>" +
        '  <div class="g-flex-wrap">' +
        '    <button type="button" class="g-btn g-btn-sm g-btn-primary js-rph-open" data-id="' + R.esc(r.id) + '">Buka / Sunting</button>' +
        '    <button type="button" class="g-btn g-btn-sm g-btn-outline js-rph-dup" data-id="' + R.esc(r.id) + '">+1 Minggu</button>' +
        '    <button type="button" class="g-btn g-btn-sm g-btn-danger js-rph-del" data-id="' + R.esc(r.id) + '">Padam</button>' +
        "  </div></div>";
    }).join("") : '<div class="g-card"><p class="g-muted">Belum ada rekod RPH disimpan untuk penapis ini.</p></div>';

    host.innerHTML =
      '<div class="g-stack">' +
      '  <div class="g-row-between"><div class="g-flex-gap-8"><label class="g-label-inline" for="rphFilterWeek">Tapis Minggu:</label>' +
      '  <input id="rphFilterWeek" type="number" min="1" max="53" placeholder="Semua" class="g-input g-input-sm g-w-110" value="' + R.esc(rphState.filterWeek) + '"></div>' +
      '  <button type="button" id="rphPrintArchiveBtn" class="g-btn g-btn-sm g-btn-outline">Cetak Senarai Seminggu</button></div>' +
      rows + "</div>";

    var fw = document.getElementById("rphFilterWeek");
    if (fw) fw.addEventListener("change", function (e) { rphState.filterWeek = e.target.value; renderCurrentRphView(portalState); });
    var pa = document.getElementById("rphPrintArchiveBtn");
    if (pa) pa.addEventListener("click", function () { window.print(); });
    host.querySelectorAll(".js-rph-open").forEach(function (b) {
      b.addEventListener("click", function () {
        var found = rphState.savedRecords.find(function (x) { return x.id === b.getAttribute("data-id"); });
        if (found) { rphState.currentRecord = JSON.parse(JSON.stringify(found)); rphState.subView = "builder"; renderCurrentRphView(portalState); }
      });
    });
    host.querySelectorAll(".js-rph-dup").forEach(function (b) {
      b.addEventListener("click", async function () {
        if (b.disabled) return;
        var id = b.getAttribute("data-id") || "";
        b.disabled = true;
        try {
          if (id.indexOf("local-") === 0) {
            var src = (rphState.savedRecords || []).find(function (x) { return x.id === id; });
            if (!src) {
              window.ETGuru.toast("Rekod RPH lokal tidak ditemui.");
              return;
            }
            var dup = JSON.parse(JSON.stringify(src));
            dup.id = "local-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
            dup.weekNo = Math.max(1, Math.min(53, Number(src.weekNo || 1) + 1));
            dup.lessonDate = addDaysIso(src.lessonDate, 7);
            dup.reflectionData = {};
            dup.status = "draft";
            saveLocalRph(dup);
            window.ETGuru.toast("RPH lokal digandakan ke minggu berikutnya.");
            await refreshArchive(portalState);
            return;
          }
          var res = await Api.duplicateRph({ p_rph_id: id });
          if (res && res.ok) {
            window.ETGuru.toast("RPH digandakan ke minggu berikutnya.");
            await refreshArchive(portalState);
          } else {
            window.ETGuru.toast((res && res.error) || "Gagal menggandakan RPH.");
          }
        } catch (err) {
          window.ETGuru.toast((err && err.message) || "Gagal menggandakan RPH.");
        } finally {
          b.disabled = false;
        }
      });
    });
    host.querySelectorAll(".js-rph-del").forEach(function (b) {
      b.addEventListener("click", async function () {
        var id = b.getAttribute("data-id");
        if (!window.confirm("Padam rekod RPH ini secara kekal?")) return;
        removeLocalRph(id);
        if (id && id.indexOf("local-") !== 0) {
          var delRes = await Api.deleteRph({ p_rph_id: id });
          if (delRes && delRes.ok === false) {
            return window.ETGuru.toast(delRes.error || "Gagal memadam rekod RPH.");
          }
        }
        await refreshArchive(portalState);
        window.ETGuru.toast("Rekod RPH dipadam.");
      });
    });
  }

  function renderCurrentRphView(portalState) {
    var host = document.getElementById("guruTabRph");
    if (!host) return;
    host.innerHTML =
      '<div class="rph-subnav no-print">' +
      '  <div class="rph-seg">' +
      '    <button type="button" id="rphSubBuilder" class="rph-seg-btn ' + (rphState.subView === "builder" ? "is-active" : "") + '">Bina RPH Baharu</button>' +
      '    <button type="button" id="rphSubArchive" class="rph-seg-btn ' + (rphState.subView === "archive" ? "is-active" : "") + '">Rekod Mingguan (' + rphState.savedRecords.length + ")</button>" +
      "  </div>" +
      '  <span class="g-pill g-pill-blue">Patuh Surat Siaran KPM Bil. 2/2025</span>' +
      "</div>" +
      '<div id="rphBodyHost"></div>';

    document.getElementById("rphSubBuilder").addEventListener("click", function () { rphState.subView = "builder"; renderCurrentRphView(portalState); });
    document.getElementById("rphSubArchive").addEventListener("click", function () {
      rphState.subView = "archive";
      renderCurrentRphView(portalState);
      refreshArchive(portalState).catch(function () {});
    });

    var body = document.getElementById("rphBodyHost");
    if (rphState.subView === "archive") { renderArchive(body, portalState); return; }

    body.innerHTML = '<div class="rph-layout"><div id="rphPickerHost"></div><div id="rphPreviewHost"></div></div>';
    Picker.renderPicker(document.getElementById("rphPickerHost"), rphState, {
      onRender: function () { renderCurrentRphView(portalState); },
      onSyllabusChange: async function () { await ensureSyllabusLoaded(); renderCurrentRphView(portalState); },
      onTemplateToggle: function () {
        if (rphState.currentRecord) rphState.currentRecord.templateMode = rphState.form.templateMode;
        renderCurrentRphView(portalState);
      },
      onGenerate: function (topic) { handleGenerate(topic, portalState); }
    });
    Preview.renderPreview(document.getElementById("rphPreviewHost"), rphState, portalState.profile, {
      onSave: function (rec) { return handleSave(rec, portalState); },
      onToggleEdit: function () { renderCurrentRphView(portalState); },
      onAssign: function () {
        var btn = document.querySelector('[data-guru-tab="tasks"]');
        if (btn) btn.click();
        window.ETGuru.toast("Pilih tugasan bab sepadan di tab Tugasan Kelas.");
      }
    });
  }

  async function renderRphTab(portalState) {
    await ensureManifestLoaded();
    syncActiveClassDefaults(portalState);
    await ensureSyllabusLoaded();
    renderCurrentRphView(portalState);
    refreshArchive(portalState).catch(function () {});
  }

  window.ETGuruRph = { renderRphTab: renderRphTab };
})();
