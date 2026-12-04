import { ClassroomMascotRig } from "./mascot-rig.js";
import { computeBoardLayout, packSerpentineRows } from "./board-layout.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const ARROW_COLORS = ["#2563eb", "#0d9488", "#0284c7", "#d97706", "#ea580c", "#059669", "#16a34a", "#e11d48"];

function edgeAnchor(r, tx, ty) {
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;
  const dx = tx - cx;
  const dy = ty - cy;
  const sx = Math.abs(dx) > 1e-4 ? (r.w / 2 + 12) / Math.abs(dx) : 1e6;
  const sy = Math.abs(dy) > 1e-4 ? (r.h / 2 + 12) / Math.abs(dy) : 1e6;
  const t = Math.min(sx, sy);
  return { x: cx + dx * t, y: cy + dy * t };
}

function makeSvg(tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.keys(attrs).forEach((k) => el.setAttribute(k, String(attrs[k])));
  return el;
}

export class BoardCamera {
  constructor(viewportEl, canvasEl, zoomOutBtn) {
    this.vp = viewportEl;
    this.canvas = canvasEl;
    this.btnOut = zoomOutBtn;
    this.lessonId = "1-1a";
    this.totalCards = 8;
    this.focus = "overview";
    this.stageW = 2860;
    this.stageH = 1660;
    this.resizeTimer = null;
    this.hopTimer = null;
    this.mascotRig = null;
  }

  _ensureMascot() {
    let m = document.getElementById("caBoardMascot");
    if (m && this.mascotRig) return m;
    if (this.mascotRig) this.mascotRig.stopTalking();
    m = document.createElement("button");
    m.type = "button";
    m.id = "caBoardMascot";
    m.className = "ca-board-mascot";
    m.setAttribute("aria-label", "Cikgu Hadi · Klik untuk Tanya Cikgu AI");
    m.innerHTML =
      '<span class="ca-mascot-bubble" id="caMascotBubble">Klik kad untuk mula!</span>' +
      '<div class="ca-mascot-avatar-wrap"><div class="ca-mascot-svg-host" id="caMascotSvgHost"></div>' +
      '<span class="ca-mascot-waves" aria-hidden="true"><i></i><i></i><i></i></span></div>';
    this.canvas.appendChild(m);
    this.mascotRig = new ClassroomMascotRig(m.querySelector("#caMascotSvgHost"));
    return m;
  }

  positionMascot(cardNum, instant = false) {
    const mascot = this._ensureMascot();
    const el = document.getElementById(`caZone${cardNum}`);
    if (!el) return null;
    const vw = this.vp.clientWidth || window.innerWidth;
    const stackUnder = vw < 980;
    const w = el.offsetWidth || (vw < 700 ? 445 : 560);
    const h = el.offsetHeight || 420;
    let mx = 0;
    let my = 0;
    let mw = 156;
    let mh = 168;
    if (stackUnder) {
      mw = 160;
      mh = 122;
      mx = el.offsetLeft + Math.round((w - mw) / 2);
      my = el.offsetTop + h + 8;
      mascot.classList.remove("is-flip");
    } else if (el.offsetLeft < 180) {
      mx = el.offsetLeft + w + 24;
      my = Math.max(24, el.offsetTop + h - 168);
      mascot.classList.add("is-flip");
    } else {
      mx = el.offsetLeft - 168;
      my = Math.max(24, el.offsetTop + h - 168);
      mascot.classList.remove("is-flip");
    }
    if (instant) {
      mascot.style.transition = "none";
      mascot.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
      void mascot.offsetWidth;
      mascot.style.transition = "";
    } else {
      mascot.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
      mascot.classList.remove("is-hopping");
      void mascot.offsetWidth;
      mascot.classList.add("is-hopping");
      clearTimeout(this.hopTimer);
      this.hopTimer = setTimeout(() => mascot.classList.remove("is-hopping"), 680);
    }
    return { x: mx, y: my, w: mw, h: mh };
  }

  setMascotState(state, bubbleText) {
    const mascot = this._ensureMascot();
    mascot.classList.remove("is-speaking", "is-waiting", "is-happy", "is-encourage");
    if (state === "speaking" || state === "waiting" || state === "happy" || state === "encourage") {
      mascot.classList.add(`is-${state}`);
    }
    if (this.mascotRig) this.mascotRig.setMood(state);
    const bubble = document.getElementById("caMascotBubble");
    if (bubble && bubbleText !== undefined) bubble.textContent = bubbleText;
  }

  startMascotTalking(audioEl) {
    this._ensureMascot();
    if (this.mascotRig) this.mascotRig.startTalking(audioEl);
  }

