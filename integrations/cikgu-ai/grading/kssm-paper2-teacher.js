import { resolveSupabaseAccessToken } from "../config.js";

const RPC_TIMEOUT_MS = 15000;
const AUTH_EXPIRED_MSG = "Sesi log masuk anda telah tamat. Sila log masuk semula di Portal Pelajar (/#portal).";
const submittingBtns = new WeakSet();
const teacherState = {
  classes: [],
  selectedClassId: "",
  subsByKey: new Map(),
  loaded: false,
  authExpired: false,
  loadError: "",
  initPromise: null,
  onTpUnlocked: null
};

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

function isAuthExpiredError(err, res) {
  return Boolean((err && (err.status === 401 || err.authExpired)) || (res && res.authExpired));
}

async function callStudentRpc(fnName, body) {
  const { url, anonKey } = getSbConfig();
  const token = resolveSupabaseAccessToken();
  if (!url || !anonKey) throw new Error("Konfigurasi Supabase tiada.");
  if (!token) throw new Error("Sila log masuk akaun pelajar eTutor terlebih dahulu untuk menghantar kepada Guru Kelas.");
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  let timedOut = false;
  const timer = controller ? setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, RPC_TIMEOUT_MS) : null;
  try {
    const resp = await fetch(`${url}/rest/v1/rpc/${fnName}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: anonKey, Authorization: `Bearer ${token}` },
      body: JSON.stringify(body || {}),
      signal: controller ? controller.signal : undefined
    });
    let data = null;
    try { data = await resp.json(); } catch (_err) { data = null; }
    if (!resp.ok) {
      const err = new Error((data && (data.message || data.error)) || `HTTP ${resp.status}`);
      err.status = resp.status;
      throw err;
    }
    return data;
  } catch (err) {
    if (timedOut || (err && err.name === "AbortError")) {
      const timeoutErr = new Error("Sambungan ke pelayan melebihi had masa. Sila cuba sebentar lagi.");
      timeoutErr.isTimeout = true;
      throw timeoutErr;
    }
    throw err;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

const SUBJECT_ALIAS_MAP = {
  "bm": "bahasa melayu", "bahasamelayu": "bahasa melayu", "bahasa melayu": "bahasa melayu",
  "bi": "bahasa inggeris", "english": "bahasa inggeris", "bahasa inggeris": "bahasa inggeris",
  "math": "matematik", "maths": "matematik", "mm": "matematik", "matematik": "matematik",
  "addmath": "matematik tambahan", "addmaths": "matematik tambahan", "mt": "matematik tambahan", "matematik tambahan": "matematik tambahan",
  "fizik": "fizik", "physics": "fizik", "fz": "fizik",
  "kimia": "kimia", "chemistry": "kimia", "km": "kimia",
  "biologi": "biologi", "biology": "biologi", "bio": "biologi",
  "sains": "sains", "science": "sains", "sn": "sains",
  "sejarah": "sejarah", "sj": "sejarah",
  "geografi": "geografi", "geo": "geografi",
  "pai": "pendidikan islam", "pi": "pendidikan islam", "pendidikan islam": "pendidikan islam",
  "pm": "pendidikan moral", "pendidikan moral": "pendidikan moral",
  "prinsip perakaunan": "prinsip perakaunan", "akaun": "prinsip perakaunan", "pp": "prinsip perakaunan",
  "ekonomi": "ekonomi", "eko": "ekonomi",
  "perniagaan": "perniagaan", "png": "perniagaan",
  "sains komputer": "sains komputer", "sk": "sains komputer",
  "ask": "asas sains komputer", "asas sains komputer": "asas sains komputer",
  "rbt": "reka bentuk dan teknologi", "reka bentuk dan teknologi": "reka bentuk dan teknologi",
  "sains sukan": "sains sukan",
  "sains rumah tangga": "sains rumah tangga", "srt": "sains rumah tangga"
};

function normalizeSubjectKey(raw) {
  const clean = String(raw || "").toLowerCase().replace(/[-_]+/g, " ").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  return SUBJECT_ALIAS_MAP[clean] || SUBJECT_ALIAS_MAP[clean.replace(/\s+/g, "")] || clean;
}

function scoreMatchedClass(cls, pageSubject) {
  const target = normalizeSubjectKey(pageSubject);
  if (!target) return 0;
  const cSubj = normalizeSubjectKey(cls && cls.subject);
  const cSlug = normalizeSubjectKey(cls && cls.subjectSlug);
  return (cSubj === target || cSlug === target) ? 1 : 0;
}

function renderTeacherBar() {
  const bar = document.getElementById("kssmP2TeacherBar");
  if (!bar) return;
  if (!resolveSupabaseAccessToken()) {
    bar.hidden = true;
    return;
  }
  if (teacherState.authExpired) {
    bar.hidden = false;
    bar.innerHTML = '<span><strong>Penilai Guru Kelas:</strong> Sesi log masuk anda telah tamat. Sila log masuk semula di <a href="/#portal">Portal Pelajar</a>.</span>';
    return;
  }
  if (teacherState.loadError) {
    bar.hidden = false;
    bar.innerHTML = `<span><strong>Penilai Guru Kelas:</strong> ${escapeHtml(teacherState.loadError)}</span>`;
    return;
  }
  if (!teacherState.loaded) {
    bar.hidden = true;
    return;
  }
  if (!teacherState.classes.length) {
    bar.hidden = false;
    bar.innerHTML = '<span><strong>Penilai Guru Kelas:</strong> Anda belum menyertai mana-mana kelas. Sertai kelas melalui kod kelas guru di <a href="/#portal">Portal Pelajar</a> untuk menghantar jawapan kepada guru.</span>';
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
  if (res && res.authExpired) {
    const err = new Error(res.error || AUTH_EXPIRED_MSG);
    err.authExpired = true;
    throw err;
  }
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
  if (typeof onTeacherTpUnlocked === "function") {
    teacherState.onTpUnlocked = onTeacherTpUnlocked;
  }
  const bar = document.getElementById("kssmP2TeacherBar");
  if (!bar || !resolveSupabaseAccessToken()) return;
  if (teacherState.initPromise) return teacherState.initPromise;

  const chapterKey = bar.dataset.chapterKey || "";
  const pageSubject = bar.dataset.subject || "";

  teacherState.initPromise = (async () => {
    teacherState.authExpired = false;
    teacherState.loadError = "";
    try {
      const res = await callStudentRpc("student_get_paper2_context", { p_chapter_key: chapterKey });
      if (isAuthExpiredError(null, res)) {
        teacherState.authExpired = true;
        teacherState.loaded = false;
        renderTeacherBar();
        return;
      }
      if (!res || !res.ok) {
        teacherState.loadError = (res && res.error) || "Gagal memuatkan konteks Guru Kelas. Sila cuba semula.";
        teacherState.loaded = false;
        renderTeacherBar();
        return;
      }
      teacherState.classes = Array.isArray(res.classes) ? res.classes : [];
      teacherState.subsByKey.clear();
      const subs = Array.isArray(res.submissions) ? res.submissions : [];
      subs.forEach((s) => {
        teacherState.subsByKey.set(`${s.classId}::${s.subId}`, s);
        if (isGradedStatus(s.status) && s.awardedTp && teacherState.onTpUnlocked) {
          teacherState.onTpUnlocked(Number(s.awardedTp), s.subId);
        }
      });
    } catch (err) {
      if (err && err.status === 404) {
        try {
          teacherState.classes = await fallbackLoadClasses();
        } catch (fallbackErr) {
          teacherState.classes = [];
          if (isAuthExpiredError(fallbackErr, null)) {
            teacherState.authExpired = true;
            teacherState.loaded = false;
            renderTeacherBar();
            return;
          }
          if (!fallbackErr || fallbackErr.status !== 404) {
            teacherState.loadError = (fallbackErr && fallbackErr.message) || "Gagal memuatkan senarai kelas. Sila cuba semula.";
            teacherState.loaded = false;
            renderTeacherBar();
            return;
          }
        }
      } else if (isAuthExpiredError(err, null)) {
        teacherState.authExpired = true;
        teacherState.loaded = false;
        renderTeacherBar();
        return;
      } else {
        teacherState.loadError = (err && err.message) || "Gagal menyambung ke pelayan untuk memuatkan kelas. Sila cuba semula.";
        teacherState.loaded = false;
        renderTeacherBar();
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
  })();

  try {
    await teacherState.initPromise;
  } finally {
    teacherState.initPromise = null;
  }
}

export async function submitCardToTeacher({ card, typed, pendingImg, teacherBtn, aiBox, aiTitleEl, aiScoreEl, aiBodyEl, textarea, showError }) {
  if (!teacherBtn || teacherBtn.disabled || submittingBtns.has(teacherBtn)) return;
  if (!resolveSupabaseAccessToken()) {
    showError("Sila log masuk akaun pelajar eTutor terlebih dahulu untuk menghantar jawapan kepada Guru Kelas.");
    return;
  }
  const origHtml = teacherBtn.innerHTML;
  submittingBtns.add(teacherBtn);
  teacherBtn.disabled = true;
  teacherBtn.textContent = "Menghantar ke Guru Kelas...";
  try {
    if (!teacherState.loaded) await initTeacherReviewContext({ onTeacherTpUnlocked: teacherState.onTpUnlocked });
    if (teacherState.authExpired) {
      showError(AUTH_EXPIRED_MSG);
      return;
    }
    if (teacherState.loadError) {
      showError(teacherState.loadError);
      return;
    }
    const targetClassId = teacherState.selectedClassId;
    if (!targetClassId) {
      showError("Anda belum mempunyai kelas berdaftar. Sila sertai kelas dengan kod guru di Portal Pelajar (/#portal) dahulu.");
      return;
    }
    if (typed.length < 2 && !(pendingImg && pendingImg.base64)) {
      showError("Sila tulis jawapan atau muat naik gambar jawapan anda dahulu sebelum hantar ke Guru Kelas.");
      if (textarea) textarea.focus();
      return;
    }
    const bar = document.getElementById("kssmP2TeacherBar");
    const chapterKey = (bar && bar.dataset.chapterKey) || "";
    const subId = card.dataset.p2Subid || "";
    const imageData = pendingImg && pendingImg.base64 ? `data:${pendingImg.mime || "image/jpeg"};base64,${pendingImg.base64}` : "";
    if (imageData.length > 350000) {
      throw new Error("Saiz gambar terlalu besar untuk dihantar ke guru. Sila muat naik gambar yang lebih kecil.");
    }
    const res = await callStudentRpc("student_submit_paper2_to_teacher", {
      p_class_id: targetClassId,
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
    if (isAuthExpiredError(null, res)) {
      teacherState.authExpired = true;
      teacherState.loaded = false;
      renderTeacherBar();
      showError(AUTH_EXPIRED_MSG);
      return;
    }
    if (res && res.alreadyGraded) {
      showError((res.error || "Jawapan Kertas 2 ini telah disahkan guru.") + " Gunakan butang Semak dengan Cikgu AI untuk ulang kaji kendiri tanpa mengubah rekod rasmi.");
      return;
    }
    if (!res || !res.ok) throw new Error((res && res.error) || "Penghantaran ke Guru Kelas gagal.");
    teacherState.subsByKey.set(`${targetClassId}::${subId}`, {
      id: res.submissionId,
      classId: targetClassId,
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
    if (isAuthExpiredError(err, null)) {
      teacherState.authExpired = true;
      teacherState.loaded = false;
      renderTeacherBar();
      showError(AUTH_EXPIRED_MSG);
      return;
    }
    const msg = err && err.status === 404
      ? "Modul semakan Guru Kelas di pangkalan data sedang dikemas kini. Sila hubungi pentadbir."
      : ((err && err.message) || "Gagal menghantar jawapan kepada Guru Kelas.");
    showError(msg);
  } finally {
    submittingBtns.delete(teacherBtn);
    teacherBtn.disabled = false;
    teacherBtn.innerHTML = origHtml;
  }
}
