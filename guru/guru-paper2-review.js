(function () {
  var R = window.ETGuruRubric;
  var Api = window.ETGuruApi;

  function isGradedStatus(status) {
    return status === "graded_teacher" || status === "graded";
  }

  function renderPaper2Item(item) {
    var selTp = Number(item.awardedTp || item.targetTp || 0);
    var tpButtons = [1, 2, 3, 4, 5, 6].map(function (tp) {
      var cls = tp === selTp ? "g-tp-btn is-active" : "g-tp-btn";
      return '<button type="button" class="' + cls + '" data-p2-tp-btn="' + tp + '">TP' + tp + "</button>";
    }).join("");

    var imgHtml = (item.answerImageData && /^data:image\/(?:png|jpeg|jpg|webp);base64,/i.test(String(item.answerImageData)))
      ? '<div class="g-p2-img-wrap"><img class="g-p2-img" src="' + R.esc(item.answerImageData) + '" alt="Jawapan bergambar pelajar"></div>'
      : "";

    var statusCls = isGradedStatus(item.status) ? "g-pill g-pill-green" : "g-pill g-pill-amber";
    var statusTxt = isGradedStatus(item.status) ? "Sudah Disemak" : "Menunggu Semakan";
    var metaTxt = "Tingkatan " + R.esc(item.formNum || "") + " - Bab " + R.esc(item.bab || "") + " - " + R.esc(item.questionLabel || "Kertas 2");
    var schemeHtml = item.schemeText
      ? '<details class="g-p2-scheme"><summary>Skema &amp; Panduan Pemarkahan (Guru Sahaja)</summary><p>' + R.esc(item.schemeText) + "</p></details>"
      : "";

    return '<article class="g-p2-item" data-p2-id="' + R.esc(item.id) + '" data-p2-tp="' + selTp + '">' +
      '  <div class="g-row-between">' +
      '    <div><strong>' + R.esc(item.studentName || "Pelajar") + '</strong> <span class="g-muted">(' + metaTxt + ")</span></div>" +
      '    <span class="' + statusCls + '">' + statusTxt + "</span>" +
      "  </div>" +
      '  <div class="g-p2-q"><strong>Soalan:</strong> ' + R.esc(item.questionText || "") + "</div>" +
      '  <div class="g-p2-ans"><strong>Jawapan Pelajar:</strong><p>' + R.esc(item.answerText || "(Tiada teks — rujuk gambar lampiran)") + "</p>" + imgHtml + "</div>" +
      schemeHtml +
      '  <div class="g-p2-grade-row">' +
      '    <div class="g-tp-picker" data-p2-tp-group>' + tpButtons + "</div>" +
      '    <label class="g-p2-mark-lbl"><span>Markah</span><input type="number" class="g-input g-input-sm g-p2-score-inp" min="0" max="' + R.esc(item.maxMarks || 20) + '" value="' + (item.awardedScore != null ? R.esc(item.awardedScore) : "") + '" placeholder="/ ' + R.esc(item.maxMarks || 10) + '"></label>' +
      '    <input type="text" class="g-input g-input-sm g-p2-fb-inp" value="' + R.esc(item.teacherFeedback || "") + '" placeholder="Komen / panduan pembetulan guru...">' +
      '    <button type="button" class="g-btn g-btn-primary g-btn-sm g-p2-save-btn">Sahkan Semakan</button>' +
      "  </div>" +
      "</article>";
  }

  function renderPaper2Section(state) {
    if (!state.activeClassId) return "";
    var subs = Array.isArray(state.paper2Submissions) ? state.paper2Submissions : [];
    var pendingCount = subs.filter(function (s) { return !isGradedStatus(s.status); }).length;
    var badgeHtml = subs.length
      ? '<span class="g-pill ' + (pendingCount ? "g-pill-amber" : "g-pill-green") + '">' + pendingCount + " Menunggu / " + subs.length + " Jumlah</span>"
      : "";
    var bodyHtml = subs.length
      ? '<div class="g-p2-list">' + subs.map(renderPaper2Item).join("") + "</div>"
      : '<p class="g-muted">Belum ada jawapan Kertas 2 yang dihantar terus oleh pelajar bagi kelas ini. Pelajar boleh menekan butang <strong>Hantar ke Guru Kelas</strong> pada mana-mana soalan Kertas 2.</p>';

    return '<div class="g-card g-stack">' +
      '  <div class="g-row-between">' +
      '    <div><span class="g-eyebrow">Penilai Guru Kelas • Kertas 2 KSSM</span><h2>Semakan Jawapan Kertas 2 Pelajar</h2></div>' +
      badgeHtml +
      "  </div>" +
      bodyHtml +
      "</div>";
  }

  function bindPaper2Events(host, state) {
    host.querySelectorAll("[data-p2-tp-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var card = btn.closest("[data-p2-id]");
        if (!card) return;
        var tp = Number(btn.getAttribute("data-p2-tp-btn") || 0);
        card.setAttribute("data-p2-tp", String(tp));
        card.querySelectorAll("[data-p2-tp-btn]").forEach(function (other) {
          other.classList.toggle("is-active", other === btn);
        });
      });
    });

    host.querySelectorAll(".g-p2-save-btn").forEach(function (saveBtn) {
      saveBtn.addEventListener("click", async function () {
        var card = saveBtn.closest("[data-p2-id]");
        if (!card || !Api.gradePaper2Submission) return;
        var subId = card.getAttribute("data-p2-id");
        var tp = Number(card.getAttribute("data-p2-tp") || 0) || null;
        var scoreInp = card.querySelector(".g-p2-score-inp");
        if (scoreInp && scoreInp.validity && scoreInp.validity.badInput) {
          return window.ETGuru.toast("Format markah tidak sah.");
        }
        var scoreRaw = scoreInp ? String(scoreInp.value || "").trim() : "";
        var maxM = Number((scoreInp && scoreInp.getAttribute("max")) || 100);
        var parsedScore = scoreRaw !== "" ? Number(scoreRaw) : null;
        if (parsedScore !== null && (isNaN(parsedScore) || parsedScore < 0 || parsedScore > maxM)) {
          return window.ETGuru.toast("Markah mesti antara 0 hingga " + maxM + ".");
        }
        if (parsedScore === null && !tp) {
          return window.ETGuru.toast("Sila masukkan markah atau pilih Tahap Penguasaan (TP1–TP6).");
        }
        var feedback = ((card.querySelector(".g-p2-fb-inp") || {}).value || "").trim();
        var origText = saveBtn.textContent;
        saveBtn.disabled = true;
        saveBtn.textContent = "Menyimpan...";
        try {
          var res = await Api.gradePaper2Submission({
            p_submission_id: subId,
            p_score: parsedScore,
            p_tp: tp,
            p_feedback: feedback
          });
          if (res && res.ok) {
            window.ETGuru.toast("Semakan Kertas 2 berjaya disahkan.");
            await window.ETGuru.selectClass(state.activeClassId);
          } else {
            window.ETGuru.toast((res && res.error) || "Gagal menyimpan semakan Kertas 2.");
          }
        } catch (err) {
          window.ETGuru.toast((err && err.message) || "Ralat rangkaian semasa menyimpan atau memuat semula semakan Kertas 2.");
        } finally {
          saveBtn.disabled = false;
          saveBtn.textContent = origText;
        }
      });
    });
  }

  window.ETGuruPaper2 = { renderPaper2Section: renderPaper2Section, bindPaper2Events: bindPaper2Events };
})();
