(function () {
  "use strict";

  var R = window.ETGuruRubric;
  var Docx = window.ETGuruRphDocx;

  function resolveReflField(ref, content, refKey, draftKey) {
    if (ref[refKey] !== undefined) return ref[refKey];
    return (content.templat_refleksi && content.templat_refleksi[draftKey]) || "";
  }

  function buildReflDocHtml(isPrak, content, ref) {
    if (isPrak) {
      return "<strong>Pemerhatian:</strong> " + R.esc(ref.pemerhatian || "-") +
        "<br><strong>Penilaian:</strong> " + R.esc(ref.penilaian || "-") +
        "<br><strong>Tindakan Jangka Pendek:</strong> " + R.esc(ref.tindakanPendek || "-") +
        "<br><strong>Tindakan Jangka Panjang:</strong> " + R.esc(ref.tindakanPanjang || "-");
    }
    var reflVal = resolveReflField(ref, content, "refleksi", "draf_refleksi");
    var intvVal = resolveReflField(ref, content, "intervensi", "draf_intervensi");
    return R.esc(reflVal || "-") + "<br><strong>Intervensi:</strong> " + R.esc(intvVal || "-");
  }

  function renderPreview(host, rphState, profile, callbacks) {
    var rec = rphState.currentRecord;
    if (!rec) {
      host.innerHTML =
        '<div class="rph-paper-stage">' +
        '  <div class="rph-empty-stage">' +
        '    <span class="g-eyebrow">Kanvas Dokumen RPH Rasmi</span>' +
        '    <h2>Pratonton Dokumen RPH Anda</h2>' +
        '    <p class="g-muted g-maxw-460">Pilih kurikulum (KSSR, KSSM atau KP2027), tick Standard Pembelajaran di panel kiri, semak waktu kelas, dan tekan <strong>Jana RPH AI Sekarang</strong> untuk menghasilkan dokumen rasmi sedia cetak &amp; muat turun Word (.docx).</p>' +
        "  </div>" +
        "</div>";
      return;
    }

    var c = rec.rphContent || {};
    var ref = rec.reflectionData || {};
    var obj = c.objektif_pembelajaran || {};
    var isPrak = rec.templateMode === "praktikum_lengkap";
    var isEn = rec.languageMode === "en";
    var editing = !!rphState.editMode;
    var prof = profile || {};
    var skTxt = (rec.selectedSk || []).map(function (s) { return s.code + " " + s.title; }).join("\n") || "-";
    var spTxt = (rec.selectedSp || []).map(function (s) { return s.code + " " + s.text; }).join("\n") || "-";
    var timeTxt = (rec.startTime && rec.endTime) ? (rec.startTime + " – " + rec.endTime + " (" + rec.durationMinutes + " min)") : (rec.durationMinutes + " minit");

    var objHtml = editing
      ? (isPrak
        ? '<div class="g-stack">' +
          '  <label class="g-label">Kognitif</label><textarea class="rph-inline-edit js-rph-obj-k" rows="2">' + R.esc(obj.kognitif || "") + "</textarea>" +
          '  <label class="g-label">Psikomotor</label><textarea class="rph-inline-edit js-rph-obj-p" rows="2">' + R.esc(obj.psikomotor || "") + "</textarea>" +
          '  <label class="g-label">Afektif</label><textarea class="rph-inline-edit js-rph-obj-a" rows="2">' + R.esc(obj.afektif || "") + "</textarea></div>"
        : '<textarea class="rph-inline-edit js-rph-obj-umum" rows="3">' + R.esc((obj.umum || []).join("\n")) + "</textarea>")
      : (isPrak
        ? "<div><strong>Kognitif:</strong> " + R.esc(obj.kognitif || "-") + "<br><strong>Psikomotor:</strong> " + R.esc(obj.psikomotor || "-") + "<br><strong>Afektif:</strong> " + R.esc(obj.afektif || "-") + "</div>"
        : '<ul class="g-ul-clean">' + (obj.umum || []).map(function (x) { return "<li>" + R.esc(x) + "</li>"; }).join("") + "</ul>");

    var actRows = (c.aktiviti_pdp || []).map(function (st, idx) {
      var gCell = editing
        ? '<strong>' + R.esc(st.tajuk_langkah) + '</strong><textarea class="rph-inline-edit js-rph-act-g" data-idx="' + idx + '" rows="2">' + R.esc(st.aktiviti_guru) + "</textarea>"
        : "<strong>" + R.esc(st.tajuk_langkah) + "</strong><br>" + R.esc(st.aktiviti_guru);
      var mCell = editing
        ? '<textarea class="rph-inline-edit js-rph-act-m" data-idx="' + idx + '" rows="2">' + R.esc(st.aktiviti_murid) + "</textarea>"
        : R.esc(st.aktiviti_murid);
      return "<tr><td><strong>" + R.esc(st.peringkat) + "</strong><br><span class=\"g-muted\">" + Number(st.minit || 0) + " min</span></td><td>" + gCell + "</td><td>" + mCell + "</td><td>" + R.esc(st.bbm || "-") + "<br><span class=\"g-muted\">[" + R.esc(st.organisasi_kelas || "-") + "]</span></td></tr>";
    }).join("");

    var reflDraft = resolveReflField(ref, c, "refleksi", "draf_refleksi");
    var intvDraft = resolveReflField(ref, c, "intervensi", "draf_intervensi");
    var reflDocHtml = buildReflDocHtml(isPrak, c, ref);

    var reflEditorHtml = isPrak
      ? '<div class="g-grid-2">' +
        '  <div><label class="g-label">Pemerhatian</label><textarea class="rph-inline-edit js-rph-ref-p1" rows="2">' + R.esc(ref.pemerhatian || "") + "</textarea></div>" +
        '  <div><label class="g-label">Penilaian</label><textarea class="rph-inline-edit js-rph-ref-p2" rows="2">' + R.esc(ref.penilaian || "") + "</textarea></div>" +
        '  <div><label class="g-label">Tindakan Jangka Pendek</label><textarea class="rph-inline-edit js-rph-ref-t1" rows="2">' + R.esc(ref.tindakanPendek || "") + "</textarea></div>" +
        '  <div><label class="g-label">Tindakan Jangka Panjang</label><textarea class="rph-inline-edit js-rph-ref-t2" rows="2">' + R.esc(ref.tindakanPanjang || "") + "</textarea></div></div>"
      : '<div class="g-stack">' +
        '  <div class="g-grid-3"><div><label class="g-label" for="rphMasteryGot">Murid Capai</label><input id="rphMasteryGot" type="number" min="0" max="99" class="g-input g-input-sm" placeholder="28" value="' + R.esc(ref.capai || "") + '"></div>' +
        '  <div><label class="g-label" for="rphMasteryTot">Jumlah Murid</label><input id="rphMasteryTot" type="number" min="1" max="99" class="g-input g-input-sm" placeholder="32" value="' + R.esc(ref.jumlah || "") + '"></div><div></div></div>' +
        '  <div><label class="g-label">Refleksi Guru</label><textarea class="rph-inline-edit js-rph-ref-main" rows="2">' + R.esc(reflDraft) + "</textarea></div>" +
        '  <div><label class="g-label">Intervensi / Tindakan Susulan</label><textarea class="rph-inline-edit js-rph-ref-intv" rows="2">' + R.esc(intvDraft) + "</textarea></div></div>";

    var etBtn = (rec.etutorLinks && (rec.etutorLinks.notaId || rec.etutorLinks.kssmUrl))
      ? '<button type="button" id="rphAssignBtn" class="g-btn g-btn-sm g-btn-outline">Jadikan Tugasan</button>' : "";

    host.innerHTML =
      '<div class="rph-paper-stage">' +
      '  <div class="rph-toolbar no-print">' +
      '    <button type="button" id="rphSaveBtn" class="g-btn g-btn-sm g-btn-primary"' + (rphState.saving ? " disabled" : "") + ">" + (rphState.saving ? "Menyimpan..." : "Simpan Rekod") + "</button>" +
      '    <button type="button" id="rphDocxBtn" class="g-btn g-btn-sm g-btn-emerald">Muat Turun .DOCX</button>' +
      '    <button type="button" id="rphPrintBtn" class="g-btn g-btn-sm g-btn-outline">Cetak / PDF</button>' +
      '    <button type="button" id="rphCopyDelimaBtn" class="g-btn g-btn-sm g-btn-outline">Salin DELIMa</button>' +
      '    <button type="button" id="rphEditToggleBtn" class="g-btn g-btn-sm ' + (editing ? "g-btn-primary" : "g-btn-outline") + '">' + (editing ? "Selesai Sunting" : "Sunting Teks") + "</button>" +
      etBtn +
      '    <span class="g-muted g-ml-auto g-fs-xs">' + R.esc(rphState.lastProvider || "Sedia") + "</span>" +
      "  </div>" +
      '  <div class="rph-doc">' +
      '    <div class="rph-doc-head"><h3>' + (isPrak ? "Rancangan Pengajaran Harian (Format Lengkap / Praktikum)" : "Rancangan Pengajaran Harian (e-RPH KPM 2025)") + "</h3>" +
      '      <p class="g-muted">' + R.esc((prof.schoolName || "eTutor.my") + " • " + (prof.displayName || "Guru")) + "</p></div>" +
      '    <table class="rph-doc-table"><tbody>' +
      "      <tr><th>Minggu / Tarikh</th><td>Minggu " + Number(rec.weekNo || 1) + " &bull; " + R.esc(rec.lessonDate || "-") + "</td></tr>" +
      "      <tr><th>Mata Pelajaran / Tahap</th><td>" + R.esc(rec.subject + " (" + rec.curriculum + " • " + window.ETGuruRphPicker.formLabel(rec.formCode) + ")") + "</td></tr>" +
      "      <tr><th>Kelas / Masa</th><td>" + R.esc((rec.className || "-") + " • " + timeTxt) + "</td></tr>" +
      "      <tr><th>Tema / Tajuk</th><td>" + R.esc(c.tema_bidang || rec.topicTitle || "-") + "</td></tr>" +
      "      <tr><th>Standard Kandungan</th><td dir=\"auto\" class=\"g-preline\">" + R.esc(skTxt) + "</td></tr>" +
      "      <tr><th>Standard Pembelajaran</th><td dir=\"auto\" class=\"g-preline\">" + R.esc(spTxt) + "</td></tr>" +
      "      <tr><th>" + (isEn ? "Learning Objectives" : "Objektif Pembelajaran") + "</th><td>" + objHtml + "</td></tr>" +
      "      <tr><th>" + (isEn ? "Success Criteria" : "Kriteria Kejayaan") + "</th><td>" + R.esc((c.kriteria_kejayaan || []).join(" | ") || "-") + "</td></tr>" +
      "      <tr><th>KBAT / EMK / BBM</th><td><strong>KBAT:</strong> " + R.esc(c.kemahiran_berfikir_kbat || "-") + "<br><strong>EMK:</strong> " + R.esc((c.emk || []).join(", ") || "-") + "<br><strong>BBM:</strong> " + R.esc((c.bbm || []).join(", ") || "-") + "</td></tr>" +
      "    </tbody></table>" +
      '    <table class="rph-doc-table rph-act-table"><thead><tr><th>Peringkat &amp; Masa</th><th>Aktiviti Guru</th><th>Aktiviti Murid</th><th>BBM &amp; Organisasi</th></tr></thead><tbody>' + actRows + "</tbody></table>" +
      '    <table class="rph-doc-table"><tbody>' +
      "      <tr><th>Pentaksiran PBD</th><td>" + R.esc(c.pentaksiran_pbd ? (c.pentaksiran_pbd.kaedah + " (" + c.pentaksiran_pbd.sasaran_tp + ")") : "-") + "</td></tr>" +
      "      <tr><th>Refleksi &amp; Intervensi</th><td id=\"rphDocReflCell\">" + reflDocHtml + "</td></tr>" +
      "    </tbody></table>" +
      '    <div class="rph-sign-box"><div><strong>Disediakan oleh:</strong><br><br>___________________________<br>' + R.esc(prof.displayName || "Guru Mata Pelajaran") + '</div><div><strong>Disemak oleh:</strong><br><br>___________________________<br>Pentadbir / Penyelia</div></div>' +
      "  </div>" +
      '  <div class="rph-refl-card no-print g-stack"><span class="g-eyebrow">Refleksi Selepas Kelas</span>' + reflEditorHtml + "</div>" +
      "</div>";

    bindPreviewEvents(host, rphState, rec, prof, callbacks);
  }

  function bindPreviewEvents(host, rphState, rec, prof, cb) {
    var c = rec.rphContent || {}, obj = c.objektif_pembelajaran || (c.objektif_pembelajaran = {}), ref = rec.reflectionData || (rec.reflectionData = {});
    var bind = function (sel, fn) { var el = host.querySelector(sel); if (el) el.addEventListener("input", fn); };
    bind(".js-rph-obj-umum", function (e) { obj.umum = e.target.value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean); });
    bind(".js-rph-obj-k", function (e) { obj.kognitif = e.target.value; });
    bind(".js-rph-obj-p", function (e) { obj.psikomotor = e.target.value; });
    bind(".js-rph-obj-a", function (e) { obj.afektif = e.target.value; });
    var isPrak = rec.templateMode === "praktikum_lengkap";
    var syncDocRefl = function () {
      var cell = document.getElementById("rphDocReflCell");
      if (!cell) return;
      cell.innerHTML = buildReflDocHtml(isPrak, c, ref);
    };
    bind(".js-rph-ref-main", function (e) { ref.refleksi = e.target.value; syncDocRefl(); });
    bind(".js-rph-ref-intv", function (e) { ref.intervensi = e.target.value; syncDocRefl(); });
    bind(".js-rph-ref-p1", function (e) { ref.pemerhatian = e.target.value; syncDocRefl(); });
    bind(".js-rph-ref-p2", function (e) { ref.penilaian = e.target.value; syncDocRefl(); });
    bind(".js-rph-ref-t1", function (e) { ref.tindakanPendek = e.target.value; syncDocRefl(); });
    bind(".js-rph-ref-t2", function (e) { ref.tindakanPanjang = e.target.value; syncDocRefl(); });

    var autoMastery = function () {
      var got = (document.getElementById("rphMasteryGot") || {}).value || "";
      var tot = (document.getElementById("rphMasteryTot") || {}).value || "";
      ref.capai = got; ref.jumlah = tot;
      if (got && tot) {
        ref.refleksi = got + " / " + tot + " orang murid dapat menguasai objektif pembelajaran dan menyiapkan latihan yang diberikan.";
        var ta = host.querySelector(".js-rph-ref-main");
        if (ta) ta.value = ref.refleksi;
        syncDocRefl();
      }
    };
    var gEl = document.getElementById("rphMasteryGot"), tEl = document.getElementById("rphMasteryTot");
    if (gEl) gEl.addEventListener("input", autoMastery);
    if (tEl) tEl.addEventListener("input", autoMastery);

    host.querySelectorAll(".js-rph-act-g").forEach(function (ta) {
      ta.addEventListener("input", function () { var idx = Number(ta.getAttribute("data-idx")); if (c.aktiviti_pdp && c.aktiviti_pdp[idx]) c.aktiviti_pdp[idx].aktiviti_guru = ta.value; });
    });
    host.querySelectorAll(".js-rph-act-m").forEach(function (ta) {
      ta.addEventListener("input", function () { var idx = Number(ta.getAttribute("data-idx")); if (c.aktiviti_pdp && c.aktiviti_pdp[idx]) c.aktiviti_pdp[idx].aktiviti_murid = ta.value; });
    });

    var click = function (id, fn) { var el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
    click("rphSaveBtn", async function () {
      var btn = document.getElementById("rphSaveBtn");
      if (rphState.saving || (btn && btn.disabled)) return;
      rphState.saving = true;
      if (btn) { btn.disabled = true; btn.textContent = "Menyimpan..."; }
      try {
        if (cb && typeof cb.onSave === "function") {
          await Promise.resolve(cb.onSave(rec));
        }
      } finally {
        rphState.saving = false;
        var activeBtn = (btn && btn.isConnected) ? btn : document.getElementById("rphSaveBtn");
        if (activeBtn) { activeBtn.disabled = false; activeBtn.textContent = "Simpan Rekod"; }
      }
    });
    click("rphDocxBtn", function () { window.ETGuru.toast("Fail Word dimuat turun: " + Docx.downloadDocx(rec, prof)); });
    click("rphPrintBtn", function () { window.print(); });
    click("rphEditToggleBtn", function () { rphState.editMode = !rphState.editMode; cb.onToggleEdit(); });
    click("rphCopyDelimaBtn", async function () {
      try {
        await navigator.clipboard.writeText(Docx.buildDelimaCopyText(rec));
        window.ETGuru.toast("Teks e-RPH disalin! Sedia tampal (Ctrl+V) ke Google Sheets/Docs DELIMa.");
      } catch (_) { window.ETGuru.toast("Gagal akses papan klip; guna Cetak PDF atau Muat Turun .DOCX."); }
    });
    click("rphAssignBtn", function () { cb.onAssign(rec); });
  }

  window.ETGuruRphPreview = { renderPreview: renderPreview };
})();