  stopMascotTalking() {
    if (this.mascotRig) this.mascotRig.stopTalking();
  }

  applyLessonLayout(lessonId, focusTarget = "overview", totalCards = 8) {
    this.lessonId = lessonId || "1-1a";
    this.totalCards = Math.max(1, Number(totalCards) || 8);
    const isMobile = this.vp.clientWidth > 0 && this.vp.clientWidth < 700;
    const layout = computeBoardLayout(this.totalCards, isMobile, this.lessonId);
    this.stageW = layout.stageW;
    this.stageH = layout.stageH;

    this.canvas.style.width = `${this.stageW}px`;
    this.canvas.style.height = `${this.stageH}px`;

    const coords = layout.coords;
    const seed = layout.seed;
    let maxBottom = this.stageH;

    for (let i = 1; i <= this.totalCards; i++) {
      const card = document.getElementById(`caZone${i}`);
      if (!card) continue;
      const p = coords[i - 1] || coords[coords.length - 1];
      const jx = ((seed * 13 + i * 29) % 19) - 9;
      const jy = ((seed * 17 + i * 23) % 17) - 8;
      const jrot = ((((seed + i * 7) % 9) - 4) * 0.1).toFixed(2);
      card.style.left = `${p.x + jx}px`;
      card.style.top = `${p.y + jy}px`;
      card.style.width = `${layout.cardW}px`;
      card.style.maxHeight = "";
      card.style.setProperty("--card-rot", `${(p.rot + Number(jrot)).toFixed(2)}deg`);
    }

    if (layout.serpentine) packSerpentineRows(this.totalCards, layout.cols);
    for (let i = 1; i <= this.totalCards; i++) {
      const card = document.getElementById(`caZone${i}`);
      if (card) maxBottom = Math.max(maxBottom, card.offsetTop + card.offsetHeight + 110);
    }
    if (maxBottom > this.stageH) {
      this.stageH = maxBottom;
      this.canvas.style.height = `${this.stageH}px`;
    }

    this._renderArrows();
    this._ensureMascot();
    if (focusTarget === "overview") {
      this.positionMascot(1, true);
      this.fitOverview(true);
    } else {
      this.focusZone(Number(focusTarget), true);
    }
  }

