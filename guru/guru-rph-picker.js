(function () {
  "use strict";

  var R = window.ETGuruRubric;
  var PAK21_OPTS = ["Think-Pair-Share", "Gallery Walk", "Round Table", "Hot Seat", "Peta i-Think", "Pembentangan Kumpulan"];

  function formLabel(code) {
    var c = String(code || "").toUpperCase();
    if (c.indexOf("THN") === 0) return "Tahun " + c.replace(/\D/g, "");
    return "Tingkatan " + (c.replace(/\D/g, "") || "5");
  }

  function calcDurationMinutes(startStr, endStr) {
    var parse = function (s) {
      var m = String(s || "").match(/^(\d{1,2}):(\d{2})$/);
      if (!m) return null;
      return (Number(m[1]) * 60) + Number(m[2]);
    };
    var a = parse(startStr);
    var b = parse(endStr);
    if (a === null || b === null) return 60;
    var diff = b - a;
    if (diff <= 0) diff += 24 * 60;
    return Math.max(15, Math.min(300, diff));
  }

  function spKey(topicIdx, skCode, spCode) {
    var tidx = (topicIdx === undefined || topicIdx === null || topicIdx === "") ? "0" : String(topicIdx);
    return tidx + "::" + String(skCode || "") + "::" + String(spCode || "");
  }

  function filterSkSp(sk, q) {
    var query = String(q || "").toLowerCase().trim();
    return (sk.sp || []).filter(function (sp) {
      return !query || (sk.code + " " + sk.title + " " + sp.code + " " + sp.text).toLowerCase().indexOf(query) !== -1;
    });
  }

  function buildSkListHtml(bookData, topics, activeTopic, rphState) {
    var q = String(rphState.searchSk || "").toLowerCase().trim();
    var slug = rphState.form && rphState.form.bookSlug;
    var bookAttempted = !!(rphState.manifest && (!slug || Object.prototype.hasOwnProperty.call(rphState.bookCache || {}, slug)));
    if ((bookData && !topics.length) || (!activeTopic && bookAttempted)) {
      return '<p class="g-muted">Tiada senarai SK/SP ditemui; isi catatan tajuk pada Tetapan Lanjutan.</p>';
    }
    if (!activeTopic) {
      return '<p class="g-muted">Memuatkan Standard Kandungan &amp; Pembelajaran...</p>';
    }
    var topicIdx = rphState.form && rphState.form.topicIdx;
    return (activeTopic.sk || []).map(function (sk) {
      var spList = filterSkSp(sk, q);
      if (!spList.length && q) return "";
      var anyTicked = spList.some(function (sp) { return !!rphState.selectedSpMap[spKey(topicIdx, sk.code, sp.code)]; });
      var allTicked = spList.length > 0 && spList.every(function (sp) { return !!rphState.selectedSpMap[spKey(topicIdx, sk.code, sp.code)]; });
      var spRows = spList.map(function (sp) {
        var chk = rphState.selectedSpMap[spKey(topicIdx, sk.code, sp.code)] ? " checked" : "";
        return '<label class="rph-sp-item" dir="auto"><input type="checkbox" class="js-rph-sp" data-sk-code="' + R.esc(sk.code) +
          '" data-sk-title="' + R.esc(sk.title) + '" data-sp-code="' + R.esc(sp.code) + '" data-sp-text="' + R.esc(sp.text) +
          '"' + chk + '><span><span class="rph-sp-code">' + R.esc(sp.code) + "</span> " + R.esc(sp.text) + "</span></label>";
      }).join("");
      return '<div class="rph-sk-group' + (anyTicked ? " is-picked" : "") + '"><label class="rph-sk-head" dir="auto"><input type="checkbox" class="js-rph-sk" data-sk-code="' +
        R.esc(sk.code) + '"' + (allTicked ? " checked" : "") + '><span>' + R.esc(sk.code + " " + sk.title) + "</span></label>" +
        '<div class="rph-sp-list">' + spRows + "</div></div>";
    }).filter(Boolean).join("") || '<p class="g-muted">Tiada SP sepadan dengan carian anda.</p>';
  }

  function renderPicker(host, rphState, callbacks) {
    var books = (rphState.manifest && rphState.manifest.books) || [];
    var curr = rphState.form.curriculum || "KSSM";
    var currBooks = books.filter(function (b) { return b.curriculum === curr; });

    var formSet = [];
    currBooks.forEach(function (b) { if (formSet.indexOf(b.form) === -1) formSet.push(b.form); });
    if (!formSet.length) formSet = curr === "KSSR" ? ["Thn1"] : ["T5"];
    if (formSet.indexOf(rphState.form.formCode) === -1) rphState.form.formCode = formSet[0];

    var subjBooks = currBooks.filter(function (b) { return b.form === rphState.form.formCode; });
    if (!subjBooks.some(function (b) { return b.slug === rphState.form.bookSlug; })) {
      rphState.form.bookSlug = subjBooks[0] ? subjBooks[0].slug : "";
    }
    var activeBookMeta = subjBooks.find(function (b) { return b.slug === rphState.form.bookSlug; }) || null;
    if (activeBookMeta) rphState.form.subject = activeBookMeta.subject;

    var bookData = rphState.bookCache[rphState.form.bookSlug] || null;
    var topics = (bookData && Array.isArray(bookData.topics)) ? bookData.topics : [];
    if (topics.length && !topics.some(function (t, idx) { return String(idx) === String(rphState.form.topicIdx); })) {
      rphState.form.topicIdx = "0";
    }
    var activeTopic = topics[Number(rphState.form.topicIdx)] || null;
    rphState.form.durationMinutes = calcDurationMinutes(rphState.form.startTime, rphState.form.endTime);

    var skHtml = buildSkListHtml(bookData, topics, activeTopic, rphState);

    var spCount = Object.keys(rphState.selectedSpMap).length;
    var etLink = activeTopic && activeTopic.etutorLinks ? activeTopic.etutorLinks : null;
    var etBanner = etLink
      ? '<div class="rph-etutor-banner"><strong>Padanan Bahan eTutor.my:</strong> ' +
        R.esc([etLink.notaTitle, etLink.kssmTitle].filter(Boolean).join(" • ")) + "</div>"
      : "";

    var currTabs = [
      { id: "KSSR", lbl: "KSSR • Rendah" },
      { id: "KSSM", lbl: "KSSM • Menengah" },
      { id: "KP2027", lbl: "KP2027 • Baharu" }
    ].map(function (c) {
      return '<button type="button" class="rph-seg-btn js-rph-curr' + (c.id === curr ? " is-active" : "") +
        '" data-curr="' + c.id + '">' + c.lbl + "</button>";
    }).join("");

    var pakChips = PAK21_OPTS.map(function (p) {
      var on = (rphState.form.pak21Strategies || []).indexOf(p) !== -1;
      return '<button type="button" class="rph-chip-btn js-rph-pak' + (on ? " is-on" : "") +
        '" data-pak="' + R.esc(p) + '">' + R.esc(p) + "</button>";
    }).join("");

    host.innerHTML =
      '<div class="rph-builder-col">' +
      '  <div class="rph-step-card">' +
      '    <div class="rph-step-head"><div class="rph-step-title"><span class="rph-step-num">1</span>Kurikulum &amp; Subtopik</div><span class="g-pill g-pill-blue">' + spCount + " SP dipilih</span></div>" +
      '    <div class="rph-seg rph-curr-seg">' + currTabs + "</div>" +
      '    <div class="g-grid-2">' +
      '      <div><label class="g-label" for="rphFormSel">Tahun / Tingkatan</label><select id="rphFormSel" class="g-input g-input-sm">' +
      formSet.map(function (f) { return '<option value="' + R.esc(f) + '"' + (f === rphState.form.formCode ? " selected" : "") + ">" + R.esc(formLabel(f)) + "</option>"; }).join("") + "</select></div>" +
      '      <div><label class="g-label" for="rphSubjSel">Subjek</label><select id="rphSubjSel" class="g-input g-input-sm">' +
      subjBooks.map(function (b) { return '<option value="' + R.esc(b.slug) + '"' + (b.slug === rphState.form.bookSlug ? " selected" : "") + ">" + R.esc(b.subject) + "</option>"; }).join("") + "</select></div>" +
      "    </div>" +
      '    <div class="g-grid-2">' +
      '      <div><label class="g-label" for="rphTopicSel">Bab / Tajuk DSKP</label><select id="rphTopicSel" class="g-input g-input-sm">' +
      (topics.length ? topics.map(function (t, i) { return '<option value="' + i + '"' + (String(i) === String(rphState.form.topicIdx) ? " selected" : "") + ">" + R.esc(t.code + " " + t.title) + "</option>"; }).join("") : '<option value="0">Tajuk Umum</option>') + "</select></div>" +
      '      <div><label class="g-label" for="rphSearchInput">Cari SK / SP</label><input id="rphSearchInput" class="g-input g-input-sm" placeholder="cth: 2.4 atau FSTB" value="' + R.esc(rphState.searchSk || "") + '"></div>' +
      "    </div>" +
      '    <div class="g-row-between"><span class="g-muted g-fs-xs">Tick Standard Pembelajaran di bawah</span>' +
      '      <div class="g-flex-wrap"><button type="button" id="rphPickAllBtn" class="g-btn g-btn-sm g-btn-ghost">Pilih Semua</button><button type="button" id="rphClearAllBtn" class="g-btn g-btn-sm g-btn-ghost">Kosongkan</button></div>' +
      "    </div>" +
      '    <div class="rph-sk-box" id="rphSkBox">' + skHtml + "</div>" + etBanner +
      "  </div>" +
      '  <div class="rph-step-card">' +
      '    <div class="rph-step-head"><div class="rph-step-title"><span class="rph-step-num">2</span>Jadual Kelas &amp; Masa</div></div>' +
      '    <div class="g-grid-3">' +
      '      <div><label class="g-label" for="rphWeekInput">Minggu</label><input id="rphWeekInput" type="number" min="1" max="53" class="g-input g-input-sm" value="' + Number(rphState.form.weekNo || 1) + '"></div>' +
      '      <div><label class="g-label" for="rphDateInput">Tarikh</label><input id="rphDateInput" type="date" class="g-input g-input-sm" value="' + R.esc(rphState.form.lessonDate) + '"></div>' +
      '      <div><label class="g-label" for="rphClassInput">Kelas</label><input id="rphClassInput" class="g-input g-input-sm" placeholder="cth: 4 Zamrud" value="' + R.esc(rphState.form.className) + '"></div>' +
      "    </div>" +
      '    <div class="rph-time-row">' +
      '      <div><label class="g-label" for="rphStartInput">Masa Mula</label><input id="rphStartInput" type="time" class="g-input g-input-sm" value="' + R.esc(rphState.form.startTime) + '"></div>' +
      '      <div><label class="g-label" for="rphEndInput">Masa Tamat</label><input id="rphEndInput" type="time" class="g-input g-input-sm" value="' + R.esc(rphState.form.endTime) + '"></div>' +
      '      <div id="rphDurBadge" class="rph-dur-badge">' + rphState.form.durationMinutes + " minit</div>" +
      "    </div>" +
      "  </div>" +
      '  <div class="rph-step-card">' +
      '    <div class="rph-step-head"><div class="rph-step-title"><span class="rph-step-num">3</span>Format &amp; Jana RPH</div></div>' +
      '    <div><label class="g-label" for="rphTplSel">Mod Templat Rasmi</label><select id="rphTplSel" class="g-input g-input-sm">' +
      '      <option value="kpm_erph"' + (rphState.form.templateMode === "kpm_erph" ? " selected" : "") + ">Ringkas e-RPH KPM 2025 (DELIMa)</option>" +
      '      <option value="praktikum_lengkap"' + (rphState.form.templateMode === "praktikum_lengkap" ? " selected" : "") + ">Lengkap / Pencerapan / Praktikum</option>" +
      "    </select></div>" +
      '    <details class="rph-advanced"' + (rphState.advancedOpen ? " open" : "") + '><summary>Tetapan Tambahan (Fokus, DLP/BI, PAK-21, Catatan)</summary>' +
      '      <div class="rph-advanced-body">' +
      '        <div><label class="g-label" for="rphFocusSel">Fokus Sesi</label><select id="rphFocusSel" class="g-input g-input-sm">' +
      '          <option value="normal"' + (rphState.form.lessonFocus === "normal" ? " selected" : "") + ">PdP Biasa</option>" +
      '          <option value="revision"' + (rphState.form.lessonFocus === "revision" ? " selected" : "") + ">Ulangkaji / Latih Tubi</option>" +
      '          <option value="remedial"' + (rphState.form.lessonFocus === "remedial" ? " selected" : "") + ">Pemulihan / Bimbingan</option>" +
      '          <option value="relief"' + (rphState.form.lessonFocus === "relief" ? " selected" : "") + ">Kelas Ganti (Relief)</option>" +
      "        </select></div>" +
      '        <label class="g-check-chip"><input type="checkbox" id="rphDlpChk"' + (rphState.form.languageMode === "en" ? " checked" : "") + '><span>Jana dalam Bahasa Inggeris (BI / DLP)</span></label>' +
      '        <div><span class="g-label">Strategi PAK-21</span><div class="rph-chip-row">' + pakChips + "</div></div>" +
      '        <div><label class="g-label" for="rphNotesInput">Catatan Tambahan Guru</label><input id="rphNotesInput" class="g-input g-input-sm" placeholder="cth: Murid lemah sifir, guna buku teks ms 42" value="' + R.esc(rphState.form.teacherNotes) + '"></div>' +
      "      </div></details>" +
      '    <button type="button" id="rphGenerateBtn" class="g-btn g-btn-primary g-btn-full"' + (rphState.generating ? " disabled" : "") + ">" +
      (rphState.generating ? "Menjana RPH dengan AI..." : "Jana RPH AI Sekarang") + "</button>" +
      "  </div>" +
      "</div>";

    bindPickerEvents(host, rphState, bookData, topics, activeTopic, callbacks);
  }

  function bindSkCheckboxes(skBox, rphState, activeTopic, cb) {
    if (!skBox) return;
    skBox.querySelectorAll(".js-rph-sk").forEach(function (chk) {
      chk.addEventListener("change", function () {
        var skObj = activeTopic && (activeTopic.sk || []).find(function (s) { return s.code === chk.getAttribute("data-sk-code"); });
        if (!skObj) return;
        var topicIdx = rphState.form && rphState.form.topicIdx;
        filterSkSp(skObj, rphState.searchSk).forEach(function (sp) {
          var key = spKey(topicIdx, skObj.code, sp.code);
          if (chk.checked) rphState.selectedSpMap[key] = { code: sp.code, text: sp.text, skCode: skObj.code, skTitle: skObj.title };
          else delete rphState.selectedSpMap[key];
        });
        cb.onRender();
      });
    });
    skBox.querySelectorAll(".js-rph-sp").forEach(function (chk) {
      chk.addEventListener("change", function () {
        var topicIdx = rphState.form && rphState.form.topicIdx;
        var skCode = chk.getAttribute("data-sk-code") || "";
        var spCode = chk.getAttribute("data-sp-code") || "";
        var key = spKey(topicIdx, skCode, spCode);
        if (chk.checked) rphState.selectedSpMap[key] = { code: spCode, text: chk.getAttribute("data-sp-text") || "", skCode: skCode, skTitle: chk.getAttribute("data-sk-title") || "" };
        else delete rphState.selectedSpMap[key];
        cb.onRender();
      });
    });
  }

  function bindPickerEvents(host, rphState, bookData, topics, activeTopic, cb) {
    var on = function (id, ev, fn) { var el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
    host.querySelectorAll(".js-rph-curr").forEach(function (b) {
      b.addEventListener("click", function () { rphState.form.curriculum = b.getAttribute("data-curr"); rphState.form.topicIdx = "0"; rphState.selectedSpMap = {}; cb.onSyllabusChange(); });
    });
    on("rphFormSel", "change", function (e) { rphState.form.formCode = e.target.value; rphState.form.topicIdx = "0"; rphState.selectedSpMap = {}; cb.onSyllabusChange(); });
    on("rphSubjSel", "change", function (e) { rphState.form.bookSlug = e.target.value; rphState.form.topicIdx = "0"; rphState.selectedSpMap = {}; cb.onSyllabusChange(); });
    on("rphTopicSel", "change", function (e) { rphState.form.topicIdx = e.target.value; rphState.selectedSpMap = {}; cb.onRender(); });
    on("rphSearchInput", "input", function (e) {
      rphState.searchSk = e.target.value;
      var skBox = document.getElementById("rphSkBox");
      if (skBox) {
        skBox.innerHTML = buildSkListHtml(bookData, topics, activeTopic, rphState);
        bindSkCheckboxes(skBox, rphState, activeTopic, cb);
      }
    });
    on("rphWeekInput", "change", function (e) { rphState.form.weekNo = Math.max(1, Math.min(53, Number(e.target.value) || 1)); });
    on("rphDateInput", "change", function (e) { rphState.form.lessonDate = e.target.value; });
    on("rphClassInput", "input", function (e) { rphState.form.className = e.target.value; });
    var updateDur = function () {
      rphState.form.durationMinutes = calcDurationMinutes(rphState.form.startTime, rphState.form.endTime);
      var badge = document.getElementById("rphDurBadge");
      if (badge) badge.textContent = rphState.form.durationMinutes + " minit";
    };
    on("rphStartInput", "change", function (e) { rphState.form.startTime = e.target.value; updateDur(); });
    on("rphEndInput", "change", function (e) { rphState.form.endTime = e.target.value; updateDur(); });
    on("rphTplSel", "change", function (e) { rphState.form.templateMode = e.target.value; cb.onTemplateToggle(); });
    on("rphFocusSel", "change", function (e) { rphState.form.lessonFocus = e.target.value; });
    on("rphDlpChk", "change", function (e) { rphState.form.languageMode = e.target.checked ? "en" : "ms"; });
    on("rphNotesInput", "input", function (e) { rphState.form.teacherNotes = e.target.value; });
    on("rphGenerateBtn", "click", function () { cb.onGenerate(activeTopic); });
    on("rphPickAllBtn", "click", function () {
      if (!activeTopic) return;
      var topicIdx = rphState.form && rphState.form.topicIdx;
      (activeTopic.sk || []).forEach(function (sk) {
        (sk.sp || []).forEach(function (sp) { rphState.selectedSpMap[spKey(topicIdx, sk.code, sp.code)] = { code: sp.code, text: sp.text, skCode: sk.code, skTitle: sk.title }; });
      });
      cb.onRender();
    });
    on("rphClearAllBtn", "click", function () { rphState.selectedSpMap = {}; cb.onRender(); });
    var advEl = host.querySelector(".rph-advanced");
    if (advEl) {
      advEl.addEventListener("toggle", function () { rphState.advancedOpen = advEl.open; });
    }
    host.querySelectorAll(".js-rph-pak").forEach(function (b) {
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-pak"), arr = rphState.form.pak21Strategies || [], idx = arr.indexOf(val);
        if (idx === -1) arr.push(val); else arr.splice(idx, 1);
        rphState.form.pak21Strategies = arr;
        if (idx === -1) b.classList.add("is-on"); else b.classList.remove("is-on");
      });
    });
    bindSkCheckboxes(document.getElementById("rphSkBox"), rphState, activeTopic, cb);
  }

  window.ETGuruRphPicker = { renderPicker: renderPicker, formLabel: formLabel, calcDurationMinutes: calcDurationMinutes };
})();
