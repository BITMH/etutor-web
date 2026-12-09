import { renderBoardDiagram } from "./board-diagrams.js";
import { renderStoryBoardHtml, collectStoryChecks } from "./board-story-cards.js";

function esc(v) {
  return String(v == null ? "" : v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cardHeaderHtml(num, tag, title) {
  return `
  <div class="ca-zone-head">
    <div class="ca-zone-badge-wrap">
      <span class="ca-zone-num">${num}</span>
      <div>
        <span class="ca-zone-tag">${esc(tag)}</span>
        <h2 class="ca-zone-title">${esc(title)}</h2>
      </div>
    </div>
    <div class="ca-zone-actions">
      <button type="button" class="ca-mini-btn js-play-zone" data-zone="${num}">Dengar</button>
      <button type="button" class="ca-mini-btn js-ask-zone" data-zone="${num}">Tanya AI</button>
    </div>
  </div>`;
}

function renderCard1(z1) {
  const objs = (z1.objectives || []).map((o) => `<li>${esc(o)}</li>`).join("");
  const videoHtml = z1.video && z1.video.src
    ? `<div class="ca-video-slot"><strong>Video Penerangan Guru:</strong><video controls preload="metadata" src="${esc(z1.video.src)}"></video></div>`
    : "";
  return `
  <article class="ca-zone" data-zone="1" id="caZone1">
    ${cardHeaderHtml(1, "Kad 1 · Set Induksi & Objektif", z1.title)}
    <p class="ca-handwrite">${esc(z1.hook)}</p>
    <div class="ca-obj-list"><strong>Objektif Buku Teks:</strong><ul>${objs}</ul></div>
    ${videoHtml}
  </article>`;
}

function renderCard2(z2) {
  return `
  <article class="ca-zone" data-zone="2" id="caZone2">
    ${cardHeaderHtml(2, "Kad 2 · Rajah & Rumus", z2.title)}
    <div class="ca-formula-box">${esc(z2.formulaBox)}</div>
    <div class="ca-diagram-box">
      ${renderBoardDiagram(z2.diagramType)}
      <p class="ca-diagram-cap">${esc(z2.diagramCaption)}</p>
    </div>
  </article>`;
}

function renderCard3(z2) {
  const concepts = (z2.concepts || []).map((c) => `
    <div class="ca-concept-item">
      <strong>${esc(c.term)}</strong>
      <span>${esc(c.desc)}</span>
    </div>`).join("");
  return `
  <article class="ca-zone" data-zone="3" id="caZone3">
    ${cardHeaderHtml(3, "Kad 3 · Konsep Teras", "Pecahan Konsep Penting Buku Teks")}
    <div class="ca-concept-grid">${concepts}</div>
  </article>`;
}

function renderExampleCard(cardNum, ex, exIdx) {
  const stepsHtml = (ex.steps || []).map((st, sIdx) => `
    <div class="ca-step-item${sIdx > 0 ? " is-hidden" : ""}" data-ex="${exIdx}" data-step="${sIdx}">
      <strong>${esc(st.label)}</strong>
      <div class="ca-step-math">${esc(st.math)}</div>
      <small>${esc(st.note)}</small>
    </div>`).join("");
  return `
  <article class="ca-zone" data-zone="${cardNum}" id="caZone${cardNum}">
    ${cardHeaderHtml(cardNum, `Kad ${cardNum} · Contoh Kerja ${exIdx + 1}`, ex.title)}
    <div class="ca-example-card" data-ex-card="${exIdx}">
      <p>${esc(ex.problem)}</p>
      <div class="ca-steps-wrap">${stepsHtml}</div>
      <div class="ca-card-actions">
        <button type="button" class="ca-mini-btn js-reveal-step" data-ex="${exIdx}">Tunjuk Langkah Seterusnya</button>
        <span class="ca-pill is-emerald">Jawapan: ${esc(ex.answer)}</span>
      </div>
    </div>
  </article>`;
}

function renderCheckCard(cardNum, chk, qIdx, lessonId) {
  const opts = (chk.options || []).map((opt, oIdx) => `
    <button type="button" class="ca-opt-btn js-check-opt" data-lesson="${esc(lessonId)}" data-q="${qIdx}" data-opt="${oIdx}">
      ${String.fromCharCode(65 + oIdx)}. ${esc(opt)}
    </button>`).join("");
  return `
  <article class="ca-zone" data-zone="${cardNum}" id="caZone${cardNum}">
    ${cardHeaderHtml(cardNum, `Kad ${cardNum} · Semak Faham ${qIdx + 1}`, `Soalan Uji Diri ${qIdx + 1}`)}
    <div class="ca-check-card" data-check-idx="${qIdx}">
      <strong>${esc(chk.q)}</strong>
      <div>${opts}</div>
      <p class="ca-check-fb" id="caCheckFb_${qIdx}" hidden></p>
      <button type="button" class="ca-next-after-check js-continue-card" data-next-card="${cardNum + 1}" hidden>Sambung ke Kad ${cardNum + 1} &rarr;</button>
    </div>
  </article>`;
}

function renderCard8(z5, practiceUrl) {
  const takes = (z5.takeaways || []).map((t) => `<li>${esc(t)}</li>`).join("");
  const ctaHtml = z5.nextLessonId
    ? `<button type="button" class="ca-primary-btn js-next-lesson" data-next-lesson="${esc(z5.nextLessonId)}">${esc(z5.nextLessonLabel)}</button>`
    : `<a class="ca-primary-btn" href="${esc(practiceUrl || "../kssm/tingkatan-4/matematik/bab-1/")}">${esc(z5.nextLessonLabel)}</a>`;
  return `
  <article class="ca-zone" data-zone="8" id="caZone8">
    ${cardHeaderHtml(8, "Kad 8 · Rumusan & Sambung", z5.title)}
    <ul class="ca-takeaway-list">${takes}</ul>
    <div class="ca-concept-item"><strong>Peringatan SPM:</strong> <span>${esc(z5.examReminder)}</span></div>
    <div class="ca-card-actions">${ctaHtml}</div>
  </article>`;
}

export function renderCreativeBoard(canvasEl, lesson, chapterMeta, callbacks) {
  const isStory = Array.isArray(lesson.cards) && lesson.cards.length > 0;
  let checksList = [];
  let checkCardNums = new Set([6, 7]);
  let totalCards = 8;

  if (isStory) {
    canvasEl.innerHTML = renderStoryBoardHtml(lesson, chapterMeta);
    const info = collectStoryChecks(lesson);
    checksList = info.checks;
    checkCardNums = info.checkCardNums;
    totalCards = lesson.cards.length;
  } else {
    const zs = lesson.zones;
    const ex0 = zs.z3.examples[0];
    const ex1 = zs.z3.examples[1];
    checksList = zs.z4.checks || [];
    canvasEl.innerHTML = [
      renderCard1(zs.z1),
      renderCard2(zs.z2),
      renderCard3(zs.z2),
      renderExampleCard(4, ex0, 0),
      renderExampleCard(5, ex1, 1),
      renderCheckCard(6, checksList[0], 0, lesson.id),
      renderCheckCard(7, checksList[1], 1, lesson.id),
      renderCard8(zs.z5, chapterMeta.practiceUrl)
    ].join("\n");
  }

  const revealed = {};
  canvasEl.querySelectorAll(".js-reveal-step").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const exIdx = btn.getAttribute("data-ex");
      const items = canvasEl.querySelectorAll(`.ca-step-item[data-ex="${exIdx}"]`);
      const nextCount = (revealed[exIdx] || 1) + 1;
      revealed[exIdx] = Math.min(items.length, nextCount);
      items.forEach((el, idx) => { if (idx < revealed[exIdx]) el.classList.remove("is-hidden"); });
      if (revealed[exIdx] >= items.length) btn.textContent = "Semua Langkah Terpapar";
      if (callbacks && callbacks.onCardSizeChange) callbacks.onCardSizeChange();
    });
  });

  canvasEl.querySelectorAll(".js-check-opt").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const qIdx = Number(btn.getAttribute("data-q"));
      const oIdx = Number(btn.getAttribute("data-opt"));
      const chk = checksList[qIdx];
      if (!chk) return;
      const card = btn.closest(".ca-check-card");
      card.querySelectorAll(".ca-opt-btn").forEach((b, idx) => {
        b.classList.remove("is-correct", "is-wrong");
        if (idx === chk.answer) b.classList.add("is-correct");
        else if (idx === oIdx) b.classList.add("is-wrong");
      });
      const fb = card.querySelector(`#caCheckFb_${qIdx}`);
      const nextBtn = card.querySelector(".js-continue-card");
      const zoneEl = btn.closest(".ca-zone");
      const cardNum = zoneEl ? Number(zoneEl.getAttribute("data-zone")) : 6 + qIdx;
      if (fb) {
        const ok = oIdx === chk.answer;
        fb.hidden = false;
        fb.classList.toggle("is-wrong", !ok);
        fb.textContent = (ok ? "Tepat! (+10 XP) " : "Kurang tepat. ") + chk.explanation;
        if (nextBtn) nextBtn.hidden = false;
        if (ok && callbacks && callbacks.onCorrectAnswer) callbacks.onCorrectAnswer(lesson.id, qIdx);
        if (callbacks && callbacks.onQuestionAnswered) callbacks.onQuestionAnswered(lesson.id, cardNum, qIdx, ok);
        if (callbacks && callbacks.onCardSizeChange) callbacks.onCardSizeChange();
      }
    });
  });

  canvasEl.querySelectorAll(".js-continue-card").forEach((b) => {
    b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (callbacks && callbacks.onContinueCard) callbacks.onContinueCard(Number(b.getAttribute("data-next-card")));
    });
  });

  canvasEl.querySelectorAll(".js-play-zone").forEach((b) => {
    b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (callbacks && callbacks.onPlayZone) callbacks.onPlayZone(Number(b.getAttribute("data-zone")));
    });
  });
  canvasEl.querySelectorAll(".js-ask-zone").forEach((b) => {
    b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (callbacks && callbacks.onAskZone) callbacks.onAskZone(Number(b.getAttribute("data-zone")));
    });
  });
  canvasEl.querySelectorAll(".js-next-lesson").forEach((b) => {
    b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (callbacks && callbacks.onOpenLesson) callbacks.onOpenLesson(b.getAttribute("data-next-lesson"));
    });
  });

  canvasEl.querySelectorAll(".ca-zone").forEach((cardEl) => {
    cardEl.addEventListener("click", (ev) => {
      const zNum = Number(cardEl.getAttribute("data-zone"));
      if (!cardEl.classList.contains("is-focused")) {
        if (callbacks && callbacks.onCardClick) callbacks.onCardClick(zNum);
        return;
      }
      if (ev.target.closest("button, a, input, video")) return;
    });
  });

  return { totalCards, checkCardNums };
}
