const VISEMES = {
  closed: "M 117 134 Q 130 137 143 134",
  small: "M 122 132 Q 130 142 138 132 Q 130 130 122 132 Z",
  mid: "M 118 130 Q 130 146 142 130 Q 130 128 118 130 Z",
  wide: "M 115 129 Q 130 151 145 129 Q 130 126 115 129 Z",
  o: "M 124 134 A 6 7 0 1 0 136 134 A 6 7 0 1 0 124 134 Z",
  smile: "M 115 131 Q 130 144 145 131"
};
const FALLBACK_SEQ = ["small", "mid", "wide", "mid", "o", "small", "closed", "mid"];
const AUDIO_NODES = new WeakMap();
let sharedCtx = null;

function buildMascotSvg() {
  return `<svg class="ca-mascot-svg" viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="130" cy="284" rx="64" ry="11" fill="rgba(30, 36, 48, 0.14)"/>
  <g id="m-ov-think" class="ca-m-ov-think">
    <circle cx="202" cy="34" r="17" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2.4"/>
    <text x="202" y="41" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="21" fill="#4F46E5">?</text>
  </g>
  <g id="m-ov-celebrate" class="ca-m-ov-celebrate">
    <path transform="translate(42,34)" d="M 12 0 L 15 9 L 24 12 L 15 15 L 12 24 L 9 15 L 0 12 L 9 9 Z" fill="#F59E0B"/>
    <path transform="translate(194,24)" d="M 14 0 L 18 10 L 28 14 L 18 18 L 14 28 L 10 18 L 0 14 L 10 10 Z" fill="#10B981"/>
  </g>
  <g id="m-rig">
    <path d="M 114 148 L 146 148 L 146 174 L 114 174 Z" fill="#C97E58" stroke="#1E2430" stroke-width="2.4"/>
    <path d="M 114 150 Q 130 163 146 150 L 146 158 Q 130 170 114 158 Z" fill="#A96443"/>
    <path d="M 74 172 Q 130 162 186 172 L 188 274 L 72 274 Z" fill="#F8FAFC" stroke="#1E2430" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M 70 170 Q 94 162 114 166 L 106 274 L 56 274 Q 58 205 70 170 Z" fill="#334E7B" stroke="#1E2430" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M 190 170 Q 166 162 146 166 L 154 274 L 204 274 Q 202 205 190 170 Z" fill="#334E7B" stroke="#1E2430" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M 114 166 L 96 196 L 112 204 L 118 172 Z" fill="#263C63" stroke="#1E2430" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 146 166 L 164 196 L 148 204 L 142 172 Z" fill="#263C63" stroke="#1E2430" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="110" cy="218" r="2.6" fill="#1E293B"/><circle cx="109" cy="242" r="2.6" fill="#1E293B"/>
    <circle cx="150" cy="218" r="2.6" fill="#1E293B"/><circle cx="151" cy="242" r="2.6" fill="#1E293B"/>
    <g id="m-arms-tablet">
      <path d="M 62 182 Q 36 218 52 246 L 90 250 L 94 232 L 72 228 Q 68 212 76 194 Z" fill="#2B426B" stroke="#1E2430" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M 198 182 Q 224 218 208 246 L 170 250 L 166 232 L 188 228 Q 192 212 184 194 Z" fill="#2B426B" stroke="#1E2430" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="82" y="210" width="96" height="66" rx="10" transform="rotate(-6 130 243)" fill="#E2E8F0" stroke="#1E2430" stroke-width="2.5"/>
      <rect x="88" y="216" width="84" height="54" rx="6" transform="rotate(-6 130 243)" fill="#CBD5E1"/>
      <circle cx="96" cy="224" r="3" fill="#334155"/>
      <text x="130" y="248" text-anchor="middle" transform="rotate(-6 130 243)" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="11" fill="#334E7B">eTutor</text>
      <ellipse cx="86" cy="248" rx="14" ry="10" fill="#D9946C" stroke="#1E2430" stroke-width="2.3"/>
      <ellipse cx="174" cy="242" rx="14" ry="10" fill="#D9946C" stroke="#1E2430" stroke-width="2.3"/>
    </g>
    <g id="m-head">
      <ellipse cx="77" cy="108" rx="9" ry="14" fill="#D48860" stroke="#1E2430" stroke-width="2.4"/>
      <ellipse cx="183" cy="108" rx="9" ry="14" fill="#D48860" stroke="#1E2430" stroke-width="2.4"/>
      <path d="M 82 86 Q 82 44 130 44 Q 178 44 178 86 L 176 116 Q 174 156 130 158 Q 86 156 84 116 Z" fill="#DDA07A" stroke="#1E2430" stroke-width="2.6"/>
      <ellipse cx="98" cy="122" rx="9" ry="5" fill="#E07A5F" opacity="0.28"/>
      <ellipse cx="162" cy="122" rx="9" ry="5" fill="#E07A5F" opacity="0.28"/>
      <path d="M 126 116 Q 130 123 135 117" fill="none" stroke="#9C5B3D" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 78 96 Q 74 44 118 32 Q 158 22 180 46 Q 190 66 182 98 Q 176 74 162 66 Q 136 58 104 66 Q 86 72 78 96 Z" fill="#181B22" stroke="#1E2430" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M 108 42 Q 134 34 158 46" fill="none" stroke="#333A48" stroke-width="3" stroke-linecap="round"/>
      <g class="ca-eye-blink">
        <ellipse cx="108" cy="100" rx="10.5" ry="10.5" fill="#FFFFFF" stroke="#1E2430" stroke-width="2.2"/>
        <circle id="m-pupil-l" cx="109" cy="100" r="5.6" fill="#1E1B18"/>
        <circle id="m-glint-l" cx="111.5" cy="97.5" r="2" fill="#FFFFFF"/>
        <ellipse cx="152" cy="100" rx="10.5" ry="10.5" fill="#FFFFFF" stroke="#1E2430" stroke-width="2.2"/>
        <circle id="m-pupil-r" cx="151" cy="100" r="5.6" fill="#1E1B18"/>
        <circle id="m-glint-r" cx="153.5" cy="97.5" r="2" fill="#FFFFFF"/>
      </g>
      <g id="m-happy-eyes" class="ca-m-happy-eyes">
        <circle cx="108" cy="100" r="11" fill="#DDA07A"/><circle cx="152" cy="100" r="11" fill="#DDA07A"/>
        <path d="M 98 102 Q 108 91 118 102" fill="none" stroke="#181B22" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M 142 102 Q 152 91 162 102" fill="none" stroke="#181B22" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <path id="m-brow-l" d="M 94 84 Q 108 79 120 84" fill="none" stroke="#181B22" stroke-width="4.4" stroke-linecap="round"/>
      <path id="m-brow-r" d="M 140 84 Q 152 79 166 84" fill="none" stroke="#181B22" stroke-width="4.4" stroke-linecap="round"/>
      <path id="m-mouth" d="${VISEMES.smile}" fill="none" stroke="#1E2430" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>
</svg>`;
}

