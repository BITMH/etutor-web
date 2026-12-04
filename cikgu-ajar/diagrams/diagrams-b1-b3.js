function quadPath(fn, xMin, xMax, toX, toY, steps = 36) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    pts.push(`${i === 0 ? "M" : "L"}${toX(x).toFixed(1)},${toY(fn(x)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function parabolaShape() {
  const lx = (x) => 110 + x * 24, ly = (y) => 112 - y * 16;
  const rx = (x) => 350 + x * 24, ry = (y) => 70 - y * 16;
  const pPos = quadPath((x) => 0.45 * x * x - 1.2, -3.2, 3.2, lx, ly);
  const pNeg = quadPath((x) => -0.45 * x * x + 1.5, -3.2, 3.2, rx, ry);
  return `<svg viewBox="0 0 470 180" role="img" aria-label="Perbandingan graf parabola">
    <rect x="4" y="4" width="224" height="172" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="242" y="4" width="224" height="172" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">a &gt; 0 : Bentuk U (Senyum)</text>
    <line x1="26" y1="112" x2="206" y2="112" stroke="#94a3b8" stroke-width="1.2"/><line x1="110" y1="30" x2="110" y2="160" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="110" y1="32" x2="110" y2="156" stroke="#2563eb" stroke-dasharray="4 3" stroke-width="1.4"/>
    <path d="${pPos}" fill="none" stroke="#059669" stroke-width="3"/><circle cx="110" cy="${ly(-1.2).toFixed(1)}" r="4.5" fill="#dc2626"/>
    <text x="118" y="148" font-size="10" font-weight="700" fill="#dc2626">Titik Minimum</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">a &lt; 0 : Bentuk n (Masam)</text>
    <line x1="264" y1="112" x2="444" y2="112" stroke="#94a3b8" stroke-width="1.2"/><line x1="350" y1="30" x2="350" y2="160" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="350" y1="32" x2="350" y2="156" stroke="#2563eb" stroke-dasharray="4 3" stroke-width="1.4"/>
    <path d="${pNeg}" fill="none" stroke="#d97706" stroke-width="3"/><circle cx="350" cy="${ry(1.5).toFixed(1)}" r="4.5" fill="#dc2626"/>
    <text x="358" y="46" font-size="10" font-weight="700" fill="#dc2626">Titik Maksimum</text>
  </svg>`;
}

function abcEffect() {
  const toX = (x) => 165 + x * 42, toY = (y) => 145 - y * 22;
  const wide = quadPath((x) => 0.35 * x * x + 0.5, -2.9, 2.9, toX, toY);
  const narrow = quadPath((x) => 1.2 * x * x + 0.5, -1.75, 1.75, toX, toY);
  const shifted = quadPath((x) => 0.65 * (x - 1.4) * (x - 1.4) - 0.5, -0.7, 3.3, toX, toY);
  return `<svg viewBox="0 0 470 185" role="img" aria-label="Kesan perubahan nilai a, b dan c">
    <rect x="4" y="4" width="462" height="177" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="24" y1="145" x2="365" y2="145" stroke="#94a3b8" stroke-width="1.3"/><line x1="165" y1="16" x2="165" y2="170" stroke="#94a3b8" stroke-width="1.3"/>
    <path d="${narrow}" fill="none" stroke="#1e3a8a" stroke-width="2.6"/><path d="${wide}" fill="none" stroke="#0d9488" stroke-width="2.8"/>
    <path d="${shifted}" fill="none" stroke="#d97706" stroke-dasharray="6 4" stroke-width="2.5"/>
    <circle cx="165" cy="${toY(0.5).toFixed(1)}" r="4" fill="#0d9488"/><text x="172" y="130" font-size="10" font-weight="700" fill="#0d9488">(0, c)</text>
    <rect x="330" y="16" width="128" height="92" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="340" y="34" font-size="10" font-weight="800" fill="#1e3a8a">|a| besar: tirus</text>
    <text x="340" y="54" font-size="10" font-weight="800" fill="#0d9488">|a| kecil: lebar</text>
    <text x="340" y="74" font-size="10" font-weight="800" fill="#d97706">b != 0: anjak simetri</text>
    <text x="340" y="94" font-size="10" font-weight="800" fill="#475569">c = pintasan-y</text>
  </svg>`;
}

function rootsGraph() {
  const toX = (x) => 115 + x * 46, toY = (y) => 130 - y * 16;
  const curve = quadPath((x) => x * x - 5 * x + 6, 0.3, 4.7, toX, toY);
  return `<svg viewBox="0 0 470 185" role="img" aria-label="Punca pada pintasan paksi x">
    <rect x="4" y="4" width="462" height="177" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="40" y1="130" x2="415" y2="130" stroke="#475569" stroke-width="1.5"/><line x1="115" y1="16" x2="115" y2="170" stroke="#475569" stroke-width="1.5"/>
    <path d="${curve}" fill="none" stroke="#2563eb" stroke-width="3"/>
    <circle cx="${toX(2).toFixed(1)}" cy="130" r="5" fill="#059669"/><circle cx="${toX(3).toFixed(1)}" cy="130" r="5" fill="#059669"/>
    <circle cx="115" cy="${toY(6).toFixed(1)}" r="4" fill="#d97706"/>
    <text x="${toX(2) - 8}" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">x = 2</text>
    <text x="${toX(3) + 10}" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">x = 3</text>
    <text x="123" y="${toY(6) + 4}" font-size="10" font-weight="700" fill="#d97706">(0, 6)</text>
    <text x="315" y="40" font-size="11" font-weight="800" fill="#1e3a8a">f(x) = x^2 - 5x + 6</text>
    <text x="315" y="58" font-size="10" font-weight="700" fill="#059669">Punca = Pintasan-x (y = 0)</text>
  </svg>`;
}

function sketchSteps() {
  const lx = (x) => 112 + x * 16, ly = (y) => 122 - y * 4.2, rx = (x) => 352 + x * 24, ry = (y) => 128 - y * 14;
  const kes1 = quadPath((x) => -x * x + 2 * x + 15, -3.5, 5.5, lx, ly);
  const kes2 = quadPath((x) => x * x + 1, -2.5, 2.5, rx, ry);
  return `<svg viewBox="0 0 470 185" role="img" aria-label="Lakaran graf kuadratik Kes 1 dan Kes 2">
    <rect x="4" y="4" width="224" height="177" rx="12" fill="#fff" stroke="#cbd5e1"/><rect x="242" y="4" width="224" height="177" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Kes 1: Bersilang Paksi-x</text>
    <line x1="22" y1="122" x2="212" y2="122" stroke="#94a3b8" stroke-width="1.2"/><line x1="112" y1="30" x2="112" y2="165" stroke="#94a3b8" stroke-width="1.2"/>
    <path d="${kes1}" fill="none" stroke="#e11d48" stroke-width="2.8"/>
    <circle cx="${lx(-3).toFixed(1)}" cy="122" r="4" fill="#059669"/><circle cx="${lx(5).toFixed(1)}" cy="122" r="4" fill="#059669"/><circle cx="112" cy="${ly(15).toFixed(1)}" r="4" fill="#2563eb"/>
    <text x="${lx(-3) - 6}" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">-3</text><text x="${lx(5) + 6}" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">5</text>
    <text x="120" y="${ly(15) + 3}" font-size="9.5" font-weight="800" fill="#2563eb">15</text>
    <text x="354" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0d9488">Kes 2: Tiada Pintasan-x</text>
    <line x1="262" y1="128" x2="448" y2="128" stroke="#94a3b8" stroke-width="1.2"/><line x1="352" y1="30" x2="352" y2="165" stroke="#94a3b8" stroke-width="1.2"/>
    <path d="${kes2}" fill="none" stroke="#0d9488" stroke-width="2.8"/>
    <circle cx="352" cy="${ry(1).toFixed(1)}" r="4" fill="#d97706"/><circle cx="${rx(2).toFixed(1)}" cy="${ry(5).toFixed(1)}" r="4" fill="#2563eb"/>
    <text x="360" y="${ry(1) + 4}" font-size="9.5" font-weight="800" fill="#d97706">(0, 1)</text><text x="${rx(2) - 4}" y="${ry(5) - 6}" font-size="9.5" font-weight="800" fill="#2563eb">(2, 5)</text>
  </svg>`;
}

function basePlaceValue() {
  const cols = [["4^3", "64", "2"], ["4^2", "16", "1"], ["4^1", "4", "3"], ["4^0", "1", "2"]];
  const cells = cols.map((c, i) => {
    const x = 28 + i * 104;
    return `<rect x="${x}" y="38" width="96" height="34" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="${x + 48}" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">${c[0]} = ${c[1]}</text>
      <rect x="${x}" y="80" width="96" height="38" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="${x + 48}" y="104" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">${c[2]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual nilai tempat dan nilai digit asas nombor">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Contoh Asas 4: 2132_4 (Digit sah hanya 0, 1, 2, 3)</text>
    ${cells}
    <rect x="28" y="128" width="408" height="30" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="232" y="147" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Nilai Nombor = (2x64) + (1x16) + (3x4) + (2x1) = 158_10</text>
  </svg>`;
}

function baseConversionBridge() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jambatan penukaran asas p ke asas 10 ke asas q">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="22" y="48" width="112" height="58" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <text x="78" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Asas p</text>
    <text x="78" y="92" text-anchor="middle" font-size="10" fill="#334155">cth. 234_5</text>
    <rect x="178" y="48" width="114" height="58" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <text x="235" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Asas 10</text>
    <text x="235" y="92" text-anchor="middle" font-size="10" fill="#334155">Jambatan (69_10)</text>
    <rect x="336" y="48" width="112" height="58" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <text x="392" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Asas q</text>
    <text x="392" y="92" text-anchor="middle" font-size="10" fill="#334155">cth. 105_8</text>
    <path d="M 136 77 L 174 77" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
    <path d="M 294 77 L 332 77" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
    <text x="155" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">Darab kuasa p</text>
    <text x="313" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">Bahagi berulang q</text>
    <text x="235" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Baca baki dari BAWAH ke ATAS untuk membentuk nombor asas q</text>
  </svg>`;
}

