const THEME_KEY = "cikgu_ajar_theme_v1";
const THEMES = ["aurora", "cosmos", "chalk"];
const GLYPHS = ["π", "Σ", "Δ", "√", "∞", "θ", "f(x)", "∝"];

const PALETTES = {
  aurora: {
    dots: ["rgba(37,99,235,0.44)", "rgba(13,148,136,0.42)", "rgba(124,58,237,0.36)", "rgba(217,119,6,0.34)"],
    line: [37, 99, 235],
    pointerLine: [13, 148, 136],
    ripple: [37, 99, 235],
    lineAlpha: 0.16
  },
  cosmos: {
    dots: ["rgba(56,189,248,0.72)", "rgba(167,139,250,0.68)", "rgba(250,204,21,0.58)", "rgba(52,211,153,0.62)"],
    line: [125, 211, 252],
    pointerLine: [167, 139, 250],
    ripple: [56, 189, 248],
    lineAlpha: 0.24
  },
  chalk: {
    dots: ["rgba(248,250,252,0.52)", "rgba(167,243,208,0.5)", "rgba(253,230,138,0.46)", "rgba(191,219,254,0.44)"],
    line: [209, 250, 229],
    pointerLine: [253, 230, 138],
    ripple: [253, 230, 138],
    lineAlpha: 0.17
  }
};

function createNodes(w, h) {
  const count = w < 640 ? 22 : 34;
  return Array.from({ length: count }, (_, i) => {
    const kind = i % 3 === 0 ? "glyph" : (i % 5 === 0 ? "ring" : "dot");
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.48,
      vy: (Math.random() - 0.5) * 0.42,
      r: kind === "ring" ? 7 + Math.random() * 6 : 2.2 + Math.random() * 2.6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.008,
      glyph: GLYPHS[i % GLYPHS.length],
      kind,
      colorIdx: i % 4
    };
  });
}

export function initThemeAndBg(canvasEl, themeBtns = [], cycleBtn = null) {
  let theme = "aurora";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (THEMES.includes(saved)) theme = saved;
  } catch (e) {}

  const applyTheme = (next) => {
    theme = THEMES.includes(next) ? next : "aurora";
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    themeBtns.forEach((b) => {
      const on = b.getAttribute("data-set-theme") === theme;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    if (cycleBtn) {
      const labelMap = { aurora: "Aurora", cosmos: "Kosmos", chalk: "Kapur" };
      cycleBtn.setAttribute("data-active-theme", theme);
      const span = cycleBtn.querySelector(".ca-theme-cycle-lbl");
      if (span) span.textContent = labelMap[theme] || "Tema";
    }
  };

  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.getAttribute("data-set-theme")));
  });
  if (cycleBtn) {
    cycleBtn.addEventListener("click", () => {
      const idx = (THEMES.indexOf(theme) + 1) % THEMES.length;
      applyTheme(THEMES[idx]);
    });
  }
  applyTheme(theme);

  if (!canvasEl) return { setTheme: applyTheme };
  const ctx = canvasEl.getContext("2d");
  if (!ctx) return { setTheme: applyTheme };

  let vw = window.innerWidth || 1280;
  let vh = window.innerHeight || 720;
  let nodes = createNodes(vw, vh);
  const ripples = [];
  const pointer = { x: -9999, y: -9999, active: false };
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const resize = () => {
    vw = Math.max(320, window.innerWidth || 1280);
    vh = Math.max(320, window.innerHeight || 720);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvasEl.width = Math.round(vw * dpr);
    canvasEl.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  window.addEventListener("pointermove", (ev) => {
    pointer.x = ev.clientX;
    pointer.y = ev.clientY;
    pointer.active = true;
  }, { passive: true });
  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  }, { passive: true });
  window.addEventListener("pointerdown", (ev) => {
    if (ripples.length > 6) ripples.shift();
    ripples.push({ x: ev.clientX, y: ev.clientY, r: 8, alpha: 0.55 });
  }, { passive: true });

  const drawFrame = (animate) => {
    const pal = PALETTES[theme] || PALETTES.aurora;
    ctx.clearRect(0, 0, vw, vh);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (animate) {
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 150) {
            const push = ((150 - dist) / 150) * 0.22;
            n.x += (dx / dist) * push;
            n.y += (dy / dist) * push;
          }
        }
        n.x += n.vx;
        n.y += n.vy;
        n.rot += n.vrot;
        if (n.x < -30) n.x = vw + 26;
        if (n.x > vw + 30) n.x = -26;
        if (n.y < -30) n.y = vh + 26;
        if (n.y > vh + 30) n.y = -26;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const d = Math.hypot(n.x - m.x, n.y - m.y);
        if (d < 135) {
          const a = (1 - d / 135) * pal.lineAlpha;
          ctx.strokeStyle = `rgba(${pal.line[0]},${pal.line[1]},${pal.line[2]},${a.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      if (pointer.active) {
        const dp = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (dp < 165) {
          const ap = (1 - dp / 165) * 0.26;
          ctx.strokeStyle = `rgba(${pal.pointerLine[0]},${pal.pointerLine[1]},${pal.pointerLine[2]},${ap.toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      const col = pal.dots[n.colorIdx];
      if (n.kind === "glyph") {
        ctx.save();
        ctx.translate(n.x, n.y);
        ctx.rotate(Math.sin(n.rot) * 0.18);
        ctx.font = '700 15px "JetBrains Mono", monospace';
        ctx.fillStyle = col;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.glyph, 0, 0);
        ctx.restore();
      } else if (n.kind === "ring") {
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let k = ripples.length - 1; k >= 0; k--) {
      const rp = ripples[k];
      ctx.strokeStyle = `rgba(${pal.ripple[0]},${pal.ripple[1]},${pal.ripple[2]},${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      rp.r += 3.8;
      rp.alpha -= 0.016;
      if (rp.alpha <= 0.02) ripples.splice(k, 1);
    }
  };

  let raf = 0;
  const loop = () => {
    if (!document.hidden) drawFrame(true);
    raf = requestAnimationFrame(loop);
  };

  drawFrame(false);
  if (!reduced) raf = requestAnimationFrame(loop);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !reduced && !raf) raf = requestAnimationFrame(loop);
  });

  return { setTheme: applyTheme };
}
