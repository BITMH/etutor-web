(function () {
  "use strict";

  var R = window.ETGuruRubric;
  var opts = { summary: true, k1: true, k2: true, diagrams: true, ai: true, teacher: true, k1Scope: "wrong" };
  var currentSub = null;
  var currentState = null;

  function qNumStr(no) {
    var m = String(no || "").match(/\d+/);
    return m ? m[0] : "";
  }

  function renderStudentImgsHtml(imgs) {
    var safe = (Array.isArray(imgs) ? imgs : []).filter(function (u) { return /^data:image\/(?:png|jpeg|jpg|webp);base64,/i.test(String(u || "")); });
    if (!safe.length) return "";
    return '<div class="g-diag-wrap">' + safe.map(function (u, idx) {
      return '<img src="' + R.esc(u) + '" alt="Lampiran jawapan ' + (idx + 1) + '" loading="lazy">';
    }).join("") + "</div>";
  }

  function calcTotals(sub) {
    var script = (sub && sub.scriptJson) || {};
    var k1 = Array.isArray(script.k1Items) ? script.k1Items : [];
    var k2 = Array.isArray(script.k2Items) ? script.k2Items : [];
    var k1Got = 0, k1Tot = 0;
    k1.forEach(function (i) {
      var m = Number(i.marks) || 1;
      k1Tot += m;
      if (i.isCorrect) k1Got += m;
    });
    if (!k1Tot && sub) { k1Got = Number(sub.k1Obtained) || 0; k1Tot = Number(sub.k1Total) || 0; }
    var k2Got = 0, k2Tot = 0;
    k2.forEach(function (q) {
      if (q.excluded) return;
      var mx = Number(q.maxMarks) || 0;
      k2Tot += mx;
      var tm = q.teacherMarks != null ? Number(q.teacherMarks) : (q.autoMarks != null ? Number(q.autoMarks) : 0);
      k2Got += Math.min(mx, Math.max(0, isNaN(tm) ? 0 : tm));
    });
    if (!k2Tot && sub) { k2Got = Number(sub.k2Obtained) || 0; k2Tot = Number(sub.k2Total) || 0; }
    var totMax = k1Tot + k2Tot;
    var pct = totMax > 0 ? Math.round(((k1Got + k2Got) / totMax) * 100) : (Number(sub && sub.percentage) || 0);
    var grade = pct >= 90 ? "A+" : (pct >= 80 ? "A" : (pct >= 70 ? "A-" : (pct >= 65 ? "B+" : (pct >= 60 ? "B" : (pct >= 55 ? "C+" : (pct >= 50 ? "C" : (pct >= 45 ? "D" : (pct >= 40 ? "E" : "G"))))))));
    var sugTp = (R && R.suggestTpFromPct) ? R.suggestTpFromPct(pct) : (pct >= 85 ? 6 : (pct >= 80 ? 5 : (pct >= 60 ? 4 : (pct >= 40 ? 3 : (pct >= 25 ? 2 : 1)))));
    return { k1Got: k1Got, k1Tot: k1Tot, k2Got: Math.round(k2Got * 10) / 10, k2Tot: k2Tot, pct: pct, grade: grade, sugTp: sugTp, k1: k1, k2: k2 };
  }

  function renderSlipSheet() {
    var dlg = document.getElementById("guruSlipDialog");
    if (!dlg || !currentSub) return;
    var sub = currentSub;
    var t = calcTotals(sub);
    var prof = (currentState && currentState.profile) || {};
    var tpVal = sub.teacherTp || t.sugTp;
    var tpTxt = tpVal ? ("TP" + tpVal) : "—";
    var liveGrade = (t.k1Tot + t.k2Tot > 0) ? t.grade : ((sub.grade && sub.grade !== "—") ? sub.grade : t.grade);
    var dt = String(sub.gradedAt || sub.submittedAt || "").slice(0, 10) || "-";

    function chip(attr, label, active) {
      return '<button type="button" class="g-slip-chip' + (active ? " is-active" : "") + '" ' + attr + ">" + label + "</button>";
    }

    var toolbar =
      '<div class="g-slip-toolbar">' +
      '  <div class="g-slip-chips">' +
           chip('data-gs-k1="wrong"', "K1: Salah", opts.k1Scope === "wrong") +
           chip('data-gs-k1="all"', "K1: Semua", opts.k1Scope === "all") +
           chip('data-gs-opt="summary"', "Slip", opts.summary) +
           chip('data-gs-opt="k1"', "K1", opts.k1) +
           chip('data-gs-opt="k2"', "K2", opts.k2) +
           chip('data-gs-opt="diagrams"', "Rajah", opts.diagrams) +
           chip('data-gs-opt="ai"', "Komen AI", opts.ai) +
           chip('data-gs-opt="teacher"', "Komen Guru", opts.teacher) +
      "  </div>" +
      '  <div class="g-slip-actions">' +
      '    <button type="button" class="g-btn g-btn-sm g-btn-primary" id="gsPrintBtn">Cetak A4 / PDF</button>' +
      '    <button type="button" class="g-btn g-btn-sm g-btn-outline" id="gsCloseBtn">Tutup</button>' +
      "  </div>" +
      "</div>";

    var parts = [];
    parts.push(
      '<div class="g-slip-header">' +
      '  <div><div class="g-slip-brand">eTutor.my &bull; SLIP KEPUTUSAN &amp; SEMAKAN K1–K2</div><h3 class="g-slip-title">' + R.esc(sub.quizTitle || "Set Soalan SPM") + "</h3></div>" +
      '  <div class="g-slip-status"><div><strong>' + (sub.status === "graded" ? "DISAHKAN GURU" : "PRATONTON") + "</strong></div><div>" + R.esc(dt) + "</div></div>" +
      "</div>"
    );

    parts.push(
      '<div class="g-slip-meta">' +
      '  <div><span class="g-muted g-slip-metalbl">Pelajar</span><strong>' + R.esc(sub.studentName || "Pelajar") + "</strong></div>" +
      '  <div><span class="g-muted g-slip-metalbl">Kelas</span><strong>' + R.esc(sub.className || "-") + "</strong></div>" +
      '  <div><span class="g-muted g-slip-metalbl">Subjek</span><strong>' + R.esc(sub.subject || "-") + "</strong></div>" +
      '  <div><span class="g-muted g-slip-metalbl">Penilai</span><strong>' + R.esc(sub.teacherName || prof.displayName || "Cikgu") + "</strong></div>" +
      "</div>"
    );

    if (opts.summary) {
      parts.push(
        '<table class="g-slip-tbl">' +
        '  <thead><tr><th>Kertas 1</th><th>Kertas 2</th><th>Markah</th><th>Gred</th><th>PBD</th></tr></thead>' +
        '  <tbody><tr class="g-slip-tbl-row"><td>' + t.k1Got + "/" + t.k1Tot + "</td><td>" + t.k2Got + "/" + t.k2Tot + "</td><td>" + t.pct + "%</td><td>" + R.esc(liveGrade) + "</td><td>" + R.esc(tpTxt) + "</td></tr></tbody>" +
        "</table>"
      );
      if (opts.teacher && sub.overallFeedback) {
        parts.push('<div class="g-slip-guru"><strong>Ulasan Guru:</strong> ' + R.esc(sub.overallFeedback) + "</div>");
      }
    }

    if (opts.k1 && t.k1.length) {
      var k1List = t.k1.filter(function (i) { return opts.k1Scope === "all" ? true : !i.isCorrect; });
      parts.push("<div><strong>Kertas 1 (" + k1List.length + ")</strong></div>");
      k1List.forEach(function (i) {
        parts.push(
          '<div class="g-slip-qcard">' +
          '  <div class="g-slip-qhead"><span>' + R.esc(i.no || "K1") + (i.topic ? (" • " + R.esc(i.topic)) : "") + '</span><span>' + (i.isCorrect ? "[✓] Betul" : "[✗] Salah") + "</span></div>" +
          (opts.diagrams ? ('<div class="g-diag-wrap js-g-diag" data-paper="k1" data-qid="' + R.esc(i.id || "") + '" data-qidx="' + qNumStr(i.no) + '" hidden></div>') : "") +
          (i.question ? ("<div>" + R.esc(i.question) + "</div>") : "") +
          "  <div><strong>Jawapan:</strong> " + R.esc(i.studentAns || "-") + " &nbsp;|&nbsp; <strong>Betul:</strong> " + R.esc(i.correctAns || "-") + "</div>" +
          (opts.ai && i.aiComment ? '<div class="g-slip-ai"><strong>Cikgu AI:</strong> ' + R.esc(i.aiComment) + "</div>" : "") +
          (opts.teacher && i.teacherComment ? '<div class="g-slip-guru"><strong>Guru:</strong> ' + R.esc(i.teacherComment) + "</div>" : "") +
          "</div>"
        );
      });
    }

    if (opts.k2 && t.k2.length) {
      parts.push("<div><strong>Kertas 2 (" + t.k2.length + ")</strong></div>");
      t.k2.forEach(function (q) {
        if (q.excluded) {
          parts.push('<div class="g-slip-qcard is-excluded"><div class="g-row-between"><strong>' + R.esc(q.no || "K2") + "</strong><span>Dikecualikan</span></div></div>");
          return;
        }
        var sc = q.teacherMarks != null ? q.teacherMarks : (q.autoMarks != null ? q.autoMarks : 0);
        parts.push(
          '<div class="g-slip-qcard">' +
          '  <div class="g-slip-qhead"><span>' + R.esc(q.no || "K2") + (q.topic ? (" • " + R.esc(q.topic)) : "") + "</span><span>" + R.esc(sc) + "/" + R.esc(q.maxMarks) + "</span></div>" +
          (opts.diagrams ? ('<div class="g-diag-wrap js-g-diag" data-paper="k2" data-qid="' + R.esc(q.id || "") + '" data-qidx="' + qNumStr(q.no) + '" hidden></div>') : "") +
          (q.question ? ("<div><strong>Soalan:</strong> " + R.esc(q.question) + "</div>") : "") +
          '  <div class="g-preline"><strong>Jawapan:</strong> ' + R.esc(q.studentAns || "-") + "</div>" +
          (opts.diagrams ? renderStudentImgsHtml(q.studentImages) : "") +
          (q.scheme ? ('<div class="g-slip-scheme"><strong>Skema:</strong> ' + R.esc(q.scheme) + "</div>") : "") +
          (opts.ai && q.aiComment ? '<div class="g-slip-ai"><strong>Cikgu AI:</strong> ' + R.esc(q.aiComment) + "</div>" : "") +
          (opts.teacher && q.teacherComment ? '<div class="g-slip-guru"><strong>Guru:</strong> ' + R.esc(q.teacherComment) + "</div>" : "") +
          "</div>"
        );
      });
    }

    dlg.innerHTML = toolbar + '<div class="g-slip-sheet">' + parts.join("") + "</div>";
    if (opts.diagrams && window.ETGuruDiagrams && sub.fileId) {
      window.ETGuruDiagrams.hydrateContainer(dlg, sub.fileId);
    }
  }

  function printDialogSlip() {
    var dlg = document.getElementById("guruSlipDialog");
    if (!dlg) return;
    var cleaned = false;
    function cleanup() {
      if (cleaned) return;
      cleaned = true;
      document.body.classList.remove("guru-printing-slip");
      try { if (!dlg.matches(":modal")) { dlg.removeAttribute("open"); dlg.showModal(); } } catch (_) {}
    }
    try { if (dlg.open && dlg.matches(":modal")) { dlg.close(); dlg.setAttribute("open", ""); } } catch (_) {}
    document.body.classList.add("guru-printing-slip");
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1500);
  }

  function bindDialogEvents(dlg) {
    if (!dlg || dlg.dataset.bound === "1") return;
    dlg.dataset.bound = "1";
    dlg.addEventListener("click", function (ev) {
      if (ev.target.id === "gsCloseBtn") { dlg.close(); return; }
      if (ev.target.id === "gsPrintBtn") { printDialogSlip(); return; }
      var k1b = ev.target.closest("[data-gs-k1]");
      if (k1b) { opts.k1Scope = k1b.getAttribute("data-gs-k1"); renderSlipSheet(); return; }
      var ob = ev.target.closest("[data-gs-opt]");
      if (ob) {
        var k = ob.getAttribute("data-gs-opt");
        if (k && Object.prototype.hasOwnProperty.call(opts, k)) { opts[k] = !opts[k]; renderSlipSheet(); }
      }
    });
  }

  window.ETGuruSlipViewer = {
    open: function (sub, state, autoPrint) {
      var dlg = document.getElementById("guruSlipDialog");
      if (!dlg || !sub) return;
      currentSub = sub;
      currentState = state || null;
      bindDialogEvents(dlg);
      renderSlipSheet();
      if (!dlg.open) {
        if (typeof dlg.showModal === "function") dlg.showModal();
        else dlg.setAttribute("open", "");
      }
      if (autoPrint) setTimeout(printDialogSlip, 120);
    }
  };
})();