  _renderArrows() {
    let svg = document.getElementById("caArrowsSvg");
    if (!svg) {
      svg = makeSvg("svg", { id: "caArrowsSvg", class: "ca-arrows-svg", "aria-hidden": "true" });
      this.canvas.prepend(svg);
    }
    svg.setAttribute("viewBox", `0 0 ${this.stageW} ${this.stageH}`);
    svg.setAttribute("width", String(this.stageW));
    svg.setAttribute("height", String(this.stageH));
    svg.innerHTML = "";

    const rects = [];
    for (let i = 1; i <= this.totalCards; i++) {
      const el = document.getElementById(`caZone${i}`);
      if (!el) return;
      rects.push({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
    }

    for (let i = 0; i < rects.length - 1; i++) {
      const a = rects[i], b = rects[i + 1];
      const p1 = edgeAnchor(a, b.x + b.w / 2, b.y + b.h / 2);
      const p2 = edgeAnchor(b, a.x + a.w / 2, a.y + a.h / 2);
      const dx = p2.x - p1.x, dy = p2.y - p1.y, len = Math.hypot(dx, dy) || 1;
      const bend = (i % 2 === 0 ? 1 : -1) * Math.min(95, Math.max(48, len * 0.16));
      const nx = -dy / len, ny = dx / len;
      const c1x = p1.x + dx * 0.34 + nx * bend, c1y = p1.y + dy * 0.34 + ny * bend;
      const c2x = p1.x + dx * 0.68 + nx * bend, c2y = p1.y + dy * 0.68 + ny * bend;
      const color = ARROW_COLORS[i % ARROW_COLORS.length];
      const d = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      svg.appendChild(makeSvg("path", { d, fill: "none", stroke: color, "stroke-width": "10", "stroke-linecap": "round", opacity: "0.14" }));
      svg.appendChild(makeSvg("path", { d, class: "ca-arrow-main", "data-arrow-to": String(i + 2), fill: "none", stroke: color, "stroke-width": "5", "stroke-dasharray": "14 9", "stroke-linecap": "round" }));
      const ang = Math.atan2(p2.y - c2y, p2.x - c2x), hLen = 22;
      const hx1 = p2.x - hLen * Math.cos(ang - 0.52), hy1 = p2.y - hLen * Math.sin(ang - 0.52);
      const hx2 = p2.x - hLen * Math.cos(ang + 0.52), hy2 = p2.y - hLen * Math.sin(ang + 0.52);
      svg.appendChild(makeSvg("path", { d: `M ${hx1.toFixed(1)} ${hy1.toFixed(1)} L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} L ${hx2.toFixed(1)} ${hy2.toFixed(1)}`, fill: "none", stroke: color, "stroke-width": "5.5", "stroke-linecap": "round", "stroke-linejoin": "round" }));
      const mx = 0.125 * (p1.x + 3 * c1x + 3 * c2x + p2.x), my = 0.125 * (p1.y + 3 * c1y + 3 * c2y + p2.y);
      svg.appendChild(makeSvg("rect", { x: (mx - 28).toFixed(1), y: (my - 14).toFixed(1), width: "56", height: "28", rx: "14", fill: "#ffffff", stroke: color, "stroke-width": "2.5" }));
      const lbl = makeSvg("text", { x: mx.toFixed(1), y: (my + 5).toFixed(1), "text-anchor": "middle", fill: color, "font-size": "14", "font-weight": "800" });
      lbl.textContent = `${i + 1} -> ${i + 2}`;
      svg.appendChild(lbl);
    }
  }

  _setTransform(tx, ty, scale, instant) {
    if (instant) this.canvas.classList.add("is-instant");
    this.canvas.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(5)})`;
    if (instant) {
      void this.canvas.offsetWidth;
      this.canvas.classList.remove("is-instant");
    }
  }

  fitOverview(instant = false) {
    this.focus = "overview";
    const vw = this.vp.clientWidth || window.innerWidth;
    const vh = this.vp.clientHeight || window.innerHeight - 120;
    const isMob = vw < 700;
    const scale = Math.min((vw - (isMob ? 20 : 48)) / this.stageW, (vh - (isMob ? 20 : 36)) / this.stageH);
    const tx = (vw - this.stageW * scale) / 2;
    const ty = (vh - this.stageH * scale) / 2;
    this.canvas.setAttribute("data-focus", "overview");
    this.canvas.querySelectorAll(".ca-zone").forEach((el) => el.classList.remove("is-focused"));
    this.canvas.querySelectorAll(".ca-arrow-main").forEach((el) => el.classList.remove("is-active-arrow"));
    if (this.btnOut) this.btnOut.hidden = true;
    this._setTransform(tx, ty, scale, instant);
  }

  focusZone(zNum, instant = false) {
    const z = Math.max(1, Math.min(this.totalCards, Number(zNum) || 1));
    const el = document.getElementById(`caZone${z}`);
    if (!el) return;
    this.focus = String(z);
    const mRect = this.positionMascot(z, instant);
    const vw = this.vp.clientWidth || window.innerWidth;
    const vh = this.vp.clientHeight || window.innerHeight - 120;
    const w = el.offsetWidth || (vw < 700 ? 445 : 560);
    const h = el.offsetHeight || 420;
    const minX = mRect ? Math.min(el.offsetLeft, mRect.x) : el.offsetLeft;
    const maxX = mRect ? Math.max(el.offsetLeft + w, mRect.x + mRect.w) : el.offsetLeft + w;
    const minY = mRect ? Math.min(el.offsetTop, mRect.y) : el.offsetTop;
    const maxY = mRect ? Math.max(el.offsetTop + h, mRect.y + mRect.h) : el.offsetTop + h;
    const boxW = maxX - minX;
    const boxH = maxY - minY;
    const padX = vw < 700 ? 12 : (vw < 980 ? 24 : 52);
    const padY = vw < 700 ? 14 : 24;
    const scale = Math.min((vw - padX * 2) / boxW, (vh - padY * 2) / boxH, 1.32);
    const tx = vw / 2 - ((minX + maxX) / 2) * scale;
    const ty = vh / 2 - ((minY + maxY) / 2) * scale;

    this.canvas.setAttribute("data-focus", String(z));
    this.canvas.querySelectorAll(".ca-zone").forEach((c) => c.classList.toggle("is-focused", c === el));
    this.canvas.querySelectorAll(".ca-arrow-main").forEach((a) => {
      a.classList.toggle("is-active-arrow", a.getAttribute("data-arrow-to") === String(z));
    });
    if (this.btnOut) this.btnOut.hidden = false;
    this._setTransform(tx, ty, scale, instant);
  }

  refitCurrent() {
    if (this.focus === "overview") return;
    this._renderArrows();
    this.focusZone(Number(this.focus), false);
  }

  handleResize() {
    clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => this.applyLessonLayout(this.lessonId, this.focus, this.totalCards), 120);
  }
}
