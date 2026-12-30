(function () {
  "use strict";

  var R = window.ETGuruRubric;
  var Api = window.ETGuruApi;
  var k1Open = false;
  var cleanSnapshots = typeof WeakMap === "function" ? new WeakMap() : { _m: [], has: function (k) { return this._m.some(function (p) { return p[0] === k; }); }, get: function (k) { var p = this._m.find(function (x) { return x[0] === k; }); return p ? p[1] : undefined; }, set: function (k, v) { var p = this._m.find(function (x) { return x[0] === k; }); if (p) p[1] = v; else this._m.push([k, v]); } };
  var dirtySubs = typeof WeakSet === "function" ? new WeakSet() : { _a: [], has: function (k) { return this._a.indexOf(k) !== -1; }, add: function (k) { if (this._a.indexOf(k) === -1) this._a.push(k); }, delete: function (k) { var i = this._a.indexOf(k); if (i !== -1) this._a.splice(i, 1); } };

  function cloneJson(val) {
    try { return JSON.parse(JSON.stringify(val)); } catch (_) { return null; }
  }

  function captureSnapshot(sub) {
    if (!sub) return;
    cleanSnapshots.set(sub, {
      teacherTp: sub.teacherTp,
      overallFeedback: sub.overallFeedback,
      scriptJson: cloneJson(sub.scriptJson || { k1Items: [], k2Items: [] })
    });
  }

  function ensureSnapshot(sub) {
    if (sub && !cleanSnapshots.has(sub)) captureSnapshot(sub);
  }

  function restoreSnapshot(sub) {
    if (!sub) return;
    var snap = cleanSnapshots.get(sub);
    if (!snap) return;
    sub.teacherTp = snap.teacherTp;
    sub.overallFeedback = snap.overallFeedback;
    if (snap.scriptJson) sub.scriptJson = cloneJson(snap.scriptJson);
  }

  function hasValidStudentImages(q) {
    return Array.isArray(q && q.studentImages) && q.studentImages.some(function (u) {
      return /^data:image\/(?:png|jpeg|jpg|webp);base64,/i.test(String(u || ""));
    });
  }

  function isImageOnlyAns(q) {
    var raw = String((q && q.studentAns) || "");
    var hasImgs = hasValidStudentImages(q);
    var hasPlaceholder = /\[Lampiran Gambar Jawapan\]|\[Jawapan Lakaran\]/i.test(raw);
    if (!hasImgs && !hasPlaceholder) return false;
    var stripped = raw
      .replace(/\[Lampiran Gambar Jawapan\]|\[Jawapan Lakaran\]/gi, " ")
      .replace(/\(Tiada jawapan\)/gi, " ")
      .replace(/\([a-z0-9]+\)/gi, " ")
      .replace(/[\s|•\-:,;.]+/g, "")
      .trim();
    return !stripped || stripped.length < 2;
  }

  function isBlankAns(q) {
    if (hasValidStudentImages(q) || isImageOnlyAns(q)) return false;
    var s = String((q && q.studentAns) || "").trim();
    return !s || s === "(Tiada jawapan)" || s === "-" || s.length < 2;
  }

  function estTokenCost(q) {
    if (isBlankAns(q) || isImageOnlyAns(q)) return 0;
    var m = Number(q && q.maxMarks) || 4;
    return m >= 15 ? 3 : (m >= 5 ? 2 : 1);
  }

  function setAiBusyDom(card, busy) {
    if (!card) return;
    if (busy) {
      card.querySelectorAll("[data-spm-pick], #gsStudentSelect, #gsPrevSubBtn, #gsNextSubBtn, #gsToggleK1Btn, [data-spm-ai], #gsRunAllAiBtn, [data-spm-tp], #gsSaveDraftBtn, #gsReleaseSlipBtn").forEach(function (el) {
        if (!el.disabled) {
          el.disabled = true;
          el.setAttribute("data-ai-locked", "1");
        }
      });
    } else {
      card.querySelectorAll('[data-ai-locked="1"]').forEach(function (el) {
        el.disabled = false;
        el.removeAttribute("data-ai-locked");
      });
    }
  }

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

  function walletBalance(state) {
    var w = state && state.teacherWallet;
    if (!w || !w.ok) return null;
    return (Number(w.freeDailyRemaining) || 0) + (Number(w.paidBalance) || 0) + (Number(w.quizBonusBalance) || 0);
  }

  function calcSubTotals(sub) {
    var script = (sub && sub.scriptJson) || {};
    var k1 = Array.isArray(script.k1Items) ? script.k1Items : [];
    var k2 = Array.isArray(script.k2Items) ? script.k2Items : [];
    var k1Got = Number(sub.k1Obtained) || 0, k1Tot = Number(sub.k1Total) || 0;
    var k2Got = 0, k2Tot = 0;
    k2.forEach(function (q) {
      if (q.excluded) return;
      var mx = Number(q.maxMarks) || 0;
      k2Tot += mx;
      var tm = q.teacherMarks != null ? Number(q.teacherMarks) : (q.autoMarks != null ? Number(q.autoMarks) : 0);
      k2Got += Math.min(mx, Math.max(0, isNaN(tm) ? 0 : tm));
    });
    k2Got = Math.round(k2Got * 10) / 10;
    var totMax = k1Tot + k2Tot;
    var pct = totMax > 0 ? Math.round(((k1Got + k2Got) / totMax) * 100) : 0;
    var grade = pct >= 90 ? "A+" : (pct >= 80 ? "A" : (pct >= 70 ? "A-" : (pct >= 65 ? "B+" : (pct >= 60 ? "B" : (pct >= 55 ? "C+" : (pct >= 50 ? "C" : (pct >= 45 ? "D" : (pct >= 40 ? "E" : "G"))))))));
    var sugTp = (R && R.suggestTpFromPct) ? R.suggestTpFromPct(pct) : (pct >= 85 ? 6 : (pct >= 80 ? 5 : (pct >= 60 ? 4 : (pct >= 40 ? 3 : (pct >= 25 ? 2 : 1)))));
    return { k1Got: k1Got, k1Tot: k1Tot, k2Got: k2Got, k2Tot: k2Tot, pct: pct, grade: grade, sugTp: sugTp, k1: k1, k2: k2 };
  }

  function renderSpmReviewSection(state) {
    if (!state.activeClassId) return "";
    var subs = Array.isArray(state.spmSubmissions) ? state.spmSubmissions : [];
    var tokBal = walletBalance(state);
    var tokHtml = '<span class="g-token-pill" id="guruTokenPill">Token AI: ' + (tokBal !== null ? tokBal : "—") + "</span>";
    var pending = subs.filter(function (s) { return s.status !== "graded"; }).length;

    if (!subs.length) {
      return '<div class="g-card g-stack"><div class="g-spm-head"><div><span class="g-eyebrow">Set Soalan SPM • K1 + K2</span><h2>Semakan Skrip Pelajar</h2></div>' + tokHtml + '</div><p class="g-muted">Tiada skrip SPM dihantar bagi kelas ini.</p></div>';
    }

    if (!state.activeSpmSubId || !subs.some(function (s) { return s.id === state.activeSpmSubId; })) {
      state.activeSpmSubId = subs[0].id;
    }
    var active = subs.find(function (s) { return s.id === state.activeSpmSubId; }) || subs[0];
    ensureSnapshot(active);
    if (!state.spmDirty && dirtySubs.has(active)) {
      restoreSnapshot(active);
      dirtySubs.delete(active);
    }
    var aiBusy = Boolean(state.spmAiBusy);
    function aiLock(alreadyDisabled) {
      return (!alreadyDisabled && aiBusy) ? ' disabled data-ai-locked="1"' : "";
    }
    var t = calcSubTotals(active);

    var queueHtml = subs.map(function (s) {
      var isAct = s.id === active.id;
      var stTxt = s.status === "graded" ? (s.percentage + "% • TP" + (s.teacherTp || "-")) : "Menunggu";
      return '<div class="g-spm-qitem">' +
        '  <button type="button" class="g-spm-qpill' + (isAct ? " is-active" : "") + '" data-spm-pick="' + R.esc(s.id) + '"' + aiLock(false) + ">" + R.esc(s.studentName) + " • " + R.esc(stTxt) + "</button>" +
        (s.status === "graded" ? '<button type="button" class="g-btn g-btn-sm g-btn-outline" data-spm-slip="' + R.esc(s.id) + '">Lihat Slip</button>' : "") +
        "</div>";
    }).join("");

    var wrongK1 = t.k1.filter(function (i) { return !i.isCorrect; });
    var k1GridHtml = k1Open
      ? '<div class="g-spm-k1grid">' + (wrongK1.length ? wrongK1.map(function (i) {
          return '<div class="g-spm-k1item">' +
            '  <div class="g-row-between"><strong>' + R.esc(i.no) + '</strong>' + (i.topic ? ('<span class="g-muted">' + R.esc(i.topic) + "</span>") : "") + "</div>" +
            '  <div class="g-diag-wrap js-g-diag" data-paper="k1" data-qid="' + R.esc(i.id || "") + '" data-qidx="' + qNumStr(i.no) + '" hidden></div>' +
            (i.question ? ('  <div class="g-spm-k1q">' + R.esc(i.question) + "</div>") : "") +
            '  <div class="g-spm-k1ans">Pelajar: ' + R.esc(i.studentAns) + " &rarr; Betul: " + R.esc(i.correctAns) + "</div>" +
            '  <input type="text" class="g-input g-input-sm" data-k1-fb="' + R.esc(i.id) + '" value="' + R.esc(i.teacherComment || "") + '" placeholder="Komen guru..."></div>';
        }).join("") : '<p class="g-muted">Semua betul.</p>') + "</div>"
      : "";

    var uncheckedK2 = t.k2.filter(function (q) { return !q.excluded && !q.aiChecked && !isImageOnlyAns(q); }).length;
    var totalAiCost = t.k2.filter(function (q) { return !q.excluded && !q.aiChecked && !isImageOnlyAns(q); }).reduce(function (s, q) { return s + estTokenCost(q); }, 0);
    var k2Html = t.k2.map(function (q) {
      if (q.excluded) {
        return '<div class="g-spm-k2card is-excluded"><span><strong>' + R.esc(q.no) + "</strong> • " + R.esc(q.topic) + '</span><span class="g-pill">Dikecualikan (Pilihan)</span></div>';
      }
      var curMarks = q.teacherMarks != null ? q.teacherMarks : (q.autoMarks != null ? q.autoMarks : 0);
      var imgOnly = isImageOnlyAns(q);
      var cost = estTokenCost(q);
      var aiBtnTxt = cost === 0 ? "Tandakan Kosong (0 Token)" : ("Semak Guna AI (-" + cost + " Token)");
      var aiBox = q.aiChecked
        ? '<div class="g-spm-ai-box"><div class="g-row-between"><strong>Semakan AI: ' + R.esc(q.aiMarks != null ? q.aiMarks : "-") + "/" + R.esc(q.maxMarks) + '</strong><span class="g-pill g-pill-green">Disemak AI</span></div><div>' + R.esc(q.aiComment || "") + "</div></div>"
        : (imgOnly
            ? '<div class="g-row-between g-spm-ai-cta"><span class="g-muted">Jawapan bergambar/lakaran — semak lampiran secara manual</span><button type="button" class="g-btn g-btn-sm g-btn-outline" data-spm-ai="' + R.esc(q.id) + '" disabled title="Semak lampiran gambar secara manual">Semak Manual Sahaja</button></div>'
            : '<div class="g-row-between g-spm-ai-cta"><span class="g-muted">AI belum digunakan</span><button type="button" class="g-btn g-btn-sm g-btn-primary" data-spm-ai="' + R.esc(q.id) + '"' + aiLock(false) + ">" + aiBtnTxt + "</button></div>");

      return '<article class="g-spm-k2card" data-k2-id="' + R.esc(q.id) + '">' +
        '  <div class="g-row-between"><strong>' + R.esc(q.no) + (q.topic ? (" • " + R.esc(q.topic)) : "") + '</strong><span class="g-pill g-pill-blue">Maks ' + R.esc(q.maxMarks) + "m</span></div>" +
        '  <div class="g-spm-k2grid">' +
        '    <div class="g-stack"><div class="g-spm-block"><strong>Soalan</strong>' +
        '      <div class="g-diag-wrap js-g-diag" data-paper="k2" data-qid="' + R.esc(q.id || "") + '" data-qidx="' + qNumStr(q.no) + '" hidden></div>' +
               R.esc(q.question || "-") + '</div><div class="g-spm-block"><strong>Jawapan Pelajar</strong><div class="g-preline">' + R.esc(q.studentAns || "-") + "</div>" + renderStudentImgsHtml(q.studentImages) + "</div>" + (q.scheme ? '<details class="g-p2-scheme"><summary>Skema</summary><p>' + R.esc(q.scheme) + "</p></details>" : "") + "</div>" +
        '    <div class="g-stack">' + aiBox +
        '      <div class="g-spm-edit-row">' +
        '        <div><label class="g-label">Markah</label><input type="number" step="0.5" min="0" max="' + R.esc(q.maxMarks) + '" class="g-input g-input-sm" data-k2-mark="' + R.esc(q.id) + '" value="' + R.esc(curMarks) + '"></div>' +
        '        <div><label class="g-label">Huraian / Komen Guru</label><textarea rows="2" class="g-input g-input-sm" data-k2-fb="' + R.esc(q.id) + '" placeholder="Edit atau tulis huraian...">' + R.esc(q.teacherComment || "") + "</textarea></div>" +
        "      </div>" +
        "    </div>" +
        "  </div>" +
        "</article>";
    }).join("");

    var curTp = Number(active.teacherTp || t.sugTp);
    var tpBtns = [1, 2, 3, 4, 5, 6].map(function (n) {
      return '<button type="button" class="g-tp-btn ' + (curTp === n ? "is-active" : (t.sugTp === n ? "is-suggested" : "")) + '" data-spm-tp="' + n + '"' + aiLock(false) + ">TP" + n + "</button>";
    }).join("");

    var activeIdx = Math.max(0, subs.findIndex(function (s) { return s.id === active.id; }));
    var selectOptsHtml = subs.map(function (s) {
      var stTxt = s.status === "graded" ? (s.percentage + "% • TP" + (s.teacherTp || "-")) : "Menunggu";
      return '<option value="' + R.esc(s.id) + '"' + (s.id === active.id ? " selected" : "") + ">" +
        R.esc(s.studentName + " — " + s.quizTitle + " (" + stTxt + ")") + "</option>";
    }).join("");
    var pickerHtml = '<div class="g-spm-picker">' +
      '  <label class="g-label-inline" for="gsStudentSelect">Pilih Pelajar (' + (activeIdx + 1) + "/" + subs.length + "):</label>" +
      '  <select id="gsStudentSelect" class="g-input g-input-sm g-spm-select"' + aiLock(false) + ">" + selectOptsHtml + "</select>" +
      '  <div class="g-spm-nav">' +
      '    <button type="button" class="g-btn g-btn-sm g-btn-outline" id="gsPrevSubBtn"' + (activeIdx <= 0 ? " disabled" : aiLock(false)) + ">&lsaquo; Sebelum</button>" +
      '    <button type="button" class="g-btn g-btn-sm g-btn-outline" id="gsNextSubBtn"' + (activeIdx >= subs.length - 1 ? " disabled" : aiLock(false)) + ">Seterusnya &rsaquo;</button>" +
      "  </div>" +
      '  <span class="g-pill ' + (active.status === "graded" ? "g-pill-green" : "g-pill-amber") + '">' + (active.status === "graded" ? "Disahkan" : "Menunggu") + "</span>" +
      "</div>";

    return '<div class="g-card g-stack" id="guruSpmReviewCard">' +
      '  <div class="g-spm-head">' +
      '    <div><span class="g-eyebrow">Set Soalan SPM • Kertas 1 + Kertas 2</span><h2>Semakan Skrip &amp; Pelepasan Slip (' + pending + " Menunggu)</h2></div>" +
           tokHtml +
      "  </div>" +
      '  <div class="g-spm-queue">' + queueHtml + "</div>" +
      '  <div class="g-spm-wb">' +
           pickerHtml +
      '    <div class="g-spm-k1box"><div class="g-row-between"><span><strong>Kertas 1:</strong> ' + t.k1Got + "/" + t.k1Tot + " (" + wrongK1.length + ' salah)</span><button type="button" class="g-btn g-btn-sm g-btn-outline" id="gsToggleK1Btn"' + aiLock(false) + ">" + (k1Open ? "Tutup K1" : "Semak Salah K1") + "</button></div>" + k1GridHtml + "</div>" +
      '    <div class="g-row-between"><strong>Kertas 2 (' + t.k2.length + ')</strong><button type="button" class="g-btn g-btn-sm g-btn-primary" id="gsRunAllAiBtn"' + (uncheckedK2 ? aiLock(false) : " disabled") + ">" + (uncheckedK2 ? ("Semak Semua K2 Guna AI (-" + totalAiCost + " Token)") : "Semua K2 Disemak AI ✓") + "</button></div>" +
      '    <div class="g-spm-k2list">' + k2Html + "</div>" +
      '    <div class="g-spm-release-bar">' +
      '      <div class="g-spm-totals">' +
      '        <div>K1: <strong>' + t.k1Got + "/" + t.k1Tot + '</strong> &bull; K2: <strong id="gsLiveK2">' + t.k2Got + "/" + t.k2Tot + '</strong> &bull; <span class="g-spm-score-badge" id="gsLivePct">' + t.pct + "% (" + t.grade + ")</span></div>" +
      '        <div class="g-tp-group">' + tpBtns + "</div>" +
      "      </div>" +
      '      <div class="g-row-between">' +
      '        <input type="text" id="gsOverallFbInp" class="g-input g-input-sm g-flex-grow" value="' + R.esc(active.overallFeedback || "") + '" placeholder="Ulasan keseluruhan guru...">' +
      '        <button type="button" class="g-btn g-btn-sm g-btn-outline" id="gsPreviewSlipBtn">Pratonton Slip</button>' +
      '        <button type="button" class="g-btn g-btn-sm g-btn-outline" id="gsPrintSlipBtn">Cetak A4</button>' +
      '        <button type="button" class="g-btn g-btn-sm g-btn-outline" id="gsSaveDraftBtn"' + aiLock(false) + ">Simpan Draf</button>" +
      '        <button type="button" class="g-btn g-btn-sm g-btn-emerald" id="gsReleaseSlipBtn"' + aiLock(false) + ">Sahkan &amp; Lepaskan Slip</button>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</div>";
  }

  async function runAiForQuestion(state, sub, q) {
    if (!q || q.excluded || q.aiChecked) return true;
    if (isImageOnlyAns(q)) {
      window.ETGuru.toast("Jawapan ini mengandungi lampiran gambar/lakaran sahaja. Sila semak lampiran secara manual (tiada Token ditolak).");
      return false;
    }
    if (isBlankAns(q)) {
      ensureSnapshot(sub);
      dirtySubs.add(sub);
      q.aiChecked = true;
      q.aiMarks = 0;
      q.teacherMarks = 0;
      q.aiComment = "Tiada jawapan pelajar (0 markah — 0 Token ditolak).";
      if (!q.teacherComment) q.teacherComment = "Tiada jawapan.";
      return true;
    }
    var res = await Api.aiGradeStudentQuestion({
      subject: sub.subject, question: q.question, studentAnswer: q.studentAns,
      scheme: q.scheme, maxMarks: q.maxMarks, subId: sub.id + ":" + q.id
    });
    if (!res || !res.ok) {
      window.ETGuru.toast((res && res.error) || "Gagal menjalankan semakan AI.");
      return false;
    }
    ensureSnapshot(sub);
    dirtySubs.add(sub);
    q.aiChecked = true;
    q.aiMarks = res.marks;
    q.aiComment = res.explanation || "";
    if (res.marks != null) q.teacherMarks = res.marks;
    if (!q.teacherComment) q.teacherComment = res.explanation || "";
    if (window.ETGuru && window.ETGuru.refreshWallet) await window.ETGuru.refreshWallet();
    return true;
  }

  async function saveDraftQuiet(state, active, expectedClassId) {
    if (!active || !Api.gradeSpmExamSubmission) return false;
    var t = calcSubTotals(active);
    try {
      var res = await Api.gradeSpmExamSubmission({
        p_submission_id: active.id,
        p_k2_obtained: t.k2Got,
        p_k2_total: t.k2Tot,
        p_percentage: t.pct,
        p_grade: t.grade,
        p_teacher_tp: Number(active.teacherTp || t.sugTp),
        p_overall_feedback: active.overallFeedback || "",
        p_script_json: active.scriptJson || { k1Items: [], k2Items: [] },
        p_release: active.status === "graded"
      });
      if (res && res.ok) {
        captureSnapshot(active);
        dirtySubs.delete(active);
        if (state.activeSpmSubId === active.id && (!expectedClassId || state.activeClassId === expectedClassId)) {
          state.spmDirty = false;
        }
        return true;
      }
      return false;
    } catch (_) {
      return false;
    }
  }

  function confirmDiscardIfDirty(state) {
    if (!state.spmDirty) return true;
    return window.confirm("Ada perubahan semakan belum disimpan. Teruskan tanpa simpan draf?");
  }

  function bindSpmReviewEvents(host, state) {
    var card = host.querySelector("#guruSpmReviewCard");
    if (!card) return;
    var subs = Array.isArray(state.spmSubmissions) ? state.spmSubmissions : [];
    var active = subs.find(function (s) { return s.id === state.activeSpmSubId; });
    if (!active) return;
    if (window.ETGuruDiagrams && active.fileId) window.ETGuruDiagrams.hydrateContainer(card, active.fileId);

    function syncLiveHeader() {
      var t = calcSubTotals(active);
      var k2El = card.querySelector("#gsLiveK2");
      var pctEl = card.querySelector("#gsLivePct");
      if (k2El) k2El.textContent = t.k2Got + "/" + t.k2Tot;
      if (pctEl) pctEl.textContent = t.pct + "% (" + t.grade + ")";
    }

    card.addEventListener("input", function (ev) {
      var mId = ev.target.getAttribute("data-k2-mark");
      var fbId = ev.target.getAttribute("data-k2-fb");
      var k1Id = ev.target.getAttribute("data-k1-fb");
      var script = active.scriptJson || {};
      if (mId && Array.isArray(script.k2Items)) {
        var q = script.k2Items.find(function (x) { return x.id === mId; });
        if (q) {
          ensureSnapshot(active);
          dirtySubs.add(active);
          var v = Number(ev.target.value);
          if (!isNaN(v)) q.teacherMarks = Math.min(q.maxMarks, Math.max(0, v));
          state.spmDirty = true;
          syncLiveHeader();
        }
      } else if (fbId && Array.isArray(script.k2Items)) {
        var q2 = script.k2Items.find(function (x) { return x.id === fbId; });
        if (q2) { ensureSnapshot(active); dirtySubs.add(active); q2.teacherComment = ev.target.value; state.spmDirty = true; }
      } else if (k1Id && Array.isArray(script.k1Items)) {
        var k1 = script.k1Items.find(function (x) { return x.id === k1Id; });
        if (k1) { ensureSnapshot(active); dirtySubs.add(active); k1.teacherComment = ev.target.value; state.spmDirty = true; }
      } else if (ev.target.id === "gsOverallFbInp") {
        ensureSnapshot(active);
        dirtySubs.add(active);
        active.overallFeedback = ev.target.value;
        state.spmDirty = true;
      }
    });

    card.addEventListener("change", function (ev) {
      if (ev.target && ev.target.id === "gsStudentSelect") {
        if (state.spmAiBusy) { ev.target.value = active.id; return; }
        if (!confirmDiscardIfDirty(state)) { ev.target.value = active.id; return; }
        restoreSnapshot(active);
        dirtySubs.delete(active);
        state.spmDirty = false;
        state.activeSpmSubId = ev.target.value;
        window.ETGuruGrading.renderGradingTab(state);
      }
    });

    card.addEventListener("click", async function (ev) {
      var pick = ev.target.closest("[data-spm-pick]");
      if (pick) {
        if (state.spmAiBusy) return;
        var nextId = pick.getAttribute("data-spm-pick");
        if (nextId !== active.id && !confirmDiscardIfDirty(state)) return;
        if (nextId !== active.id) {
          restoreSnapshot(active);
          dirtySubs.delete(active);
          state.spmDirty = false;
        }
        state.activeSpmSubId = nextId;
        window.ETGuruGrading.renderGradingTab(state);
        return;
      }
      if (ev.target.id === "gsPrevSubBtn" || ev.target.id === "gsNextSubBtn") {
        if (state.spmAiBusy) return;
        var curIdx = subs.findIndex(function (s) { return s.id === active.id; });
        var nextIdx = ev.target.id === "gsPrevSubBtn" ? curIdx - 1 : curIdx + 1;
        if (subs[nextIdx]) {
          if (!confirmDiscardIfDirty(state)) return;
          restoreSnapshot(active);
          dirtySubs.delete(active);
          state.spmDirty = false;
          state.activeSpmSubId = subs[nextIdx].id;
          window.ETGuruGrading.renderGradingTab(state);
        }
        return;
      }
      var slipBtn = ev.target.closest("[data-spm-slip]");
      if (slipBtn) {
        var found = subs.find(function (s) { return s.id === slipBtn.getAttribute("data-spm-slip"); });
        if (found && window.ETGuruSlipViewer) window.ETGuruSlipViewer.open(found, state, false);
        return;
      }
      if (ev.target.id === "gsToggleK1Btn") { if (state.spmAiBusy) return; k1Open = !k1Open; window.ETGuruGrading.renderGradingTab(state); return; }
      if (ev.target.id === "gsPreviewSlipBtn" && window.ETGuruSlipViewer) { window.ETGuruSlipViewer.open(active, state, false); return; }
      if (ev.target.id === "gsPrintSlipBtn" && window.ETGuruSlipViewer) { window.ETGuruSlipViewer.open(active, state, true); return; }
      var tpBtn = ev.target.closest("[data-spm-tp]");
      if (tpBtn) {
        if (state.spmAiBusy) return;
        ensureSnapshot(active);
        dirtySubs.add(active);
        active.teacherTp = Number(tpBtn.getAttribute("data-spm-tp"));
        state.spmDirty = true;
        window.ETGuruGrading.renderGradingTab(state);
        return;
      }

      var aiBtn = ev.target.closest("[data-spm-ai]");
      if (aiBtn) {
        if (state.spmAiBusy) return;
        var q = ((active.scriptJson && active.scriptJson.k2Items) || []).find(function (x) { return x.id === aiBtn.getAttribute("data-spm-ai"); });
        if (!q) return;
        if (isImageOnlyAns(q)) {
          window.ETGuru.toast("Jawapan ini mengandungi lampiran gambar/lakaran sahaja. Sila semak lampiran secara manual (tiada Token ditolak).");
          return;
        }
        var startClassId = state.activeClassId;
        state.spmAiBusy = true;
        setAiBusyDom(card, true);
        aiBtn.disabled = true;
        aiBtn.textContent = "Menyemak...";
        try {
          var okAi = await runAiForQuestion(state, active, q);
          if (okAi) {
            if (active.id === state.activeSpmSubId && startClassId === state.activeClassId) {
              state.spmDirty = true;
            }
            var saved = await saveDraftQuiet(state, active, startClassId);
            window.ETGuru.toast(saved ? "Semakan AI siap & draf auto-simpan." : "Semakan AI siap, tetapi gagal auto-simpan draf (klik Simpan Draf).");
          }
        } catch (err) {
          window.ETGuru.toast("Sambungan AI tergendala. Sila cuba semula.");
        } finally {
          state.spmAiBusy = false;
          if (active.id === state.activeSpmSubId && startClassId === state.activeClassId) {
            window.ETGuruGrading.renderGradingTab(state);
          } else {
            setAiBusyDom(document.getElementById("guruSpmReviewCard"), false);
          }
        }
        return;
      }
      if (ev.target.id === "gsRunAllAiBtn") {
        if (state.spmAiBusy) return;
        var allK2 = (active.scriptJson && active.scriptJson.k2Items) || [];
        var list = allK2.filter(function (x) { return !x.excluded && !x.aiChecked && !isImageOnlyAns(x); });
        var skippedImgCount = allK2.filter(function (x) { return !x.excluded && !x.aiChecked && isImageOnlyAns(x); }).length;
        if (!list.length) {
          if (skippedImgCount > 0) {
            window.ETGuru.toast("Soalan yang tinggal mempunyai lampiran gambar/lakaran sahaja. Sila semak lampiran secara manual.");
          }
          return;
        }
        var batchCost = list.reduce(function (s, x) { return s + estTokenCost(x); }, 0);
        if (batchCost > 0 && !window.confirm("Jalankan semakan AI untuk " + list.length + " soalan Kertas 2? Anggaran kos: " + batchCost + " Token AI.")) return;
        var startClassIdAll = state.activeClassId;
        var allBtn = ev.target;
        state.spmAiBusy = true;
        setAiBusyDom(card, true);
        allBtn.disabled = true;
        allBtn.textContent = "Menyemak...";
        try {
          var anyChecked = false;
          for (var i = 0; i < list.length; i++) {
            if (!(await runAiForQuestion(state, active, list[i]))) break;
            anyChecked = true;
          }
          if (anyChecked) {
            if (active.id === state.activeSpmSubId && startClassIdAll === state.activeClassId) {
              state.spmDirty = true;
            }
            var savedAll = await saveDraftQuiet(state, active, startClassIdAll);
            if (savedAll) {
              window.ETGuru.toast(skippedImgCount > 0
                ? "Semakan AI pukal siap & draf disimpan (lampiran gambar perlu disemak manual)."
                : "Semakan AI pukal siap & draf telah disimpan.");
            } else {
              window.ETGuru.toast("Semakan AI pukal siap, tetapi gagal auto-simpan draf (klik Simpan Draf).");
            }
          }
        } catch (err) {
          window.ETGuru.toast("Sambungan AI pukal tergendala. Sila cuba semula.");
        } finally {
          state.spmAiBusy = false;
          if (active.id === state.activeSpmSubId && startClassIdAll === state.activeClassId) {
            window.ETGuruGrading.renderGradingTab(state);
          } else {
            setAiBusyDom(document.getElementById("guruSpmReviewCard"), false);
          }
        }
        return;
      }
      if (ev.target.id === "gsSaveDraftBtn") {
        if (state.spmAiBusy) return;
        var drBtn = ev.target;
        if (drBtn.disabled) return;
        var drStartClassId = state.activeClassId;
        var origDrTxt = drBtn.textContent;
        drBtn.disabled = true;
        drBtn.textContent = "Menyimpan...";
        try {
          var tDr = calcSubTotals(active);
          var drRes = await Api.gradeSpmExamSubmission({
            p_submission_id: active.id,
            p_k2_obtained: tDr.k2Got,
            p_k2_total: tDr.k2Tot,
            p_percentage: tDr.pct,
            p_grade: tDr.grade,
            p_teacher_tp: Number(active.teacherTp || tDr.sugTp),
            p_overall_feedback: active.overallFeedback || "",
            p_script_json: active.scriptJson || { k1Items: [], k2Items: [] },
            p_release: active.status === "graded"
          });
          if (!drRes || !drRes.ok) {
            window.ETGuru.toast((drRes && drRes.error) || "Gagal menyimpan draf semakan.");
            return;
          }
          captureSnapshot(active);
          dirtySubs.delete(active);
          if (state.activeSpmSubId === active.id && state.activeClassId === drStartClassId) {
            state.spmDirty = false;
          }
          window.ETGuru.toast("Draf semakan berjaya disimpan!");
        } catch (err) {
          window.ETGuru.toast("Sambungan tergendala semasa menyimpan draf semakan.");
        } finally {
          drBtn.disabled = false;
          drBtn.textContent = origDrTxt;
        }
        return;
      }
      if (ev.target.id === "gsReleaseSlipBtn") {
        if (state.spmAiBusy) return;
        var relBtn = ev.target;
        if (relBtn.disabled) return;
        var relStartClassId = state.activeClassId;
        var origRelTxt = relBtn.textContent;
        relBtn.disabled = true;
        relBtn.textContent = "Menyimpan...";
        try {
          var t = calcSubTotals(active);
          var res = await Api.gradeSpmExamSubmission({
            p_submission_id: active.id,
            p_k2_obtained: t.k2Got,
            p_k2_total: t.k2Tot,
            p_percentage: t.pct,
            p_grade: t.grade,
            p_teacher_tp: Number(active.teacherTp || t.sugTp),
            p_overall_feedback: active.overallFeedback || "",
            p_script_json: active.scriptJson || { k1Items: [], k2Items: [] },
            p_release: true
          });
          if (!res || !res.ok) {
            window.ETGuru.toast((res && res.error) || "Gagal melepaskan slip.");
            return;
          }
          captureSnapshot(active);
          dirtySubs.delete(active);
          if (state.activeSpmSubId === active.id && state.activeClassId === relStartClassId) {
            state.spmDirty = false;
          }
          window.ETGuru.toast("Slip disahkan & dilepaskan kepada " + active.studentName + "!");
          await window.ETGuru.selectClass(state.activeClassId);
        } catch (err) {
          window.ETGuru.toast("Sambungan tergendala semasa melepaskan slip.");
        } finally {
          relBtn.disabled = false;
          relBtn.textContent = origRelTxt;
        }
      }
    });
  }

  window.ETGuruSpmReview = { renderSpmReviewSection: renderSpmReviewSection, bindSpmReviewEvents: bindSpmReviewEvents };
})();
