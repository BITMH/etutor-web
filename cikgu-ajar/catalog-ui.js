import { getChapterIcon } from "./chapter-icons.js";

function esc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function matchesSearch(ch, full, q) {
  if (!q) return true;
  const hay = [
    ch.subject,
    `bab ${ch.bab}`,
    `tingkatan ${ch.form}`,
    ch.title,
    ch.summary,
    ...(full.lessons || []).map((l) => `${l.code} ${l.title} ${l.shortTitle} ${l.sp}`)
  ].join(" ").toLowerCase();
  return hay.includes(q);
}

export async function renderCatalogView(gridEl, subjectEl, filterEl, searchEl, roadmapEl, catalog, loadChapter, onOpenLesson) {
  if (roadmapEl) roadmapEl.textContent = catalog.roadmapNotice || "";
  const all = catalog.chapters || [];
  const totalLessons = all.reduce((s, c) => s + Number(c.lessonCount || 0), 0);
  const formsAll = [...new Set(all.map((c) => Number(c.form)).filter(Boolean))].sort((a, b) => a - b);
  const formSpan = formsAll.length > 1 ? `T${formsAll[0]}–T${formsAll[formsAll.length - 1]}` : (formsAll.length ? `T${formsAll[0]}` : "T4–T5");
  const statCh = document.getElementById("caHeroStatChapters");
  const statLs = document.getElementById("caHeroStatLessons");
  if (statCh) statCh.textContent = `${all.length} Bab KSSM (${formSpan})`;
  if (statLs) statLs.textContent = `${totalLessons} Papan Kelas`;

  const SUBJ_ORDER = { Matematik: 0, "Matematik Tambahan": 1, Sejarah: 2, Sains: 3, Fizik: 4, Kimia: 5 };
  let activeSubject = "all";
  let activeForm = "all";
  let query = searchEl ? String(searchEl.value || "").trim().toLowerCase() : "";
  const loaded = (await Promise.all(all.map(async (ch) => ({ ch, full: await loadChapter(ch) })))).sort((a, b) => {
    const sa = SUBJ_ORDER[a.ch.subject] ?? 9;
    const sb = SUBJ_ORDER[b.ch.subject] ?? 9;
    return sa !== sb ? sa - sb : (Number(a.ch.form) - Number(b.ch.form)) || (Number(a.ch.bab) - Number(b.ch.bab));
  });

  const paintFormTabs = () => {
    if (!filterEl) return;
    const bySubj = activeSubject === "all" ? all : all.filter((c) => c.subject === activeSubject);
    const availForms = [...new Set(bySubj.map((c) => Number(c.form)).filter(Boolean))].sort((a, b) => a - b);
    if (activeForm !== "all" && !availForms.includes(Number(activeForm))) activeForm = "all";
    const tabs = [{ id: "all", label: `Semua (${bySubj.length})` }].concat(
      availForms.map((f) => ({ id: String(f), label: `Tingkatan ${f} (${bySubj.filter((c) => Number(c.form) === f).length})` }))
    );
    filterEl.innerHTML = tabs.map((t) =>
      `<button type="button" role="tab" class="ca-form-tab${t.id === activeForm ? " is-active" : ""}" data-form="${t.id}" aria-selected="${t.id === activeForm}">${esc(t.label)}</button>`
    ).join("");
    filterEl.querySelectorAll(".ca-form-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeForm = btn.getAttribute("data-form") || "all";
        paintFormTabs();
        paintCards();
      });
    });
  };

  const paintCards = () => {
    const visible = loaded.filter(({ ch, full }) => {
      const subjOk = activeSubject === "all" || ch.subject === activeSubject;
      const formOk = activeForm === "all" || String(ch.form) === activeForm;
      return subjOk && formOk && matchesSearch(ch, full, query);
    });

    if (!visible.length) {
      gridEl.innerHTML = `<div class="ca-empty-catalog"><strong>Tiada bab sepadan dengan "${esc(query)}"</strong><p>Cuba kata kunci lain seperti Fungsi, Matriks, Pembezaan, Vektor atau Warisan Negara Bangsa.</p></div>`;
      return;
    }

    gridEl.innerHTML = visible.map(({ ch, full }, idx) => {
      const subBtns = (full.lessons || []).map((l) => `
        <button type="button" class="ca-subtopic-btn js-open-lesson" data-chapter="${esc(ch.chapterId)}" data-lesson="${esc(l.id)}">
          <strong>${esc(l.code)} · ${esc(l.shortTitle)}</strong>
          <span>${esc(l.pages)} · ${esc(l.sp)} · ~${l.durationMin} min</span>
        </button>`).join("");
      const iconSvg = getChapterIcon(ch.chapterId);
      const badgeCls = ch.subject === "Sejarah"
        ? " is-heritage"
        : (ch.subject === "Sains"
          ? " is-emerald"
          : (ch.subject === "Fizik"
            ? " is-violet"
            : (ch.subject === "Kimia"
              ? " is-amber"
              : (ch.subject === "Matematik Tambahan" ? " is-amber" : (Number(ch.form) === 5 ? " is-violet" : "")))));
      const cu = window.etutorContentUnlock;
      const costBadge = cu ? cu.getBadgeLabel("cikgu_ajar", ch.chapterId, ch.bab) : (Number(ch.bab) <= 3 ? "Percuma (Bab 1–3)" : "0 Token • Percuma");
      const costCls = (cu && cu.getCost("cikgu_ajar", ch.chapterId, ch.bab) > 0 && !cu.isUnlocked("cikgu_ajar", ch.chapterId, ch.bab)) ? " is-amber" : " is-emerald";
      return `
      <article class="ca-chapter-card" data-accent="${idx % 6}">
        <div class="ca-card-media" aria-hidden="true"><img class="ca-card-bg-img" src="images/chapters/${esc(ch.chapterId)}.webp" alt="" loading="lazy" /></div>
        <div class="ca-chapter-badges">
          <span class="ca-pill${badgeCls}">Tingkatan ${ch.form} · ${esc(ch.subject)}</span>
          <span class="ca-pill is-emerald">${ch.lessonCount} Kelas</span>
          <span class="ca-pill${costCls}">${esc(costBadge)}</span>
          ${ch.audioPending ? '<span class="ca-pill is-amber">Mod Baca</span>' : ""}
        </div>
        <div class="ca-card-head-row">
          <span class="ca-bab-icon" aria-hidden="true">${iconSvg}</span>
          <h2>Bab ${ch.bab}: ${esc(ch.title)}</h2>
        </div>
        <p>${esc(ch.summary)}</p>
        <div class="ca-subtopic-list">${subBtns}</div>
        <div class="ca-card-actions">
          <button type="button" class="ca-primary-btn js-open-lesson" data-chapter="${esc(ch.chapterId)}" data-lesson="${esc(full.lessons[0].id)}">Mula Kelas Dari ${esc(full.lessons[0].code)}</button>
        </div>
      </article>`;
    }).join("\n");

    gridEl.querySelectorAll(".js-open-lesson").forEach((b) => {
      b.addEventListener("click", () => onOpenLesson(b.getAttribute("data-chapter"), b.getAttribute("data-lesson")));
    });
  };

  if (subjectEl) {
    const subjCounts = new Map();
    all.forEach((c) => subjCounts.set(c.subject, (subjCounts.get(c.subject) || 0) + 1));
    const sTabs = [{ id: "all", label: `Semua Subjek (${all.length})` }];
    ["Matematik", "Matematik Tambahan", "Sejarah"].forEach((s) => {
      if (subjCounts.has(s)) sTabs.push({ id: s, label: `${s} (${subjCounts.get(s)})` });
    });
    subjCounts.forEach((cnt, s) => {
      if (!["Matematik", "Matematik Tambahan", "Sejarah"].includes(s)) sTabs.push({ id: s, label: `${s} (${cnt})` });
    });
    subjectEl.innerHTML = sTabs.map((t) =>
      `<button type="button" role="tab" class="ca-subj-tab${t.id === activeSubject ? " is-active" : ""}" data-subject="${esc(t.id)}" aria-selected="${t.id === activeSubject}">${esc(t.label)}</button>`
    ).join("");
    subjectEl.querySelectorAll(".ca-subj-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSubject = btn.getAttribute("data-subject") || "all";
        subjectEl.querySelectorAll(".ca-subj-tab").forEach((b) => {
          const on = b.getAttribute("data-subject") === activeSubject;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", String(on));
        });
        paintFormTabs();
        paintCards();
      });
    });
  }

  if (searchEl) {
    searchEl.oninput = () => {
      query = String(searchEl.value || "").trim().toLowerCase();
      paintCards();
    };
  }

  paintFormTabs();
  paintCards();
}