function base2Base8Shortcut() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pecahan 3 bit asas 2 kepada asas 8">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Pintas Asas 2 &lt;-&gt; Asas 8 (Himpun 3 Digit Dari Kanan, Berat 4-2-1)</text>
    <rect x="38" y="44" width="118" height="44" rx="10" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="97" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">1 1 0</text><text x="97" y="80" text-anchor="middle" font-size="9.5" fill="#475569">4 + 2 + 0 = 6</text>
    <rect x="176" y="44" width="118" height="44" rx="10" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">1 0 1</text><text x="235" y="80" text-anchor="middle" font-size="9.5" fill="#475569">4 + 0 + 1 = 5</text>
    <rect x="314" y="44" width="118" height="44" rx="10" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="373" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">0 1 1</text><text x="373" y="80" text-anchor="middle" font-size="9.5" fill="#475569">0 + 2 + 1 = 3</text>
    <rect x="85" y="110" width="300" height="40" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="135" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">110101011_2 = 653_8</text>
  </svg>`;
}

function baseArithmetic() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Operasi tambah dan tolak dalam asas n">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Tambah Asas n (cth. Asas 5)</text>
    <text x="116" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">34_5 + 23_5</text>
    <text x="116" y="82" text-anchor="middle" font-size="11" fill="#334155">Sa: 4 + 3 = 7 = 1(5) + 2</text>
    <text x="116" y="106" text-anchor="middle" font-size="11" fill="#334155">Tulis 2, bawa 1 ke lajur 5^1</text>
    <rect x="42" y="122" width="148" height="32" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="116" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Jawapan = 112_5</text>
    <text x="354" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">Tolak Asas n (cth. Asas 6)</text>
    <text x="354" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">51_6 - 24_6</text>
    <text x="354" y="82" text-anchor="middle" font-size="11" fill="#334155">Pinjam 1 dari lajur kiri = +6</text>
    <text x="354" y="106" text-anchor="middle" font-size="11" fill="#334155">(6 + 1) - 4 = 3; 4 - 2 = 2</text>
    <rect x="280" y="122" width="148" height="32" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="354" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Jawapan = 23_6</text>
  </svg>`;
}

