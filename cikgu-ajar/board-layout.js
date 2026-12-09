const DESKTOP_PRESETS = [
  [{ x: 75, y: 115, rot: -2.0 }, { x: 775, y: 65, rot: 1.5 }, { x: 1485, y: 145, rot: -1.6 }, { x: 2195, y: 85, rot: 1.8 }, { x: 2180, y: 885, rot: -1.7 }, { x: 1475, y: 955, rot: 1.6 }, { x: 785, y: 875, rot: -1.5 }, { x: 85, y: 945, rot: 1.9 }],
  [{ x: 80, y: 920, rot: -1.8 }, { x: 75, y: 110, rot: 1.7 }, { x: 780, y: 75, rot: -1.4 }, { x: 1490, y: 140, rot: 1.9 }, { x: 2190, y: 90, rot: -1.6 }, { x: 2185, y: 895, rot: 1.5 }, { x: 1480, y: 950, rot: -1.8 }, { x: 775, y: 885, rot: 1.4 }],
  [{ x: 80, y: 120, rot: -1.7 }, { x: 80, y: 930, rot: 1.8 }, { x: 780, y: 890, rot: -1.5 }, { x: 785, y: 85, rot: 1.6 }, { x: 1485, y: 110, rot: -1.8 }, { x: 1490, y: 925, rot: 1.7 }, { x: 2190, y: 895, rot: -1.6 }, { x: 2195, y: 95, rot: 1.5 }],
  [{ x: 2190, y: 100, rot: 1.8 }, { x: 1485, y: 145, rot: -1.5 }, { x: 780, y: 75, rot: 1.7 }, { x: 80, y: 130, rot: -1.9 }, { x: 85, y: 935, rot: 1.5 }, { x: 785, y: 880, rot: -1.6 }, { x: 1490, y: 945, rot: 1.8 }, { x: 2185, y: 890, rot: -1.4 }]
];

const MOBILE_PRESETS = [
  [{ x: 40, y: 45, rot: -1.7 }, { x: 550, y: 80, rot: 1.5 }, { x: 555, y: 725, rot: -1.6 }, { x: 45, y: 760, rot: 1.7 }, { x: 40, y: 1405, rot: -1.4 }, { x: 550, y: 1440, rot: 1.6 }, { x: 555, y: 2085, rot: -1.5 }, { x: 45, y: 2115, rot: 1.4 }],
  [{ x: 550, y: 45, rot: 1.6 }, { x: 40, y: 85, rot: -1.7 }, { x: 45, y: 725, rot: 1.5 }, { x: 555, y: 765, rot: -1.6 }, { x: 550, y: 1405, rot: 1.7 }, { x: 40, y: 1445, rot: -1.5 }, { x: 45, y: 2085, rot: 1.6 }, { x: 555, y: 2120, rot: -1.4 }],
  [{ x: 40, y: 45, rot: -1.5 }, { x: 40, y: 725, rot: 1.6 }, { x: 45, y: 1405, rot: -1.7 }, { x: 45, y: 2085, rot: 1.5 }, { x: 550, y: 2120, rot: -1.6 }, { x: 555, y: 1440, rot: 1.4 }, { x: 550, y: 760, rot: -1.5 }, { x: 550, y: 80, rot: 1.7 }],
  [{ x: 550, y: 45, rot: 1.5 }, { x: 555, y: 725, rot: -1.6 }, { x: 550, y: 1405, rot: 1.7 }, { x: 550, y: 2085, rot: -1.4 }, { x: 40, y: 2115, rot: 1.6 }, { x: 45, y: 1440, rot: -1.5 }, { x: 40, y: 760, rot: 1.4 }, { x: 45, y: 80, rot: -1.7 }]
];

export function seedFromLesson(lessonId) {
  const m = { "1-1a": 0, "1-1b": 1, "1-1c": 2, "1-1d": 3 };
  if (Object.prototype.hasOwnProperty.call(m, lessonId)) return m[lessonId];
  return String(lessonId || "").split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
}

export function computeBoardLayout(totalCards, isMobile, lessonId) {
  const n = Math.max(1, Number(totalCards) || 8);
  const seed = seedFromLesson(lessonId);
  const cardW = isMobile ? 445 : 560;
  const stageW = isMobile ? 1040 : 2860;
  const cols = isMobile ? 2 : 4;

  if (n === 8) {
    return {
      coords: (isMobile ? MOBILE_PRESETS : DESKTOP_PRESETS)[seed % 4],
      stageW,
      stageH: isMobile ? 2760 : 1660,
      cardW,
      seed,
      cols,
      serpentine: false
    };
  }

  const colXs = isMobile ? [40, 550] : [75, 780, 1485, 2190];
  const baseTop = isMobile ? 55 : 85;
  const rowPitch = isMobile ? 620 : 650;
  const rows = Math.ceil(n / cols);
  const coords = [];

  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / cols);
    const posInRow = i % cols;
    const col = row % 2 === 0 ? posInRow : cols - 1 - posInRow;
    const yWave = ((col % 2 === 0 ? -1 : 1) * (isMobile ? 16 : 24));
    const rot = Number((((i + seed) % 2 === 0 ? -1 : 1) * (1.1 + ((i * 3) % 5) * 0.15)).toFixed(2));
    coords.push({ x: colXs[col], y: baseTop + row * rowPitch + yWave, rot, row });
  }

  return {
    coords,
    stageW,
    stageH: baseTop + rows * rowPitch + 120,
    cardW,
    seed,
    cols,
    serpentine: true
  };
}

export function packSerpentineRows(totalCards, cols) {
  const gapY = 92;
  let prevRowBottom = 0;
  const totalRows = Math.ceil(totalCards / cols);
  for (let r = 0; r < totalRows; r++) {
    const rowCards = [];
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c + 1;
      const card = idx <= totalCards ? document.getElementById(`caZone${idx}`) : null;
      if (card) rowCards.push(card);
    }
    if (!rowCards.length) continue;
    if (r > 0) {
      const minTop = Math.min(...rowCards.map((c) => c.offsetTop));
      const shift = prevRowBottom + gapY - minTop;
      if (shift !== 0) {
        rowCards.forEach((c) => { c.style.top = `${c.offsetTop + shift}px`; });
      }
    }
    prevRowBottom = Math.max(...rowCards.map((c) => c.offsetTop + c.offsetHeight));
  }
}
