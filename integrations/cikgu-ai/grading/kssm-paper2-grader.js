/**
 * public-web/integrations/cikgu-ai/grading/kssm-paper2-grader.js
 * Kotak jawapan terus (teks atau gambar), rubrik TP1-TP6 & semakan Cikgu AI untuk soalan Kertas 2 KSSM.
 */

import { CikguFailoverClient } from "../api/failover-client.js";
import { loadDailyTokenState } from "../config.js";
import { compressDesktopImageFile } from "../ui/snap-photo-helper.js";
import { renderSpmMarkdown } from "../ui/markdown-spm.js";
import { parseAiAwardedScore } from "./paper2-bridge.js";
import { initTeacherReviewContext, submitCardToTeacher } from "./kssm-paper2-teacher.js?v=2";

const MAX_B64_CHARS = 245000;
const TP_STORAGE_KEY = "etutor_kssm_tp_v1";
const client = new CikguFailoverClient();

function loadTpStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(TP_STORAGE_KEY) || "{}") || {};
    if (!raw.chapters || typeof raw.chapters !== "object") raw.chapters = {};
    return raw;
  } catch {
    return { chapters: {} };
  }
}

function recordTpAchievement(chapKey, tpLevel) {
  const lvl = Number(tpLevel);
  if (!chapKey || lvl < 1 || lvl > 6) return;
  const st = loadTpStore();
  const prev = st.chapters[chapKey] && typeof st.chapters[chapKey] === "object" ? st.chapters[chapKey] : { levels: {}, maxTp: 0 };
  const levels = prev.levels && typeof prev.levels === "object" ? { ...prev.levels } : {};
  levels[String(lvl)] = true;
  const maxTp = Object.keys(levels).reduce((mx, k) => (levels[k] ? Math.max(mx, Number(k) || 0) : mx), 0);
  st.chapters[chapKey] = { levels, maxTp, updatedMs: Date.now() };
  try { localStorage.setItem(TP_STORAGE_KEY, JSON.stringify(st)); } catch {}
}

function syncTpBarDom() {
  const bar = document.getElementById("kssmTpBar");
  if (!bar) return;
  const chapKey = bar.getAttribute("data-tp-chapter") || "";
  const st = loadTpStore();
  const rec = (st.chapters && st.chapters[chapKey]) || null;
  const levels = (rec && rec.levels) || {};
  bar.querySelectorAll("[data-tp-step]").forEach((el) => {
    const step = el.getAttribute("data-tp-step") || "";
    el.classList.toggle("is-done", Boolean(levels[step]));
  });
  const achievedEl = document.getElementById("kssmTpAchieved");
  if (achievedEl) {
    const maxTp = rec ? Number(rec.maxTp) || 0 : 0;
    achievedEl.textContent = maxTp > 0 ? `Tahap Penguasaan Dicapai: TP ${maxTp}` : "Tahap Penguasaan Dicapai: Belum Dinilai";
    achievedEl.classList.toggle("is-ready", maxTp > 0);
  }
}

function resizeDataUrl(dataUrl, maxSide, quality) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = () => reject(new Error("Gagal mengecilkan gambar."));
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
      const w = Math.max(1, Math.round((img.width || 1) * scale));
      const h = Math.max(1, Math.round((img.height || 1) * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      const outUrl = canvas.toDataURL("image/jpeg", quality);
      resolve({ dataUrl: outUrl, base64: outUrl.split(",")[1] || "", mime: "image/jpeg" });
    };
    img.src = dataUrl;
  });
}

async function compressImageUnderLimit(file) {
  let out = await compressDesktopImageFile(file);
  if (out.base64.length > MAX_B64_CHARS) out = { ...out, ...(await resizeDataUrl(out.dataUrl, 960, 0.65)) };
  if (out.base64.length > MAX_B64_CHARS) out = { ...out, ...(await resizeDataUrl(out.dataUrl, 760, 0.55)) };
  if (out.base64.length > MAX_B64_CHARS) throw new Error("Saiz gambar masih melebihi had. Sila ambil gambar lebih dekat.");
  return out;
}