function logicStatement() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pernyataan, pengkuantiti dan nilai kebenaran">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="20" y="22" width="205" height="62" rx="10" fill="#ecfdf5" stroke="#059669"/>
    <text x="122" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">PERNYATAAN (Benar / Palsu)</text>
    <text x="122" y="64" text-anchor="middle" font-size="10.5" fill="#0f172a">"5 &gt; 2" (Benar) | "3 + 1 = 9" (Palsu)</text>
    <rect x="245" y="22" width="205" height="62" rx="10" fill="#fef2f2" stroke="#dc2626"/>
    <text x="347" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">BUKAN PERNYATAAN</text>
    <text x="347" y="64" text-anchor="middle" font-size="10.5" fill="#0f172a">Soalan (?), Arahan (!), Algebra (x+1=5)</text>
    <rect x="20" y="100" width="430" height="54" rx="10" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Penafian (~p): Tukar nilai kebenaran dengan "bukan" atau "tidak"</text>
    <text x="235" y="141" text-anchor="middle" font-size="10.5" fill="#334155">Pengkuantiti: "Semua" (mesti 100% benar) vs "Sebilangan" (cukup sekurang-kurangnya 1)</text>
  </svg>`;
}

function logicImplication() {
  const rows = [
    ["Implikasi", "Jika p, maka q", "#eff6ff", "#1e3a8a"],
    ["Akas", "Jika q, maka p", "#ecfdf5", "#065f46"],
    ["Songsangan", "Jika ~p, maka ~q", "#fffbeb", "#92400e"],
    ["Kontrapositif", "Jika ~q, maka ~p", "#fdf2f8", "#9d174d"]
  ];
  const boxes = rows.map((r, i) => {
    const x = i % 2 === 0 ? 22 : 242, y = i < 2 ? 22 : 96;
    return `<rect x="${x}" y="${y}" width="206" height="60" rx="10" fill="${r[2]}" stroke="#cbd5e1"/>
      <text x="${x + 103}" y="${y + 24}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${r[3]}">${r[0]}</text>
      <text x="${x + 103}" y="${y + 45}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">${r[1]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Implikasi, akas, songsangan dan kontrapositif">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>${boxes}
  </svg>`;
}

function logicDeductive() {
  const cols = [
    ["Bentuk I", "Semua A ialah B", "C ialah A", "Maka C ialah B"],
    ["Bentuk II", "Jika p, maka q", "p adalah benar", "Maka q adalah benar"],
    ["Bentuk III", "Jika p, maka q", "Bukan q adalah benar", "Maka bukan p benar"]
  ];
  const boxes = cols.map((c, i) => {
    const x = 18 + i * 148;
    return `<rect x="${x}" y="34" width="138" height="122" rx="10" fill="#f8fafc" stroke="#3b82f6"/>
      <text x="${x + 69}" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">${c[0]}</text>
      <text x="${x + 69}" y="80" text-anchor="middle" font-size="10" fill="#334155">P1: ${c[1]}</text>
      <text x="${x + 69}" y="102" text-anchor="middle" font-size="10" fill="#334155">P2: ${c[2]}</text>
      <line x1="${x + 14}" y1="116" x2="${x + 124}" y2="116" stroke="#cbd5e1"/>
      <text x="${x + 69}" y="138" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">${c[3]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga bentuk hujah deduktif yang sah">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Hujah Deduktif Sah = Memenuhi Salah Satu Bentuk I, II atau III</text>
    ${boxes}
  </svg>`;
}

function logicInductive() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hujah induktif daripada pola khusus ke kesimpulan umum">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="20" y="24" width="188" height="126" rx="10" fill="#fffbeb" stroke="#d97706"/>
    <text x="114" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Premis Khusus (Pola)</text>
    <text x="114" y="72" text-anchor="middle" font-size="11" fill="#0f172a">3 = 2(1)^2 + 1</text>
    <text x="114" y="94" text-anchor="middle" font-size="11" fill="#0f172a">9 = 2(2)^2 + 1</text>
    <text x="114" y="116" text-anchor="middle" font-size="11" fill="#0f172a">19 = 2(3)^2 + 1</text>
    <text x="114" y="138" text-anchor="middle" font-size="10" fill="#475569">Nombor berubah -&gt; n</text>
    <path d="M 216 86 L 252 86" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="260" y="34" width="190" height="106" rx="10" fill="#ecfdf5" stroke="#059669"/>
    <text x="355" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Kesimpulan Umum</text>
    <text x="355" y="86" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">2n^2 + 1</text>
    <text x="355" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">n = 1, 2, 3, ...</text>
  </svg>`;
}

export const DIAGRAMS_B1_B3 = {
  "parabola-shape": parabolaShape,
  "abc-effect": abcEffect,
  "roots-graph": rootsGraph,
  "sketch-steps": sketchSteps,
  "base-place-value": basePlaceValue,
  "base-conversion-bridge": baseConversionBridge,
  "base2-base8-shortcut": base2Base8Shortcut,
  "base-arithmetic": baseArithmetic,
  "logic-statement": logicStatement,
  "logic-implication": logicImplication,
  "logic-deductive": logicDeductive,
  "logic-inductive": logicInductive
};
