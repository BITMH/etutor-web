import { renderBoardDiagram } from "./board-diagrams.js";

function esc(v) {
  return String(v == null ? "" : v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function headerHtml(num, tag, title) {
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

function figureHtml(image, compact = false) {
  if (!image || !image.src) return "";
  const badge = image.badge ? `<span class="ca-story-badge">${esc(image.badge)}</span>` : "";
  const credit = image.credit ? `<figcaption class="ca-img-credit">${esc(image.credit)}</figcaption>` : "";
  return `
  <figure class="ca-story-figure${compact ? " is-compact" : ""}">
    <div class="ca-story-img-frame">
      <img class="ca-story-img" src="${esc(image.src)}" alt="${esc(image.alt || "")}" loading="lazy" />
      ${badge}
    </div>
    ${credit}
  </figure>`;
}

function mediaUrl(rel) {
  const host = typeof window !== "undefined" ? window.location.hostname : "";
  const isLocal = host === "127.0.0.1" || host === "localhost";
  const cdnBase = !isLocal && typeof window !== "undefined" ? window.CIKGU_AJAR_AUDIO_BASE_URL : "";
  return cdnBase ? `${String(cdnBase).replace(/\/+$/, "")}/${rel}` : rel;
}

function visualHtml(card, compact = false) {
  if (!card) return "";
  let out = "";
  const hasVideo = Boolean(card.video && card.video.src);
  if (hasVideo) {
    const poster = card.video.poster ? String(card.video.poster) : (card.image && card.image.src ? String(card.image.src) : "");
    out += `
  <figure class="ca-story-figure">
    <div class="ca-story-img-frame ca-video-wrap">
      <video class="ca-story-img ca-lesson-video" src="${esc(mediaUrl(card.video.src))}" poster="${esc(poster)}" controls playsinline preload="metadata"></video>
      <button type="button" class="ca-video-play-btn js-play-video" aria-label="Tonton Video">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
        <span>Tonton Video</span>
      </button>
      <span class="ca-story-badge">Video</span>
    </div>
  </figure>`;
  } else if (card.image && card.image.src) {
    out += figureHtml(card.image, Boolean(compact || card.diagramType));
  }
  if (card.diagramType) {
    const cap = card.diagramCaption ? `<figcaption class="ca-diagram-cap">${esc(card.diagramCaption)}</figcaption>` : "";
    out += `
  <figure class="ca-story-figure${compact ? " is-compact" : ""}">
    <div class="ca-diagram-box">${renderBoardDiagram(card.diagramType)}</div>
    ${cap}
  </figure>`;
  }
  return out;
}

function factsHtml(facts) {
  if (!Array.isArray(facts) || !facts.length) return "";
  const items = facts.map((f) => {
    if (typeof f === "string") return `<li>${esc(f)}</li>`;
    return `<li><strong>${esc(f.lead || "")}</strong> ${esc(f.text || "")}</li>`;
  }).join("");
  return `<ul class="ca-story-facts">${items}</ul>`;
}

function tipHtml(card) {
  if (card.mnemonic) {
    return `<div class="ca-story-tip is-mnemonic"><strong>Tip Ingat:</strong> <span>${esc(card.mnemonic)}</span></div>`;
  }
  if (card.analogy) {
    return `<div class="ca-story-tip is-analogy"><strong>Analogi Moden:</strong> <span>${esc(card.analogy)}</span></div>`;
  }
  return "";
}

function renderHookCard(num, card) {
  const objs = (card.objectives || []).map((o) => `<li>${esc(o)}</li>`).join("");
  return `
  <article class="ca-zone ca-story-card" data-zone="${num}" data-accent="${(num - 1) % 8}" id="caZone${num}">
    ${headerHtml(num, card.tag || `Kad ${num} · Set Induksi`, card.title)}
    ${visualHtml(card)}
    ${card.hook ? `<p class="ca-handwrite ca-story-hook">${esc(card.hook)}</p>` : ""}
    ${objs ? `<div class="ca-obj-list"><strong>Fokus Pembelajaran:</strong><ul>${objs}</ul></div>` : factsHtml(card.facts)}
  </article>`;
}

function renderTimelineCard(num, card) {
  const nodes = (card.events || []).map((ev) => `
    <li class="ca-tl-item">
      <span class="ca-tl-year">${esc(ev.year)}</span>
      <div class="ca-tl-body"><strong>${esc(ev.label)}</strong><span>${esc(ev.detail)}</span></div>
    </li>`).join("");
  return `
  <article class="ca-zone ca-story-card" data-zone="${num}" data-accent="${(num - 1) % 8}" id="caZone${num}">
    ${headerHtml(num, card.tag || `Kad ${num} · Garis Masa`, card.title)}
    ${visualHtml(card, true)}
    <ol class="ca-timeline-rail">${nodes}</ol>
    ${factsHtml(card.facts)}
    ${tipHtml(card)}
  </article>`;
}

function renderProfileCard(num, card) {
  const chips = (card.meta || []).map((m) => `
    <div class="ca-profile-chip"><span>${esc(m.label)}</span><strong>${esc(m.value)}</strong></div>`).join("");
  return `
  <article class="ca-zone ca-story-card" data-zone="${num}" data-accent="${(num - 1) % 8}" id="caZone${num}">
    ${headerHtml(num, card.tag || `Kad ${num} · Profil Tokoh`, card.title)}
    ${visualHtml(card)}
    ${chips ? `<div class="ca-profile-meta">${chips}</div>` : ""}
    ${factsHtml(card.facts)}
    ${tipHtml(card)}
  </article>`;
}

function renderDocumentCard(num, card) {
  const clauses = (card.clauses || []).map((cl) => `
    <div class="ca-doc-item"><strong>${esc(cl.clause)}</strong><span>${esc(cl.text)}</span></div>`).join("");
  return `
  <article class="ca-zone ca-story-card" data-zone="${num}" data-accent="${(num - 1) % 8}" id="caZone${num}">
    ${headerHtml(num, card.tag || `Kad ${num} · Dokumen Utama`, card.title)}
    ${visualHtml(card, true)}
    ${clauses ? `<div class="ca-doc-strip">${clauses}</div>` : ""}
    ${factsHtml(card.facts)}
    ${tipHtml(card)}
  </article>`;
}

function renderCheckCard(num, card, qIdx, totalCards, lessonId) {
  const opts = (card.options || []).map((opt, oIdx) => `
    <button type="button" class="ca-opt-btn js-check-opt" data-lesson="${esc(lessonId)}" data-q="${qIdx}" data-opt="${oIdx}">
      ${String.fromCharCode(65 + oIdx)}. ${esc(opt)}
    </button>`).join("");
  const nextBtn = num < totalCards
    ? `<button type="button" class="ca-next-after-check js-continue-card" data-next-card="${num + 1}" hidden>Sambung ke Kad ${num + 1} &rarr;</button>`
    : "";
  return `
  <article class="ca-zone ca-story-card" data-zone="${num}" data-accent="${(num - 1) % 8}" id="caZone${num}">
    ${headerHtml(num, card.tag || `Kad ${num} · Semak Faham`, card.title)}
    ${visualHtml(card, true)}
    <div class="ca-check-card" data-check-idx="${qIdx}">
      <strong>${esc(card.q)}</strong>
      <div>${opts}</div>
      <p class="ca-check-fb" id="caCheckFb_${qIdx}" hidden></p>
      ${nextBtn}
    </div>
  </article>`;
}

function renderSummaryCard(num, card, practiceUrl) {
  const takes = (card.takeaways || []).map((t) => `<li>${esc(t)}</li>`).join("");
  const cta = card.nextLessonId
    ? `<button type="button" class="ca-primary-btn js-next-lesson" data-next-lesson="${esc(card.nextLessonId)}">${esc(card.nextLessonLabel || "Teruskan Kelas")}</button>`
    : `<a class="ca-primary-btn" href="${esc(practiceUrl || "../")}">${esc(card.nextLessonLabel || "Latih Tubi KSSM")}</a>`;
  return `
  <article class="ca-zone ca-story-card" data-zone="${num}" data-accent="${(num - 1) % 8}" id="caZone${num}">
    ${headerHtml(num, card.tag || `Kad ${num} · Rumusan SPM`, card.title)}
    ${visualHtml(card, true)}
    <ul class="ca-takeaway-list">${takes}</ul>
    ${card.examReminder ? `<div class="ca-concept-item"><strong>Fokus SPM:</strong> <span>${esc(card.examReminder)}</span></div>` : ""}
    ${tipHtml(card)}
    <div class="ca-card-actions">${cta}</div>
  </article>`;
}

function renderCauseEffectCard(num, card) {
  const steps = (card.chain || []).map((it, i) => `
    <li class="ca-ce-item" data-step="${i}">
      <span class="ca-ce-badge">${esc(it.step)}</span>
      <p>${esc(it.text)}</p>
    </li>`).join("");
  return `
  <article class="ca-zone ca-story-card" data-zone="${num}" data-accent="${(num - 1) % 8}" id="caZone${num}">
    ${headerHtml(num, card.tag || `Kad ${num} · Sebab & Akibat`, card.title)}
    ${visualHtml(card, true)}
    <ol class="ca-ce-flow">${steps}</ol>
    ${tipHtml(card)}
  </article>`;
}

function renderComparisonCard(num, card) {
  const cols = Array.isArray(card.columns) && card.columns.length >= 2 ? card.columns : ["Perkara A", "Perkara B"];
  const rows = (card.rows || []).map((r) => `
    <tr><th>${esc(r.aspect)}</th><td>${esc(r.left)}</td><td>${esc(r.right)}</td></tr>`).join("");
  return `
  <article class="ca-zone ca-story-card" data-zone="${num}" data-accent="${(num - 1) % 8}" id="caZone${num}">
    ${headerHtml(num, card.tag || `Kad ${num} · Banding Beza`, card.title)}
    ${visualHtml(card, true)}
    <div class="ca-cmp-wrap"><table class="ca-cmp-table"><thead><tr><th>Aspek</th><th>${esc(cols[0])}</th><th>${esc(cols[1])}</th></tr></thead><tbody>${rows}</tbody></table></div>
    ${tipHtml(card)}
  </article>`;
}

function renderExamModelCard(num, card) {
  const steps = (card.steps || []).map((s) => `
    <li class="ca-exam-step">
      <span class="ca-exam-code" data-code="${esc(s.code || "F")}">${esc(s.code || "F")}</span>
      <div><strong>${esc(s.label)}</strong> <span>${esc(s.text)}</span></div>
    </li>`).join("");
  const tip = card.tip ? `<div class="ca-story-tip is-mnemonic"><strong>Tip Skor SPM:</strong> <span>${esc(card.tip)}</span></div>` : "";
  return `
  <article class="ca-zone ca-story-card" data-zone="${num}" data-accent="${(num - 1) % 8}" id="caZone${num}">
    ${headerHtml(num, card.tag || `Kad ${num} · Bengkel Kertas 2`, card.title)}
    <div class="ca-exam-q"><span>${esc(card.marks || "Kertas 2")}</span><strong>${esc(card.question)}</strong></div>
    <ol class="ca-exam-steps">${steps}</ol>
    ${tip}
  </article>`;
}

function renderVisualStoryCard(num, card) {
  return `
  <article class="ca-zone ca-story-card" data-zone="${num}" data-accent="${(num - 1) % 8}" id="caZone${num}">
    ${headerHtml(num, card.tag || `Kad ${num} · Fakta Sejarah`, card.title)}
    ${visualHtml(card)}
    ${factsHtml(card.facts)}
    ${tipHtml(card)}
  </article>`;
}

export function collectStoryChecks(lesson) {
  const checks = [];
  const cardNums = new Set();
  (lesson.cards || []).forEach((card, idx) => {
    if (card.type === "check") {
      checks.push(card);
      cardNums.add(idx + 1);
    }
  });
  return { checks, checkCardNums: cardNums };
}

export function renderStoryBoardHtml(lesson, chapterMeta) {
  const cards = lesson.cards || [];
  let qIdx = 0;
  return cards.map((card, idx) => {
    const num = idx + 1;
    if (card.type === "hook") return renderHookCard(num, card);
    if (card.type === "timeline") return renderTimelineCard(num, card);
    if (card.type === "profile") return renderProfileCard(num, card);
    if (card.type === "document") return renderDocumentCard(num, card);
    if (card.type === "cause_effect") return renderCauseEffectCard(num, card);
    if (card.type === "comparison") return renderComparisonCard(num, card);
    if (card.type === "exam_model") return renderExamModelCard(num, card);
    if (card.type === "check") return renderCheckCard(num, card, qIdx++, cards.length, lesson.id);
    if (card.type === "summary") return renderSummaryCard(num, card, chapterMeta.practiceUrl);
    return renderVisualStoryCard(num, card);
  }).join("\n");
}
