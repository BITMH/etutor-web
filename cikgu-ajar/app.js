import { renderCreativeBoard } from "./board-zones.js";
import { BoardCamera } from "./board-camera.js";
import { CreativeAudioPlayer } from "./audio-player.js";
import { ClassroomAiTutor } from "./ai-tutor-panel.js";
import { renderCatalogView } from "./catalog-ui.js";
import { initThemeAndBg } from "./bg-scene.js";

const XP_KEY = "cikgu_ajar_xp_v2";
const readXp = () => { try { return Math.max(0, parseInt(localStorage.getItem(XP_KEY) || "0", 10) || 0); } catch (e) { return 0; } };
const addXp = (d) => {
  const n = readXp() + d;
  try { localStorage.setItem(XP_KEY, String(n)); } catch (e) {}
  if (window.etutorCloudSync) {
    window.etutorCloudSync.syncGamificationPatch({ cikguAjarXp: n });
    window.etutorCloudSync.trackEvent("cikgu_ajar_xp", { meta: { delta: d, totalXp: n } });
  }
  return n;
};

function esc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

class CikguAjarClassroomApp {
  constructor() {
    this.catalog = null;
    this.chapters = {};
    this.activeChapter = null;
    this.activeLesson = null;
    this.totalCards = 8;
    this.checkCardNums = new Set([6, 7]);
    this.focusMode = "overview";
    this.answeredKeys = new Set();
    this.answeredCards = new Set();
    this.answerAdvanceTimer = null;
    this._openSeq = 0;
    this._booting = false;
    this._catalogRendered = false;

    const $ = (id) => document.getElementById(id);
    this.els = {
      catalogView: $("caCatalogView"), boardView: $("caBoardView"), catalogXp: $("caCatalogXp"),
      subjectFilter: $("caSubjectFilter"), formFilter: $("caFormFilter"), catalogSearch: $("caCatalogSearch"),
      catalogGrid: $("caCatalogGrid"), roadmapNote: $("caRoadmapNote"), audioDock: $("caAudioDock"),
      btnCatalog: $("caBtnCatalog"), classTitle: $("caClassTitle"), classSubMeta: $("caClassSubMeta"),
      lessonTabs: $("caLessonTabs"), boardViewport: $("caBoardViewport"), boardCanvas: $("caBoardCanvas"),
      focusPills: $("caFocusPills"), zoomOutOverlay: $("caZoomOutOverlay"), btnAskAi: $("caBtnAskAi")
    };

    this.camera = new BoardCamera(this.els.boardViewport, this.els.boardCanvas, this.els.zoomOutOverlay);

    const btnPlay = $("caAudioPlay");
    this.audioPlayer = new CreativeAudioPlayer(
      {
        slidePos: $("caSlidePos"), btnPlay,
        iconPlay: btnPlay.querySelector(".ca-ico-play"), iconPause: btnPlay.querySelector(".ca-ico-pause"),
        btnPrev: $("caAudioPrev"), btnNext: $("caAudioNext"), btnAuto: $("caAudioAuto"), btnSpeed: $("caAudioSpeed")
      },
      {
        onCardFocus: (cNum) => {
          this._cancelPendingAdvance();
          this.setFocus(String(cNum));
        },
        canAutoAdvance: (cNum) => {
          if (!this.checkCardNums.has(cNum)) return true;
          return this.activeLesson ? this.answeredCards.has(`${this.activeLesson.id}_${cNum}`) : true;
        },
        onPlayStateChange: (isPlaying) => {
          if (this.els.audioDock) this.els.audioDock.classList.toggle("is-playing", isPlaying);
          if (isPlaying) {
            if (this.audioPlayer.readMode) {
              this.camera.stopMascotTalking();
              this.camera.setMascotState("idle", "Mod baca: teliti kad ini");
            } else {
              this.camera.setMascotState("speaking", `Kad ${this.audioPlayer.cardNum} / ${this.totalCards}`);
              this.camera.startMascotTalking(this.audioPlayer.audio);
            }
          } else {
            this.camera.stopMascotTalking();
            if (!this.audioPlayer.waitingForAnswer && !this.audioPlayer.pendingNextCard) {
              this.camera.setMascotState("idle", this.focusMode === "overview" ? "Klik kad untuk mula!" : "");
            }
          }
        },
        onWaitForAnswer: () => {
          this.camera.setMascotState("waiting", "Jawab soalan ini dahulu ya!");
        },
        onCardPause: (_cNum, secs) => {
          if (secs > 0) this.camera.setMascotState("idle", `Fahami dulu... ${secs}s`);
          else if (!this.audioPlayer.playing && !this.audioPlayer.waitingForAnswer) {
            this.camera.setMascotState("idle", this.focusMode === "overview" ? "Klik kad untuk mula!" : "");
          }
        }
      }
    );

    this.aiTutor = new ClassroomAiTutor({
      drawer: $("caAiDrawer"), ctxLabel: $("caAiContextLabel"), chips: $("caAiQuickChips"),
      messages: $("caAiMessages"), form: $("caAiForm"), input: $("caAiInput"),
      sendBtn: $("caAiSend"), btnClose: $("caAiClose")
    });

    this._bindControls();
    this._boot();
  }