function escapePlain(raw) {
  return String(raw || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function bindPaper2Card(card) {
  const grader = card.querySelector(".kssm-p2-grader");
  if (!grader) return;

  const textarea = card.querySelector(".kssm-p2-textarea");
  const fileInput = card.querySelector(".kssm-p2-file-input");
  const uploadBtn = card.querySelector(".kssm-p2-upload-btn");
  const submitBtn = card.querySelector(".kssm-p2-submit-btn");
  const teacherBtn = card.querySelector(".kssm-p2-teacher-btn");
  const previewBox = card.querySelector(".kssm-p2-img-preview");
  const thumbEl = card.querySelector(".kssm-p2-img-thumb");
  const imgNameEl = card.querySelector(".kssm-p2-img-name");
  const rmImgBtn = card.querySelector(".kssm-p2-img-rm");
  const aiBox = card.querySelector(".kssm-p2-ai-box");
  const aiTitleEl = card.querySelector(".kssm-p2-ai-title");
  const aiScoreEl = card.querySelector(".kssm-p2-ai-score");
  const aiBodyEl = card.querySelector(".kssm-p2-ai-body");
  let pendingImg = null;

  const syncPreview = () => {
    if (!previewBox || !thumbEl || !imgNameEl) return;
    if (pendingImg && pendingImg.dataUrl) {
      thumbEl.src = pendingImg.dataUrl;
      imgNameEl.textContent = pendingImg.name || "jawapan_pelajar.jpg";
      previewBox.hidden = false;
    } else {
      thumbEl.removeAttribute("src");
      previewBox.hidden = true;
    }
  };

  const clearImage = () => {
    pendingImg = null;
    if (fileInput) fileInput.value = "";
    syncPreview();
  };

  const showError = (msg) => {
    if (!aiBox || !aiBodyEl) return;
    aiBox.hidden = false;
    if (aiScoreEl) aiScoreEl.hidden = true;
    aiBodyEl.innerHTML = `<p class="kssm-p2-ai-err">${escapePlain(msg)}</p>`;
  };

  const handleFile = async (file) => {
    if (!file || !String(file.type || "").startsWith("image/")) return;
    try {
      pendingImg = await compressImageUnderLimit(file);
      syncPreview();
    } catch (err) {
      showError((err && err.message) || "Gagal memproses gambar.");
    }
  };

  if (uploadBtn && fileInput) uploadBtn.addEventListener("click", () => fileInput.click());
  if (fileInput) {
    fileInput.addEventListener("change", () => {
      const f = fileInput.files && fileInput.files[0];
      if (f) void handleFile(f);
    });
  }
  if (rmImgBtn) rmImgBtn.addEventListener("click", clearImage);

  if (textarea) {
    textarea.addEventListener("paste", (ev) => {
      const items = ev.clipboardData && ev.clipboardData.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.startsWith("image/")) {
          const f = items[i].getAsFile();
          if (f) { ev.preventDefault(); void handleFile(f); break; }
        }
      }
    });
  }

  grader.addEventListener("dragover", (ev) => {
    if (ev.dataTransfer && Array.from(ev.dataTransfer.types || []).includes("Files")) ev.preventDefault();
  });
  grader.addEventListener("drop", (ev) => {
    const f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
    if (f && String(f.type || "").startsWith("image/")) { ev.preventDefault(); void handleFile(f); }
  });

  if (submitBtn) {
    submitBtn.addEventListener("click", async () => {
      if (submitBtn.disabled || (teacherBtn && teacherBtn.disabled)) return;
      const typed = (textarea ? textarea.value : "").trim();
      const hasImg = Boolean(pendingImg && pendingImg.base64);
      if (typed.length < 2 && !hasImg) {
        showError("Sila tulis jawapan atau muat naik gambar jawapan anda dahulu.");
        if (textarea) textarea.focus();
        return;
      }

      const maxMarks = Math.max(1, Math.min(100, Math.round(Number(card.dataset.p2Marks) || 4)));
      const needTok = hasImg ? 3 : (maxMarks >= 15 ? 3 : (maxMarks >= 5 ? 2 : 1));
      const curTok = loadDailyTokenState();
      if (curTok.remaining < needTok) {
        showError(`Baki had semakan AI tidak mencukupi (${curTok.remaining} baki, perlukan ${needTok}). Anda boleh klik 'Hantar ke Guru Kelas' untuk semakan guru anda.`);
        return;
      }

      const tpLevel = Number(card.dataset.p2Tp) || 0;
      const tpDesc = String(card.dataset.p2TpDesc || "").trim();
      const tpPrefix = tpLevel > 0 ? `Tahap Penguasaan TP${tpLevel}${tpDesc ? ` (${tpDesc})` : ""}. ` : "";
      const schemePayload = `${tpPrefix}${card.dataset.p2Scheme || ""}`.slice(0, 4500);
      const chapKey = String(card.dataset.p2Subid || "").replace(/-p2-\d+$/, "");

      submitBtn.disabled = true;
      if (teacherBtn) teacherBtn.disabled = true;
      const origLabel = submitBtn.innerHTML;
      submitBtn.textContent = "Menyemak...";
      if (aiBox) aiBox.hidden = false;
      if (aiTitleEl) aiTitleEl.textContent = "Semakan Cikgu AI";
      if (aiScoreEl) { aiScoreEl.hidden = true; aiScoreEl.className = "kssm-p2-ai-score"; }
      if (aiBodyEl) aiBodyEl.innerHTML = "<p class=\"cikgu-ai-p\">Menghantar jawapan kepada Cikgu AI &amp; memadankan rubrik KSSM...</p>";

      let accText = "";
      try {
        await client.streamSemak(
          {
            subjek: card.dataset.p2Subject || "auto",
            mod: hasImg ? "semak_gambar" : "semak_pantask2",
            sub_id: (card.dataset.p2Subid || "").slice(0, 120),
            soalan: (card.dataset.p2Question || "").slice(0, 5500),
            jawapan_pelajar: (typed || "(Jawapan tulisan tangan dilampirkan melalui gambar)").slice(0, 7500),
            skema_rasmi: schemePayload,
            imej_base64: hasImg ? pendingImg.base64.slice(0, 255000) : "",
            imej_mime: hasImg ? (pendingImg.mime || "image/jpeg") : "image/jpeg",
            sesi_sudah_sapa: true,
            markah_penuh: maxMarks,
            max_tokens: 4096
          },
          {
            onFailover: (msg) => {
              if (!accText && aiBodyEl) aiBodyEl.innerHTML = `<p class="cikgu-ai-p">${escapePlain(msg)}</p>`;
            },
            onToken: (tok) => {
              accText += tok;
              if (aiBodyEl) aiBodyEl.innerHTML = renderSpmMarkdown(accText);
              const sc = parseAiAwardedScore(accText, maxMarks);
              if (sc !== null && aiScoreEl) {
                aiScoreEl.textContent = `${sc} / ${maxMarks} Markah`;
                aiScoreEl.hidden = false;
              }
            }
          }
        );
        if (!accText && aiBodyEl) {
          showError("Tiada jawapan diterima daripada pelayan AI. Anda boleh hantar kepada Guru Kelas atau cuba semula.");
        } else if (tpLevel > 0) {
          const finalScore = parseAiAwardedScore(accText, maxMarks);
          if (finalScore !== null && finalScore >= Math.ceil(maxMarks * 0.6)) {
            recordTpAchievement(chapKey, tpLevel);
            syncTpBarDom();
          }
        }
      } catch (err) {
        const msg = (err && err.message) || "Ralat menyambung ke Cikgu AI.";
        showError(`${msg} (Anda juga boleh klik 'Hantar ke Guru Kelas').`);
      } finally {
        submitBtn.disabled = false;
        if (teacherBtn) teacherBtn.disabled = false;
        submitBtn.innerHTML = origLabel;
      }
    });
  }

  if (teacherBtn) {
    teacherBtn.addEventListener("click", async () => {
      if (teacherBtn.disabled || (submitBtn && submitBtn.disabled)) return;
      const typed = (textarea ? textarea.value : "").trim();
      teacherBtn.disabled = true;
      if (submitBtn) submitBtn.disabled = true;
      try {
        await submitCardToTeacher({ card, typed, pendingImg, teacherBtn, aiBox, aiTitleEl, aiScoreEl, aiBodyEl, textarea, showError });
      } finally {
        teacherBtn.disabled = false;
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
}

function initKssmPaper2Graders() {
  syncTpBarDom();
  document.querySelectorAll(".kssm-p2-card[data-p2-idx]").forEach(bindPaper2Card);
  const bar = document.getElementById("kssmTpBar");
  const chapKey = (bar && bar.getAttribute("data-tp-chapter")) || "";
  void initTeacherReviewContext({
    onTeacherTpUnlocked: (lvl) => {
      if (!chapKey || !lvl) return;
      recordTpAchievement(chapKey, lvl);
      syncTpBarDom();
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initKssmPaper2Graders);
} else {
  initKssmPaper2Graders();
}