export class ClassroomMascotRig {
  constructor(hostEl) {
    this.hostEl = hostEl;
    this.mood = "idle";
    this.talking = false;
    this.rafId = 0;
    this.visemeIdx = 0;
    this.analyser = null;
    this.timeData = null;
    this.hostEl.innerHTML = buildMascotSvg();
    this.els = {
      svg: this.hostEl.querySelector(".ca-mascot-svg"),
      pupilL: this.hostEl.querySelector("#m-pupil-l"),
      pupilR: this.hostEl.querySelector("#m-pupil-r"),
      glintL: this.hostEl.querySelector("#m-glint-l"),
      glintR: this.hostEl.querySelector("#m-glint-r"),
      browL: this.hostEl.querySelector("#m-brow-l"),
      browR: this.hostEl.querySelector("#m-brow-r"),
      mouth: this.hostEl.querySelector("#m-mouth"),
      head: this.hostEl.querySelector("#m-head"),
      arms: this.hostEl.querySelector("#m-arms-tablet")
    };
  }

  _ensureAnalyser(audioEl) {
    if (!audioEl) return null;
    try {
      const srcUrl = audioEl.currentSrc || audioEl.src;
      if (!srcUrl) return null;
      const sameOrigin = new URL(srcUrl, window.location.href).origin === window.location.origin;
      if (!sameOrigin) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!sharedCtx) sharedCtx = new AudioCtx();
      if (sharedCtx.state === "suspended") sharedCtx.resume().catch(() => {});
      let pair = AUDIO_NODES.get(audioEl);
      if (!pair) {
        const srcNode = sharedCtx.createMediaElementSource(audioEl);
        const analyser = sharedCtx.createAnalyser();
        analyser.fftSize = 256;
        srcNode.connect(analyser);
        analyser.connect(sharedCtx.destination);
        pair = { analyser, buf: new Uint8Array(analyser.fftSize) };
        AUDIO_NODES.set(audioEl, pair);
      }
      this.analyser = pair.analyser;
      this.timeData = pair.buf;
      return this.analyser;
    } catch (e) {
      return null;
    }
  }

  setMood(state) {
    this.mood = state || "idle";
    const e = this.els;
    e.svg.classList.remove("is-mood-speaking", "is-mood-waiting", "is-mood-happy", "is-mood-encourage");
    if (this.mood === "speaking" || this.mood === "waiting" || this.mood === "happy" || this.mood === "encourage") {
      e.svg.classList.add(`is-mood-${this.mood}`);
    }
    e.head.setAttribute("transform", "");
    e.arms.setAttribute("transform", "");
    const dx = this.mood === "speaking" ? -2.2 : 0;
    const dy = this.mood === "speaking" ? -0.4 : 0;
    e.pupilL.setAttribute("cx", String(109 + dx));
    e.pupilL.setAttribute("cy", String(100 + dy));
    e.pupilR.setAttribute("cx", String(151 + dx));
    e.pupilR.setAttribute("cy", String(100 + dy));
    e.glintL.setAttribute("cx", String(111.5 + dx));
    e.glintL.setAttribute("cy", String(97.5 + dy));
    e.glintR.setAttribute("cx", String(153.5 + dx));
    e.glintR.setAttribute("cy", String(97.5 + dy));

    if (this.mood === "waiting") {
      e.browL.setAttribute("d", "M 94 84 Q 108 81 120 84");
      e.browR.setAttribute("d", "M 140 77 Q 152 73 166 80");
      e.head.setAttribute("transform", "rotate(2.5 130 120)");
      if (!this.talking) this.setViseme("small");
    } else if (this.mood === "happy") {
      e.browL.setAttribute("d", "M 94 77 Q 108 71 120 77");
      e.browR.setAttribute("d", "M 140 77 Q 152 71 166 77");
      e.arms.setAttribute("transform", "translate(0, -6)");
      if (!this.talking) this.setViseme("smile");
    } else {
      e.browL.setAttribute("d", "M 94 84 Q 108 79 120 84");
      e.browR.setAttribute("d", "M 140 84 Q 152 79 166 84");
      if (!this.talking) this.setViseme("smile");
    }
  }

  setViseme(key) {
    const d = VISEMES[key] || VISEMES.closed;
    this.els.mouth.setAttribute("d", d);
    const isLine = key === "closed" || key === "smile";
    this.els.mouth.setAttribute("fill", isLine ? "none" : "#7F1D1D");
  }

  _sampleRms() {
    if (!this.analyser || !this.timeData) return 0;
    this.analyser.getByteTimeDomainData(this.timeData);
    let sum = 0;
    for (let i = 0; i < this.timeData.length; i++) {
      const v = (this.timeData[i] - 128) / 128;
      sum += v * v;
    }
    return Math.sqrt(sum / this.timeData.length);
  }

  updateFromAmplitude(rms) {
    if (!this.talking) return;
    if (rms < 0.015) this.setViseme("closed");
    else if (rms < 0.04) this.setViseme("small");
    else if (rms < 0.085) this.setViseme("mid");
    else this.setViseme("wide");
  }

  startTalking(audioEl) {
    this.stopTalking();
    this.talking = true;
    this._ensureAnalyser(audioEl);
    this.setViseme("small");
    let lastSignalMs = performance.now();
    let lastStepMs = 0;

    const tick = (now) => {
      if (!this.talking) return;
      const rms = this._sampleRms();
      if (rms >= 0.008) {
        lastSignalMs = now;
        this.updateFromAmplitude(rms);
      } else if (now - lastSignalMs > 260 && now - lastStepMs >= 115) {
        lastStepMs = now;
        this.visemeIdx = (this.visemeIdx + 1) % FALLBACK_SEQ.length;
        this.setViseme(FALLBACK_SEQ[this.visemeIdx]);
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stopTalking() {
    this.talking = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.setViseme(this.mood === "waiting" ? "small" : "smile");
  }
}
