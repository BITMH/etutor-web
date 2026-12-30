(function () {
  "use strict";

  var R = window.ETGuruRubric;

  function csvCell(v) {
    var s = String(v == null ? "" : v);
    if (/^[\s]*[=+\-@]/.test(s) || /^[\t\r]/.test(s)) {
      s = "'" + s;
    }
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function renderReportsTab(state) {
    var host = document.getElementById("guruTabReports");
    if (!host) return;
    var detail = state.classDetail;
    if (!detail || !detail.classInfo) {
      host.innerHTML = '<div class="g-card"><p class="g-muted">Pilih kelas terlebih dahulu untuk melihat Matriks PBD dan laporan guru.</p></div>';
      return;
    }

    var cls = detail.classInfo;
    var students = detail.students || [];
    var assigns = (detail.assignments || []).slice().reverse();
    var subs = detail.submissions || [];

    var printMeta = document.getElementById("guruPrintMeta");
    if (printMeta) {
      var prof = state.profile || {};
      printMeta.textContent = (prof.schoolName || "") + " • Guru: " + (prof.displayName || "") + " • Kelas: " + cls.className + " (" + cls.subject + ")";
    }

    var spmSubs = Array.isArray(state.spmSubmissions) ? state.spmSubmissions : [];
    var p2Subs = Array.isArray(state.paper2Submissions) ? state.paper2Submissions : [];
    var gradedSpmSubs = spmSubs.filter(function (s) { return s.status === "graded"; });
    var gradedP2Subs = p2Subs.filter(function (s) { return s.status === "graded_teacher" || s.status === "graded"; });

    var doneSubs = subs.filter(function (s) { return s.status === "submitted" || s.status === "graded"; });
    var totalUnits = subs.length + spmSubs.length + p2Subs.length;
    var doneUnits = doneSubs.length + gradedSpmSubs.length + gradedP2Subs.length;
    var pctDone = totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0;

    var scorePcts = [];
    subs.forEach(function (s) {
      if (s.teacherScore !== null && s.teacherScore !== undefined) scorePcts.push((Number(s.teacherScore) / Math.max(1, Number(s.teacherMaxScore || 10))) * 100);
      else if (s.quizPercentage != null) scorePcts.push(Number(s.quizPercentage));
      else if (s.autoMcqScore !== null && s.autoMcqScore !== undefined) scorePcts.push((Number(s.autoMcqScore || 0) / Math.max(1, Number(s.autoMcqTotal || 10))) * 100);
    });
    gradedSpmSubs.forEach(function (s) {
      if (s.percentage !== null && s.percentage !== undefined) scorePcts.push(Number(s.percentage));
    });
    gradedP2Subs.forEach(function (s) {
      if (s.awardedScore !== null && s.awardedScore !== undefined) scorePcts.push((Number(s.awardedScore) / Math.max(1, Number(s.maxMarks || 10))) * 100);
    });
    var avgPct = scorePcts.length ? Math.round(scorePcts.reduce(function (a, b) { return a + b; }, 0) / scorePcts.length) : 0;

    var tpList = [];
    subs.forEach(function (s) { var tp = Number(s.teacherTp || R.suggestTpClient(s) || 0); if (tp > 0) tpList.push(tp); });
    gradedSpmSubs.forEach(function (s) { var tp = Number(s.teacherTp || (R.suggestTpFromPct ? R.suggestTpFromPct(s.percentage) : 0) || 0); if (tp > 0) tpList.push(tp); });
    gradedP2Subs.forEach(function (s) { var tp = Number(s.awardedTp || 0); if (tp > 0) tpList.push(tp); });
    var tpReady = tpList.filter(function (tp) { return tp >= 3; }).length;
    var tpNeedHelp = tpList.filter(function (tp) { return tp >= 1 && tp <= 2; }).length;

    var headCols = assigns.map(function (a, i) {
      return '<th title="' + R.esc(a.title) + '">T' + (i + 1) + ": " + R.esc(String(a.title || "").slice(0, 18)) + "</th>";
    }).join("");

    var bodyRows = students.length ? students.map(function (st, idx) {
      var cells = assigns.map(function (a) {
        var sub = subs.find(function (s) { return s.assignmentId === a.id && s.studentId === st.studentId; });
        var tp = sub && (sub.teacherTp || R.suggestTpClient(sub));
        var hasQuiz = sub && sub.quizPercentage != null;
        var sc = sub && (sub.teacherScore !== null ? sub.teacherScore : (hasQuiz ? sub.quizPercentage : sub.autoMcqScore));
        var mx = sub ? (sub.teacherMaxScore || (hasQuiz ? 100 : (sub.autoMcqTotal || 10))) : 10;
        if (!sub || (sub.status === "not_started" && !tp)) return '<td><span class="g-muted">—</span></td>';
        var pillCls = tp >= 5 ? "g-pill-green" : (tp >= 3 ? "g-pill-blue" : "g-pill-amber");
        var scoreLbl = sc !== null && sc !== undefined ? (mx === 100 ? (" (" + sc + "%)") : (" (" + sc + "/" + mx + ")")) : "";
        var fallbackLbl = sub.status === "in_progress" ? "Sedang Buat" : "Hantar";
        var label = (sub.teacherTp ? "TP" + tp : (tp ? "~TP" + tp : fallbackLbl)) + scoreLbl;
        return '<td><span class="g-pill ' + pillCls + '">' + R.esc(label) + "</span></td>";
      }).join("");
      var gradedList = gradedSpmSubs.filter(function (x) { return x.studentId === st.studentId; })
        .sort(function (a, b) { return (Date.parse(b.gradedAt || b.submittedAt || "") || 0) - (Date.parse(a.gradedAt || a.submittedAt || "") || 0); });
      var slipCell = '<td class="no-print"><span class="g-muted">—</span></td>';
      if (gradedList.length === 1) {
        slipCell = '<td class="no-print"><button type="button" class="g-btn g-btn-sm g-btn-outline" data-rep-slip="' + R.esc(gradedList[0].id) + '">Slip (' + R.esc(gradedList[0].percentage + "%") + ")</button></td>";
      } else if (gradedList.length > 1) {
        var opts = gradedList.map(function (gs) {
          return '<option value="' + R.esc(gs.id) + '">' + R.esc(String(gs.quizTitle || "Set SPM").slice(0, 22) + " (" + gs.percentage + "%)") + "</option>";
        }).join("");
        slipCell = '<td class="no-print"><div class="g-slip-picker-cell"><select class="g-input g-input-sm g-slip-picker-sel" data-rep-slip-sel="' + R.esc(st.studentId) + '">' + opts + '</select><button type="button" class="g-btn g-btn-sm g-btn-outline" data-rep-slip-open="' + R.esc(st.studentId) + '">Buka</button></div></td>';
      }
      var spmSummary = gradedList.length
        ? ('<div class="g-muted g-fs-xs">' + gradedList.length + " slip SPM • Terkini: TP" + R.esc(gradedList[0].teacherTp || "-") + " (" + R.esc(gradedList[0].percentage) + "%)</div>")
        : "";
      return "<tr><td>" + (idx + 1) + "</td><td><strong>" + R.esc(st.studentName) + "</strong>" + spmSummary + "</td>" + cells + slipCell + "</tr>";
    }).join("") : '<tr><td colspan="' + (assigns.length + 3) + '" class="g-muted">Tiada pelajar dalam kelas ini.</td></tr>';

    host.innerHTML =
      '<div class="g-stack">' +
      '  <div class="g-grid-4">' +
      '    <div class="g-kpi-card"><div class="g-kpi-lbl">Kadar Siap Kelas</div><div class="g-kpi-val">' + pctDone + "%</div></div>" +
      '    <div class="g-kpi-card"><div class="g-kpi-lbl">Purata Skor</div><div class="g-kpi-val">' + avgPct + "%</div></div>" +
      '    <div class="g-kpi-card"><div class="g-kpi-lbl">Capai TP3 – TP6</div><div class="g-kpi-val g-val-emerald">' + tpReady + " Rekod</div></div>" +
      '    <div class="g-kpi-card"><div class="g-kpi-lbl">Perlu Bimbingan (TP1–TP2)</div><div class="g-kpi-val g-val-amber">' + tpNeedHelp + " Rekod</div></div>" +
      "  </div>" +
      '  <div class="g-card g-stack">' +
      '    <div class="g-row-between">' +
      '      <div><span class="g-eyebrow">Rekod Eviden &amp; Rujukan idMe / SPPB</span><h2>Matriks PBD: ' + R.esc(cls.className) + " (" + R.esc(cls.subject) + ")</h2></div>" +
      '      <div class="no-print g-flex-gap-8">' +
      '        <button type="button" id="guruExportCsvBtn" class="g-btn g-btn-sm g-btn-emerald">Muat Turun CSV PBD (Excel)</button>' +
      '        <button type="button" id="guruPrintPdfBtn" class="g-btn g-btn-sm g-btn-outline">Cetak / Simpan PDF Eviden</button>' +
      "      </div>" +
      "    </div>" +
      '    <div class="g-table-wrap"><table class="g-table"><thead><tr><th>#</th><th>Nama Pelajar</th>' + headCols + '<th class="no-print">Slip</th></tr></thead><tbody>' + bodyRows + "</tbody></table></div>" +
      '    <p class="g-muted">Nota: Label <strong>TPx</strong> bermaksud telah disahkan oleh guru; <strong>~TPx</strong> ialah cadangan automatik sistem sebelum pengesahan guru. KPI &amp; CSV merangkumi tugasan kelas, semakan penuh SPM, dan Kertas 2.</p>' +
      "  </div>" +
      "</div>";

    var csvBtn = document.getElementById("guruExportCsvBtn");
    if (csvBtn) csvBtn.addEventListener("click", function () { exportPbdCsv(state); });
    var prtBtn = document.getElementById("guruPrintPdfBtn");
    if (prtBtn) prtBtn.addEventListener("click", function () { window.print(); });
    host.querySelectorAll("[data-rep-slip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var found = spmSubs.find(function (s) { return s.id === btn.getAttribute("data-rep-slip"); });
        if (found && window.ETGuruSlipViewer) window.ETGuruSlipViewer.open(found, state, false);
      });
    });
    host.querySelectorAll("[data-rep-slip-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sid = btn.getAttribute("data-rep-slip-open");
        var sel = host.querySelector('[data-rep-slip-sel="' + sid + '"]');
        var found = sel ? spmSubs.find(function (s) { return s.id === sel.value; }) : null;
        if (found && window.ETGuruSlipViewer) window.ETGuruSlipViewer.open(found, state, false);
      });
    });
  }

  function exportPbdCsv(state) {
    var detail = state.classDetail;
    if (!detail || !detail.classInfo) return;
    var cls = detail.classInfo;
    var assigns = (detail.assignments || []).slice().reverse();
    var subs = detail.submissions || [];
    var spmSubs = (Array.isArray(state.spmSubmissions) ? state.spmSubmissions : []).filter(function (s) { return s.status === "graded"; });
    var p2Subs = (Array.isArray(state.paper2Submissions) ? state.paper2Submissions : []).filter(function (s) { return s.status === "graded_teacher" || s.status === "graded"; });
    var lines = [["Kelas", "Subjek", "Nama Pelajar", "Tugasan / Bab", "Rujukan DSKP", "Status", "Skor", "Markah Penuh", "Nota Interaktif", "Bintang EduQuest", "Cadangan TP", "TP Disahkan Guru", "Komen & Eviden Guru", "Tarikh Disahkan"].map(csvCell).join(",")];

    (detail.students || []).forEach(function (st) {
      assigns.forEach(function (a) {
        var s = subs.find(function (x) { return x.assignmentId === a.id && x.studentId === st.studentId; }) || {};
        var sugTp = R.suggestTpClient(s);
        lines.push([
          cls.className, cls.subject, st.studentName, a.title, a.dskpRef || "",
          s.status || "not_started",
          s.teacherScore !== null && s.teacherScore !== undefined ? s.teacherScore : (s.quizPercentage != null ? s.quizPercentage : (s.autoMcqScore != null ? s.autoMcqScore : "")),
          s.teacherMaxScore || (s.quizPercentage != null ? 100 : (s.autoMcqTotal || "")),
          s.notaCompleted ? "Siap" : "Belum",
          s.eduquestStars || 0,
          sugTp ? "TP" + sugTp : "",
          s.teacherTp ? "TP" + s.teacherTp : "",
          s.teacherFeedback || "",
          s.gradedAt ? String(s.gradedAt).slice(0, 10) : ""
        ].map(csvCell).join(","));
      });
    });

    spmSubs.forEach(function (s) {
      var sugTp = R.suggestTpFromPct ? R.suggestTpFromPct(s.percentage) : "";
      lines.push([
        cls.className, s.subject || cls.subject, s.studentName, s.quizTitle || "Set Soalan SPM",
        "SPM K1+K2", "graded", s.percentage, 100, "-", 0,
        sugTp ? "TP" + sugTp : "",
        s.teacherTp ? "TP" + s.teacherTp : "",
        s.overallFeedback || "",
        s.gradedAt ? String(s.gradedAt).slice(0, 10) : ""
      ].map(csvCell).join(","));
    });

    p2Subs.forEach(function (s) {
      lines.push([
        cls.className, s.subject || cls.subject, s.studentName, s.questionLabel || ("Kertas 2 Bab " + (s.bab || "")),
        "KSSM T" + (s.formNum || "") + " Bab " + (s.bab || ""), "graded_teacher",
        s.awardedScore != null ? s.awardedScore : "", s.maxMarks || 10, "-", 0,
        s.targetTp ? "TP" + s.targetTp : "",
        s.awardedTp ? "TP" + s.awardedTp : "",
        s.teacherFeedback || "",
        s.gradedAt ? String(s.gradedAt).slice(0, 10) : ""
      ].map(csvCell).join(","));
    });

    var blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "PBD_" + String(cls.className || "kelas").replace(/\s+/g, "_") + ".csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    window.ETGuru.toast("Fail CSV PBD berjaya dimuat turun!");
  }

  window.ETGuruReports = { renderReportsTab: renderReportsTab };
})();
