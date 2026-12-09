import { resolveSupabaseAccessToken } from "../config.js";

const teacherState = { classes: [], selectedClassId: "", subsByKey: new Map(), loaded: false, onTpUnlocked: null };

function escapeHtml(raw) {
  return String(raw || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function isGradedStatus(status) {
  return status === "graded_teacher" || status === "graded";
}

function getSbConfig() {
  const cfg = window.ETUTOR_CONFIG || {};
  return { url: String(cfg.SUPABASE_URL || "").replace(/\/$/, ""), anonKey: String(cfg.SUPABASE_ANON_KEY || "") };
}

async function callStudentRpc(fnName, body) {
  const { url, anonKey } = getSbConfig();
  const token = resolveSupabaseAccessToken();
  if (!url || !anonKey) throw new Error("Konfigurasi Supabase tiada.");
  if (!token) throw new Error("Sila log masuk akaun pelajar eTutor terlebih dahulu untuk menghantar kepada Guru Kelas.");
  const resp = await fetch(`${url}/rest/v1/rpc/${fnName}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: anonKey, Authorization: `Bearer ${token}` },
    body: JSON.stringify(body || {})
  });
  let data = null;
  try { data = await resp.json(); } catch (_err) { data = null; }
  if (!resp.ok) {
    const err = new Error((data && (data.message || data.error)) || `HTTP ${resp.status}`);
    err.status = resp.status;
    throw err;
  }
  return data;
}

function scoreMatchedClass(cls, pageSubject) {
  const subj = String(pageSubject || "").toLowerCase();
  const clsSubj = `${cls.subject || ""} ${cls.subjectSlug || ""}`.toLowerCase();
  return subj && clsSubj.includes(subj) ? 1 : 0;
}

function renderTeacherBar() {
  const bar = document.getElementById("kssmP2TeacherBar");
  if (!bar) return;
  if (!teacherState.loaded || !resolveSupabaseAccessToken()) {
    bar.hidden = true;
    return;
  }
  if (!teacherState.classes.length) {
    bar.hidden = false;
    bar.innerHTML = '<span><strong>Penilai Guru Kelas:</strong> Anda belum menyertai mana-mana kelas. Sertai kelas melalui kod kelas guru di <a href="/eduquest/">EduQuest</a> untuk menghantar jawapan kepada guru.</span>';
    return;
  }
  const opts = teacherState.classes.map((c) => {
    const selected = c.classId === teacherState.selectedClassId ? " selected" : "";
    const meta = [c.className, c.teacherName].filter(Boolean).join(" - ");
    return `<option value="${escapeHtml(c.classId)}"${selected}>${escapeHtml(meta)}</option>`;
  }).join("");
  bar.hidden = false;
  bar.innerHTML = `<span><strong>Penilai Guru Kelas:</strong> Jawapan yang dihantar akan masuk ke papan semakan guru anda.</span><label><span>Kelas: </span><select id="kssmP2ClassSelect" class="kssm-p2-teacher-select" aria-label="Pilih kelas untuk semakan guru">${opts}</select></label>`;
  const sel = document.getElementById("kssmP2ClassSelect");
  if (sel) {
    sel.addEventListener("change", () => {
      teacherState.selectedClassId = sel.value || "";
      syncAllCardTeacherStatus();
    });
  }
}

export function syncAllCardTeacherStatus() {
  document.querySelectorAll(".kssm-p2-card[data-p2-idx]").forEach((card) => {
    const subId = card.dataset.p2Subid || "";
    const rec = teacherState.subsByKey.get(`${teacherState.selectedClassId}::${subId}`);
    let pill = card.querySelector(".kssm-p2-teacher-pill");
    const grader = card.querySelector(".kssm-p2-grader");
    if (!rec || !grader) {
      if (pill) pill.remove();
      return;
    }
    if (!pill) {
      pill = document.createElement("div");
      pill.className = "kssm-p2-teacher-pill";
      grader.appendChild(pill);
    }
    if (isGradedStatus(rec.status)) {
      pill.className = "kssm-p2-teacher-pill is-graded";
      const tpTxt = rec.awardedTp ? `TP${rec.awardedTp}` : "Disemak";
      const markTxt = rec.awardedScore != null ? `${rec.awardedScore}/${rec.maxMarks || card.dataset.p2Marks || 0} Markah` : "";
      const commentTxt = rec.teacherFeedback ? ` - "${rec.teacherFeedback}"` : "";
      pill.textContent = `Disemak Guru Kelas: ${[tpTxt, markTxt].filter(Boolean).join(" | ")}${commentTxt}`;
    } else {
      pill.className = "kssm-p2-teacher-pill is-pending";
      pill.textContent = "Dihantar kepada Guru Kelas - Menunggu semakan";
    }
  });
}

async function fallbackLoadClasses() {
  const res = await callStudentRpc("student_get_my_assignments", {});
  const list = Array.isArray(res && res.classes) ? res.classes : [];
  return list.map((c) => ({
    classId: c.classId || c.id || "",
    className: c.className || c.name || "Kelas",
    formCode: c.formCode || "",
    subject: c.subject || "",
    subjectSlug: c.subjectSlug || "",
    teacherName: c.teacherName || ""
  })).filter((c) => c.classId);
}

export async function initTeacherReviewContext({ onTeacherTpUnlocked } = {}) {
  teacherState.onTpUnlocked = typeof onTeacherTpUnlocked === "function" ? onTeacherTpUnlocked : null;
  const bar = document.getElementById("kssmP2TeacherBar");
  if (!bar || !resolveSupabaseAccessToken()) return;
  const chapterKey = bar.dataset.chapterKey || "";
  const pageSubject = bar.dataset.subject || "";
  try {
    const res = await callStudentRpc("student_get_paper2_context", { p_chapter_key: chapterKey });
    if (res && res.ok) {
      teacherState.classes = Array.isArray(res.classes) ? res.classes : [];
      teacherState.subsByKey.clear();
      const subs = Array.isArray(res.submissions) ? res.submissions : [];
      subs.forEach((s) => {
        teacherState.subsByKey.set(`${s.classId}::${s.subId}`, s);
        if (isGradedStatus(s.status) && s.awardedTp && teacherState.onTpUnlocked) {
          teacherState.onTpUnlocked(Number(s.awardedTp), s.subId);
        }
      });
    }
  } catch (err) {
    if (err && err.status === 404) {
      try { teacherState.classes = await fallbackLoadClasses(); } catch (_e) { teacherState.classes = []; }
    } else {
      return;
    }
  }
  teacherState.loaded = true;
  if (teacherState.classes.length) {
    const sorted = teacherState.classes.slice().sort((a, b) => scoreMatchedClass(b, pageSubject) - scoreMatchedClass(a, pageSubject));
    teacherState.selectedClassId = sorted[0].classId;
  }
  renderTeacherBar();
  syncAllCardTeacherStatus();
}

export async function submitCardToTeacher({ card, typed, pendingImg, teacherBtn, aiBox, aiTitleEl, aiScoreEl, aiBodyEl, textarea, showError }) {
  if (!resolveSupabaseAccessToken()) {
    showError("Sila log masuk akaun pelajar eTutor terlebih dahulu untuk menghantar jawapan kepada Guru Kelas.");
    return;
  }
  if (!teacherState.loaded) await initTeacherReviewContext({ onTeacherTpUnlocked: teacherState.onTpUnlocked });
  if (!teacherState.selectedClassId) {
    showError("Anda belum mempunyai kelas berdaftar. Sila sertai kelas dengan kod guru di halaman EduQuest dahulu.");
    return;
  }
  if (typed.length < 2 && !(pendingImg && pendingImg.base64)) {
    showError("Sila tulis jawapan atau muat naik gambar jawapan anda dahulu sebelum hantar ke Guru Kelas.");
    if (textarea) textarea.focus();
    return;
  }
  const origHtml = teacherBtn.innerHTML;
  teacherBtn.disabled = true;
  teacherBtn.textContent = "Menghantar ke Guru Kelas...";
  try {
    const bar = document.getElementById("kssmP2TeacherBar");
    const chapterKey = (bar && bar.dataset.chapterKey) || "";
    const subId = card.dataset.p2Subid || "";
    const imageData = pendingImg && pendingImg.base64 ? `data:${pendingImg.mime || "image/jpeg"};base64,${pendingImg.base64}` : "";
    if (imageData.length > 350000) {
      throw new Error("Saiz gambar terlalu besar untuk dihantar ke guru. Sila muat naik gambar yang lebih kecil.");
    }
    const res = await callStudentRpc("student_submit_paper2_to_teacher", {
      p_class_id: teacherState.selectedClassId,
      p_chapter_key: chapterKey,
      p_sub_id: subId,
      p_subject: card.dataset.p2Subject || "",
      p_form_num: Number(card.dataset.p2Form) || 5,
      p_bab: Number(card.dataset.p2Bab) || 1,
      p_question_label: card.dataset.p2Label || "Soalan Kertas 2",
      p_question_text: card.dataset.p2Question || "",
      p_scheme_text: card.dataset.p2Scheme || "",
      p_target_tp: Number(card.dataset.p2Tp) || null,
      p_max_marks: Number(card.dataset.p2Marks) || 4,
      p_answer_text: typed,
      p_answer_image_data: imageData
    });
    if (!res || !res.ok) throw new Error((res && res.error) || "Penghantaran ke Guru Kelas gagal.");
    teacherState.subsByKey.set(`${teacherState.selectedClassId}::${subId}`, {
      id: res.submissionId,
      classId: teacherState.selectedClassId,
      subId,
      status: "pending_teacher",
      maxMarks: Number(card.dataset.p2Marks) || 4
    });
    syncAllCardTeacherStatus();
    if (aiBox && aiBodyEl) {
      aiBox.hidden = false;
      if (aiTitleEl) aiTitleEl.textContent = "Hantar ke Guru Kelas";
      if (aiScoreEl) { aiScoreEl.hidden = false; aiScoreEl.className = "kssm-p2-ai-score"; aiScoreEl.textContent = "Dihantar"; }
      aiBodyEl.innerHTML = `<p>Jawapan anda telah berjaya dihantar kepada <strong>${escapeHtml(res.teacherName || "Guru Kelas")}</strong> (${escapeHtml(res.className || "Kelas")}). Markah dan TP akan dikemas kini selepas guru menyemak.</p>`;
    }
  } catch (err) {
    const msg = err && err.status === 404
      ? "Modul semakan Guru Kelas di pangkalan data sedang dikemas kini. Sila hubungi pentadbir."
      : ((err && err.message) || "Gagal menghantar jawapan kepada Guru Kelas.");
    showError(msg);
  } finally {
    teacherBtn.disabled = false;
    teacherBtn.innerHTML = origHtml;
  }
}
