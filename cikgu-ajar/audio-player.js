const SPEEDS = [1.0, 1.15, 0.85];
const CARD_PAUSE_SECONDS = 3;

export class CreativeAudioPlayer {
  constructor(els, callbacks) {
    this.els = els;
    this.cb = callbacks || {};
    this.audio = new Audio();
    this.chapterId = "";
    this.lesson = null;
    this.totalCards = 8;
    this.cardNum = 1;
    this.viewMode = "overview";
    this.playing = false;
    this.waitingForAnswer = false;
    this.autoAdvance = true;
    this.speedIdx = 0;
    this.advanceTimer = null;
    this.advanceCountdown = 0;
    this.pendingNextCard = null;
    this.readMode = false;
    this.readTimer = null;
    this._playSeq = 0;
    this._errorEligibleSeq = 0;

    this._bind();
  }

  _resolveSrc(chapterId, lessonId, cardNum) {
    const host = typeof window !== "undefined" ? window.location.hostname : "";
    const isLocal = host === "127.0.0.1" || host === "localhost";
    const cdnBase = !isLocal && typeof window !== "undefined" ? window.CIKGU_AJAR_AUDIO_BASE_URL : "";
    let file = `${lessonId}-c${cardNum}.mp3`;
    if (!(this.lesson && Array.isArray(this.lesson.cards))) {
      if (cardNum === 1) file = `${lessonId}-z1.mp3`;
      else if (cardNum === this.totalCards) file = `${lessonId}-z5.mp3`;
    }
    const rel = `audio/${chapterId}/${file}`;
    return cdnBase ? `${String(cdnBase).replace(/\/+$/, "")}/${rel}` : rel;
  }

  _emitPlayState() {
    if (this.cb.onPlayStateChange) this.cb.onPlayStateChange(this.playing);
  }

  _clearAdvanceTimer() {
    if (this.advanceTimer) {
      clearInterval(this.advanceTimer);
      this.advanceTimer = null;
    }
    this.advanceCountdown = 0;
    this.pendingNextCard = null;
  }

  _clearReadTimer() {
    if (this.readTimer) {
      clearTimeout(this.readTimer);
      this.readTimer = null;
    }
  }

  _readMs(cNum) {
    const cards = this.lesson && Array.isArray(this.lesson.cards) ? this.lesson.cards : [];
    const txt = String((cards[cNum - 1] && cards[cNum - 1].spokenText) || "");
    const spd = SPEEDS[this.speedIdx] || 1;
    return Math.round(Math.min(11000, Math.max(4500, 3200 + txt.length * 16)) / spd);
  }

  _onClipEnded() {
    if (!this.playing) return;
    if (this.autoAdvance && this.cardNum < this.totalCards) {
      const allowed = !this.cb.canAutoAdvance || this.cb.canAutoAdvance(this.cardNum);
      if (!allowed) {
        this._errorEligibleSeq = 0;
        this.playing = false;
        this.waitingForAnswer = true;
        this._syncUi("Jawab dahulu");
        this._emitPlayState();
        if (this.cb.onWaitForAnswer) this.cb.onWaitForAnswer(this.cardNum);
        return;
      }
      this._startAdvanceCountdown(this.cardNum + 1);
    } else {
      this.stop(true);
    }
  }

  _startAdvanceCountdown(nextCard) {
    this._clearAdvanceTimer();
    this._errorEligibleSeq = 0;
    this.playing = false;
    this.pendingNextCard = nextCard;
    this.advanceCountdown = CARD_PAUSE_SECONDS;
    this._emitPlayState();
    this._syncUi();
    if (this.cb.onCardPause) this.cb.onCardPause(this.cardNum, this.advanceCountdown);
    this.advanceTimer = setInterval(() => {
      if (!this.autoAdvance || this.pendingNextCard !== nextCard) {
        this._clearAdvanceTimer();
        this._syncUi();
        if (this.cb.onCardPause) this.cb.onCardPause(this.cardNum, 0);
        return;
      }
      this.advanceCountdown -= 1;
      if (this.advanceCountdown <= 0) {
        this._clearAdvanceTimer();
        this.playCard(nextCard);
        return;
      }
      this._syncUi();
      if (this.cb.onCardPause) this.cb.onCardPause(this.cardNum, this.advanceCountdown);
    }, 1000);
  }