  _bindControls() {
    initThemeAndBg(
      document.getElementById("caBgCanvas"),
      Array.from(document.querySelectorAll(".ca-theme-btn")),
      document.getElementById("caBoardThemeCycle")
    );
    this.els.btnCatalog.addEventListener("click", () => this.showCatalog());
    this.els.btnAskAi.addEventListener("click", () => {
      const z = this.focusMode === "overview" ? this.audioPlayer.cardNum : Number(this.focusMode);
      this.aiTutor.open(z || 1);
    });
    if (this.els.focusPills) {
      this.els.focusPills.addEventListener("click", (ev) => {
        const btn = ev.target.closest(".ca-focus-pill");
        if (!btn) return;
        const target = btn.getAttribute("data-focus-target");
        if (target === "overview") this.exitToOverview();
        else this.audioPlayer.playCard(Number(target));
      });
    }
    this.els.zoomOutOverlay.addEventListener("click", () => this.exitToOverview());
    this.els.boardCanvas.addEventListener("click", (ev) => {
      if (ev.target.closest("#caBoardMascot")) {
        ev.stopPropagation();
        const c = this.focusMode === "overview" ? this.audioPlayer.cardNum : Number(this.focusMode);
        this.aiTutor.open(c || 1);
      }
    });
    window.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && !this.els.boardView.hidden && this.focusMode !== "overview" && this.aiTutor.els.drawer.hidden) this.exitToOverview();
    });
    window.addEventListener("resize", () => { if (!this.els.boardView.hidden) this.camera.handleResize(); });
  }

  _cancelPendingAdvance() {
    clearTimeout(this.answerAdvanceTimer);
    this.answerAdvanceTimer = null;
  }

  exitToOverview() {
    this._cancelPendingAdvance();
    this.camera.stopMascotTalking();
    this.audioPlayer.stop(true);
    this.setFocus("overview");
    this.camera.setMascotState("idle", "Klik kad untuk mula!");
  }

  setFocus(target) {
    this.focusMode = target || "overview";
    document.querySelectorAll(".ca-focus-pill").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-focus-target") === this.focusMode);
    });
    const cNum = this.focusMode === "overview" ? this.audioPlayer.cardNum : Number(this.focusMode);
    this.aiTutor.setContext(this.activeChapter, this.activeLesson, cNum || 1);
    this.audioPlayer.setViewMode(this.focusMode, cNum || 1);
    if (this.focusMode === "overview") this.camera.fitOverview();
    else this.camera.focusZone(Number(this.focusMode));
  }

  async _boot() {
    if (this._booting) return;
    this._booting = true;
    try {
      this.els.catalogXp.textContent = `${readXp()} XP`;
      if (this.els.roadmapNote) this.els.roadmapNote.textContent = "";
      const res = await fetch("lessons/catalog.json");
      if (!res.ok) throw new Error(`HTTP ${res.status} semasa memuatkan katalog.`);
      this.catalog = await res.json();
      if (window.etutorContentUnlock) {
        try {
          await window.etutorContentUnlock.syncFromServer();
        } catch (syncErr) {
          console.warn("[cikgu-ajar] Gagal menyegerak status buka kunci:", syncErr);
        }
      }
      await this._renderCatalog();
      const m = (window.location.hash || "").match(/lesson=([a-z0-9\-]+)\/([a-z0-9\-]+)/i);
      if (m) await this.openLesson(m[1], m[2]);
    } catch (err) {
      console.error("[cikgu-ajar] Ralat semasa memulakan Cikgu Ajar:", err);
      this._renderCatalogError("Gagal memuatkan senarai bab kelas. Sila semak sambungan internet anda dan cuba lagi.", () => this._boot());
    } finally {
      this._booting = false;
    }
  }

  _renderCatalogError(message, onRetry) {
    if (this.els.roadmapNote) this.els.roadmapNote.textContent = message;
    if (!this.els.catalogGrid) return;
    this.els.catalogGrid.innerHTML = `
      <div class="ca-empty-catalog">
        <strong>Ralat Memuatkan Katalog</strong>
        <p>${esc(message)}</p>
        ${onRetry ? '<button type="button" class="ca-primary-btn js-ca-retry-boot">Cuba Semula</button>' : ""}
      </div>
    `;
    if (onRetry) {
      const retryBtn = this.els.catalogGrid.querySelector(".js-ca-retry-boot");
      if (retryBtn) retryBtn.addEventListener("click", onRetry);
    }
  }

  async _loadChapter(chMeta) {
    if (!chMeta || !chMeta.chapterId) throw new Error("Maklumat bab tidak sah.");
    if (this.chapters[chMeta.chapterId]) return this.chapters[chMeta.chapterId];
    const r = await fetch(chMeta.dataUrl);
    if (!r.ok) throw new Error(`HTTP ${r.status} semasa memuatkan ${chMeta.chapterId}`);
    const data = await r.json();
    this.chapters[chMeta.chapterId] = data;
    return data;
  }

  async _renderCatalog() {
    if (!this.catalog) return;
    if (this._catalogRendered && this.els.catalogSearch && this.els.catalogSearch.parentNode) {
      const freshSearch = this.els.catalogSearch.cloneNode(true);
      this.els.catalogSearch.parentNode.replaceChild(freshSearch, this.els.catalogSearch);
      this.els.catalogSearch = freshSearch;
    }
    this._catalogRendered = true;
    const safeLoadChapter = (c) => this._loadChapter(c).catch((err) => {
      console.error("[cikgu-ajar] Gagal memuatkan bab:", c && c.chapterId, err);
      return {
        chapterId: c.chapterId,
        subject: c.subject,
        form: c.form,
        bab: c.bab,
        title: c.title,
        loadError: true,
        lessons: [{ id: "__error__", code: "Ralat", shortTitle: "Gagal dimuatkan — klik untuk cuba semula", title: "Gagal dimuatkan", pages: "-", sp: "-", durationMin: 0 }]
      };
    });
    await renderCatalogView(this.els.catalogGrid, this.els.subjectFilter, this.els.formFilter, this.els.catalogSearch, this.els.roadmapNote, this.catalog, safeLoadChapter, (c, l) => this.openLesson(c, l));
  }

  _refreshChapterUnlockBadge(chapterId, bab) {
    const cu = window.etutorContentUnlock;
    if (!cu || !this.els.catalogGrid) return;
    const cards = this.els.catalogGrid.querySelectorAll(".ca-chapter-card");
    for (const card of cards) {
      const btn = card.querySelector(".js-open-lesson[data-chapter]");
      if (!btn || btn.getAttribute("data-chapter") !== chapterId) continue;
      const badge = card.querySelectorAll(".ca-chapter-badges .ca-pill")[2];
      if (!badge) break;
      const locked = cu.getCost("cikgu_ajar", chapterId, bab) > 0 && !cu.isUnlocked("cikgu_ajar", chapterId, bab);
      badge.textContent = cu.getBadgeLabel("cikgu_ajar", chapterId, bab);
      badge.classList.toggle("is-amber", locked);
      badge.classList.toggle("is-emerald", !locked);
      break;
    }
  }

  showCatalog() {
    this._openSeq += 1;
    this._cancelPendingAdvance();
    this.camera.stopMascotTalking();
    this.audioPlayer.stop(true);
    this.aiTutor.close();
    this.els.boardView.hidden = true;
    this.els.catalogView.hidden = false;
    this.els.catalogXp.textContent = `${readXp()} XP`;
    history.replaceState(null, "", "#");
  }

  async openLesson(chapterId, lessonId) {
    const seq = ++this._openSeq;
    this._cancelPendingAdvance();
    this.camera.stopMascotTalking();
    this.audioPlayer.stop(true);
    const chMeta = ((this.catalog && this.catalog.chapters) || []).find((c) => c.chapterId === chapterId);
    if (!chMeta) return;
    try {
      const chData = await this._loadChapter(chMeta);
      if (seq !== this._openSeq) return;
      if (!chData || !Array.isArray(chData.lessons) || !chData.lessons.length) {
        throw new Error(`Tiada data pelajaran untuk ${chapterId}.`);
      }
      if (window.etutorContentUnlock) {
        const label = `${chData.subject} T${chData.form} Bab ${chData.bab}: ${chData.title || chapterId}`;
        const gate = await window.etutorContentUnlock.ensureUnlocked("cikgu_ajar", chapterId, label, chData.bab);
        if (seq !== this._openSeq) return;
        if (!gate || !gate.ok) return;
        if (gate.cost > 0) this._refreshChapterUnlockBadge(chapterId, chData.bab);
      }
      const lesson = chData.lessons.find((l) => l.id === lessonId) || chData.lessons[0];
      this.activeChapter = chData;
      this.activeLesson = lesson;
      this.els.catalogView.hidden = true;
      this.els.boardView.hidden = false;
      this.els.classTitle.textContent = `${chData.subject} T${chData.form} Bab ${chData.bab} · ${lesson.code}`;
      this.els.classSubMeta.textContent = `${lesson.title} (${lesson.pages} · ${lesson.sp})`;
      this.els.lessonTabs.innerHTML = chData.lessons.map((l) => `
        <button type="button" class="ca-lesson-tab${l.id === lesson.id ? " is-active" : ""}" data-tab-lesson="${esc(l.id)}">${esc(l.code)}</button>
      `).join("");
      this.els.lessonTabs.querySelectorAll("[data-tab-lesson]").forEach((t) => {
        t.addEventListener("click", () => this.openLesson(chapterId, t.getAttribute("data-tab-lesson")));
      });

      const boardInfo = renderCreativeBoard(this.els.boardCanvas, lesson, chData, {
        onCardClick: (cNum) => {
          this._cancelPendingAdvance();
          this.audioPlayer.playCard(cNum);
        },
        onPlayZone: (cNum) => {
          this._cancelPendingAdvance();
          this.audioPlayer.playCard(cNum);
        },
        onAskZone: (cNum) => this.aiTutor.open(cNum),
        onCardSizeChange: () => this.camera.refitCurrent(),
        onOpenLesson: (nextId) => this.openLesson(chapterId, nextId),
        onContinueCard: (nextCardNum) => {
          this._cancelPendingAdvance();
          this.audioPlayer.playCard(nextCardNum);
        },
        onQuestionAnswered: (lId, cardNum, qIdx, ok) => {
          const wasWaiting = this.audioPlayer.waitingForAnswer && this.audioPlayer.cardNum === cardNum;
          this.answeredCards.add(`${lId}_${cardNum}`);
          this.audioPlayer.clearWaiting();
          this.camera.setMascotState(
            ok ? "happy" : "encourage",
            ok ? "Syabas! Tepat (+10 XP)!" : "Semak penjelasan ya!"
          );
          if (wasWaiting && this.audioPlayer.autoAdvance && cardNum < this.totalCards) {
            this._cancelPendingAdvance();
            this.answerAdvanceTimer = setTimeout(() => {
              this.answerAdvanceTimer = null;
              if (
                seq === this._openSeq &&
                this.focusMode === String(cardNum) &&
                this.audioPlayer.autoAdvance &&
                this.activeLesson &&
                this.activeLesson.id === lId &&
                this.els.boardView &&
                !this.els.boardView.hidden
              ) {
                this.audioPlayer.playCard(cardNum + 1);
              }
            }, 3000);
          }
        },
        onCorrectAnswer: (lId, qIdx) => {
          const key = `${lId}_${qIdx}`;
          if (!this.answeredKeys.has(key)) {
            this.answeredKeys.add(key);
            const xp = addXp(10);
            this.els.catalogXp.textContent = `${xp} XP`;
          }
        }
      });

      this.totalCards = boardInfo.totalCards;
      this.checkCardNums = boardInfo.checkCardNums;
      if (this.els.focusPills) {
        const nums = Array.from({ length: this.totalCards }, (_, i) =>
          `<button type="button" class="ca-focus-pill" data-focus-target="${i + 1}">${i + 1}</button>`
        ).join("");
        this.els.focusPills.innerHTML = `<button type="button" class="ca-focus-pill is-active" data-focus-target="overview">Semua</button>${nums}`;
      }

      this.audioPlayer.setLesson(chapterId, lesson, { audioPending: !!chMeta.audioPending });
      this.focusMode = "overview";
      document.querySelectorAll(".ca-focus-pill").forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-focus-target") === "overview");
      });
      this.aiTutor.setContext(chData, lesson, 1);
      this.camera.applyLessonLayout(lesson.id, "overview", this.totalCards);
      this.camera.setMascotState("idle", "Klik kad untuk mula!");
      requestAnimationFrame(() => {
        if (seq === this._openSeq && this.activeLesson && this.activeLesson.id === lesson.id && this.focusMode === "overview") this.camera.fitOverview(true);
      });
      history.replaceState(null, "", `#lesson=${chapterId}/${lesson.id}`);
    } catch (err) {
      if (seq !== this._openSeq) return;
      console.error("[cikgu-ajar] Gagal membuka pelajaran:", chapterId, lessonId, err);
      if (this.els.roadmapNote && !this.els.catalogView.hidden) {
        this.els.roadmapNote.textContent = `Gagal memuatkan Bab ${chMeta.bab || chapterId}. Sila cuba lagi.`;
      }
      if (this.els.classSubMeta && !this.els.boardView.hidden) {
        this.els.classSubMeta.textContent = "Gagal memuatkan subtopik. Sila cuba lagi.";
      }
    }
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const app = new CikguAjarClassroomApp();
  if (window.etutorCloudSync) {
    window.etutorCloudSync.trackEvent("cikgu_ajar_enter");
    window.etutorCloudSync.pullGamificationToLocal().then((res) => {
      if (res && res.changed && app.els && app.els.catalogXp) {
        app.els.catalogXp.textContent = `${readXp()} XP`;
      }
    });
  }
});