  _bind() {
    this.audio.addEventListener("ended", () => this._onClipEnded());

    this.audio.addEventListener("error", () => {
      if (!this.readMode && (this.playing || this._errorEligibleSeq === this._playSeq)) {
        this._errorEligibleSeq = 0;
        this.playing = false;
        this._syncUi("Klip belum ditemui");
        this._emitPlayState();
      }
    });

    this.els.btnPlay.addEventListener("click", () => {
      if (this.playing) {
        this._playSeq += 1;
        this._errorEligibleSeq = 0;
        this._clearReadTimer();
        if (!this.readMode) this.audio.pause();
        this.playing = false;
        this._syncUi(this.readMode ? "Dijeda" : undefined);
        this._emitPlayState();
        return;
      }
      if (this.pendingNextCard !== null) {
        this._clearAdvanceTimer();
        this._syncUi("Dijeda");
        if (this.cb.onCardPause) this.cb.onCardPause(this.cardNum, 0);
        return;
      }
      if (
        this.viewMode === String(this.cardNum) &&
        this.audio.getAttribute("src") &&
        !this.audio.ended &&
        this.audio.currentTime > 0
      ) {
        this._startAudioPlayback();
        return;
      }
      this.playCard(this.cardNum);
    });

    this.els.btnPrev.addEventListener("click", () => this.playCard(Math.max(1, this.cardNum - 1)));
    this.els.btnNext.addEventListener("click", () => this.playCard(Math.min(this.totalCards, this.cardNum + 1)));
    this.els.btnAuto.addEventListener("click", () => {
      this.autoAdvance = !this.autoAdvance;
      this.els.btnAuto.textContent = `Auto: ${this.autoAdvance ? "ON" : "OFF"}`;
      this.els.btnAuto.setAttribute("aria-pressed", String(this.autoAdvance));
      if (!this.autoAdvance && this.pendingNextCard !== null) {
        this._clearAdvanceTimer();
        this._syncUi();
        if (this.cb.onCardPause) this.cb.onCardPause(this.cardNum, 0);
      }
    });
    this.els.btnSpeed.addEventListener("click", () => {
      this.speedIdx = (this.speedIdx + 1) % SPEEDS.length;
      const spd = SPEEDS[this.speedIdx];
      this.audio.playbackRate = spd;
      this.els.btnSpeed.textContent = `${spd}x`;
    });
    document.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".js-play-video") : null;
      if (!btn) return;
      const wrap = btn.closest(".ca-video-wrap");
      const vid = wrap ? wrap.querySelector("video.ca-lesson-video") : null;
      if (vid) {
        if (wrap) wrap.classList.add("is-playing");
        vid.play().catch(() => {});
      }
    });
    document.addEventListener("play", (e) => {
      if (e.target && e.target.matches && e.target.matches("video.ca-lesson-video")) {
        const wrap = e.target.closest(".ca-video-wrap");
        if (wrap) wrap.classList.add("is-playing");
        if (this.playing || this.pendingNextCard !== null) this.stop(false);
      }
    }, true);
    document.addEventListener("ended", (e) => {
      if (e.target && e.target.matches && e.target.matches("video.ca-lesson-video")) {
        const wrap = e.target.closest(".ca-video-wrap");
        if (wrap) wrap.classList.remove("is-playing");
      }
    }, true);
  }

  setLesson(chapterId, lesson, opts = {}) {
    this.stop(true);
    this.audio.removeAttribute("src");
    this.chapterId = chapterId;
    this.lesson = lesson;
    this.readMode = Boolean(opts.audioPending);
    this.totalCards = lesson && Array.isArray(lesson.cards) ? lesson.cards.length : 8;
    this.cardNum = 1;
    this.viewMode = "overview";
    this._syncUi();
  }

  setViewMode(mode, cNum) {
    this.viewMode = mode || "overview";
    if (cNum) this.cardNum = Math.max(1, Math.min(this.totalCards, Number(cNum) || 1));
    this._syncUi();
  }

  clearWaiting() {
    this.waitingForAnswer = false;
    this._syncUi();
  }

  playCard(cNum) {
    if (!this.lesson) return;
    this._playSeq += 1;
    this._errorEligibleSeq = 0;
    this._clearAdvanceTimer();
    this._clearReadTimer();
    this.waitingForAnswer = false;
    this.cardNum = Math.max(1, Math.min(this.totalCards, Number(cNum) || 1));
    this.viewMode = String(this.cardNum);
    if (this.cb.onCardFocus) this.cb.onCardFocus(this.cardNum);
    this.audio.pause();
    if (this.readMode) {
      this.audio.removeAttribute("src");
      this.playing = true;
      this._syncUi("Mod Baca");
      this._emitPlayState();
      this.readTimer = setTimeout(() => {
        this.readTimer = null;
        this._onClipEnded();
      }, this._readMs(this.cardNum));
      return;
    }
    const src = this._resolveSrc(this.chapterId, this.lesson.id, this.cardNum);
    this.audio.src = src;
    this.audio.playbackRate = SPEEDS[this.speedIdx];
    this._startAudioPlayback();
  }

  _startAudioPlayback() {
    const token = ++this._playSeq;
    this._errorEligibleSeq = token;
    this.playing = true;
    this._syncUi();
    this._emitPlayState();
    this.audio.play().catch((err) => {
      if (token !== this._playSeq) return;
      if (err && err.name === "AbortError") return;
      this.playing = false;
      const isMediaError = Boolean(this.audio.error) || (err && err.name === "NotSupportedError");
      if (!isMediaError) this._errorEligibleSeq = 0;
      this._syncUi(isMediaError ? "Klip belum ditemui" : undefined);
      this._emitPlayState();
    });
  }

  stop(resetTime = true) {
    this._playSeq += 1;
    this._errorEligibleSeq = 0;
    this._clearAdvanceTimer();
    this._clearReadTimer();
    this.waitingForAnswer = false;
    this.playing = false;
    this.audio.pause();
    if (resetTime) {
      try {
        this.audio.currentTime = 0;
      } catch (e) {}
    }
    this._syncUi();
    this._emitPlayState();
  }

  _syncUi(customStatus) {
    const pos = this.viewMode === "overview" ? `Papan · ${this.totalCards} Kad` : `Kad ${this.cardNum} / ${this.totalCards}`;
    const pauseLabel = this.pendingNextCard !== null && this.advanceCountdown > 0 ? `Seterusnya ${this.advanceCountdown}s` : "";
    const readLabel = this.readMode && this.playing ? "Mod Baca" : "";
    const status = customStatus || (this.waitingForAnswer ? "Jawab dahulu" : (pauseLabel || readLabel));
    const isActive = this.playing || this.pendingNextCard !== null;
    this.els.slidePos.textContent = status ? `Kad ${this.cardNum} / ${this.totalCards} · ${status}` : pos;
    this.els.btnPlay.classList.toggle("is-playing", isActive);
    this.els.btnPlay.setAttribute("aria-pressed", String(isActive));
    this.els.btnPlay.setAttribute("aria-label", isActive ? "Jeda audio" : "Mainkan audio");
  }
}
