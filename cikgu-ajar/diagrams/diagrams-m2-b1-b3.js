function m2PatternPascal() {
  const rows = [
    ["1"],
    ["1", "1"],
    ["1", "2", "1"],
    ["1", "3", "3", "1"],
    ["1", "4", "6", "4", "1"]
  ];
  const cells = rows.map((r, ri) =>
    r.map((val, ci) => {
      const cx = 128 + (ci - (r.length - 1) / 2) * 32;
      const cy = 54 + ri * 23;
      const fill = ri === 4 ? "#dbeafe" : "#f8fafc";
      const stroke = ri === 4 ? "#2563eb" : "#94a3b8";
      return `<rect x="${cx - 13}" y="${cy - 11}" width="26" height="19" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
        <text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${val}</text>`;
    }).join("")
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rajah Segi Tiga Pascal dan Nombor Fibonacci">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Pola Nombor: Segi Tiga Pascal &amp; Fibonacci</text>
    ${cells}
    <rect x="242" y="42" width="208" height="52" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="346" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Petua Segi Tiga Pascal</text>
    <text x="346" y="79" text-anchor="middle" font-size="9.5" fill="#334155">Nombor bawah = hasil tambah 2 atas</text>
    <rect x="242" y="102" width="208" height="54" rx="9" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="346" y="121" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Nombor Fibonacci</text>
    <text x="346" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">0, 1, 1, 2, 3, 5, 8, 13, ...</text>
  </svg>`;
}

function m2SequenceRule() {
  const nums = ["5", "9", "13", "17", "21"];
  const boxes = nums.map((n, i) => {
    const x = 34 + i * 84;
    return `<rect x="${x}" y="48" width="54" height="34" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="${x + 27}" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">${n}</text>`;
  }).join("");
  const arcs = [0, 1, 2, 3].map((i) => {
    const x1 = 61 + i * 84;
    const x2 = x1 + 84;
    return `<path d="M${x1} 45 Q${(x1 + x2) / 2} 28 ${x2} 45" fill="none" stroke="#059669" stroke-width="1.8"/>
      <text x="${(x1 + x2) / 2}" y="33" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">+4</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jujukan nombor dengan pola operasi tetap tambah 4">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="21" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Jujukan Nombor: Pola Operasi Tetap</text>
    ${arcs}${boxes}
    <rect x="24" y="98" width="204" height="58" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="126" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Jujukan (+ / - tetap)</text>
    <text x="126" y="138" text-anchor="middle" font-size="9.5" fill="#334155">19, 13, 7, 1, -5  (tolak 6 setiap langkah)</text>
    <rect x="242" y="98" width="204" height="58" rx="9" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="344" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Jujukan (x / bahagi tetap)</text>
    <text x="344" y="138" text-anchor="middle" font-size="9.5" fill="#334155">320, 160, 80, 40  (bahagi 2 setiap langkah)</text>
  </svg>`;
}

function m2NthTermPattern() {
  const rows = [
    ["Sebutan 1 (n=1)", "5", "4(1) + 1"],
    ["Sebutan 2 (n=2)", "9", "4(2) + 1"],
    ["Sebutan 3 (n=3)", "13", "4(3) + 1"],
    ["Sebutan ke-n", "Tn", "4n + 1"]
  ];
  const tr = rows.map((r, i) => {
    const y = 44 + i * 27;
    const bg = i === 3 ? "#fef3c7" : "#f8fafc";
    const fc = i === 3 ? "#92400e" : "#0f172a";
    return `<rect x="24" y="${y}" width="422" height="23" rx="6" fill="${bg}" stroke="#cbd5e1"/>
      <text x="95" y="${y + 15}" text-anchor="middle" font-size="10" font-weight="700" fill="${fc}">${r[0]}</text>
      <text x="235" y="${y + 15}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">${r[1]}</text>
      <text x="365" y="${y + 15}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${fc}">${r[2]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual generalisasi pola kepada ungkapan algebra sebutan ke-n">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Generalisasi Pola &amp; Rumus Sebutan ke-n (Tn)</text>
    ${tr}
    <text x="235" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">Ganti nilai n untuk mencari sebarang sebutan tanpa menyenaraikan semua nombor</text>
  </svg>`;
}

function m2AlgebraExpansion() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Model luas kembangan dua kurungan algebra">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Kembangan Dua Kurungan: Model Luas (a + b)(c + d)</text>
    <text x="108" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">c</text>
    <text x="184" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">d</text>
    <text x="48" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">a</text>
    <text x="48" y="123" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">b</text>
    <rect x="64" y="50" width="88" height="44" fill="#dbeafe" stroke="#2563eb"/>
    <text x="108" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">ac</text>
    <rect x="152" y="50" width="66" height="44" fill="#ecfdf5" stroke="#10b981"/>
    <text x="185" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">ad</text>
    <rect x="64" y="94" width="88" height="44" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="108" y="120" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">bc</text>
    <rect x="152" y="94" width="66" height="44" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="185" y="120" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">bd</text>
    <rect x="236" y="48" width="214" height="106" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="343" y="69" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Identiti Kembangan Khas</text>
    <text x="343" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">(a + b)^2 = a^2 + 2ab + b^2</text>
    <text x="343" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">(a - b)^2 = a^2 - 2ab + b^2</text>
    <text x="343" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#e11d48">(a + b)(a - b) = a^2 - b^2</text>
  </svg>`;
}

function m2AlgebraFactorisation() {
  const cards = [
    ["1. Keluar FSTB", "6x^2 + 9x = 3x(2x + 3)", "#eff6ff", "#1e3a8a"],
    ["2. Beza Kuasa Dua", "a^2 - b^2 = (a + b)(a - b)", "#ecfdf5", "#065f46"],
    ["3. Darab Silang", "ax^2 + bx + c = (px+q)(rx+s)", "#fffbeb", "#92400e"],
    ["4. Kumpulan 4 Sebutan", "pq+pr+sq+sr = (p+s)(q+r)", "#f5f3ff", "#5b21b6"]
  ];
  const grid = cards.map((c, i) => {
    const x = i % 2 === 0 ? 20 : 242;
    const y = i < 2 ? 42 : 104;
    return `<rect x="${x}" y="${y}" width="208" height="52" rx="9" fill="${c[2]}" stroke="#cbd5e1"/>
      <text x="${x + 104}" y="${y + 20}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${c[3]}">${c[0]}</text>
      <text x="${x + 104}" y="${y + 39}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">${c[1]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat kaedah pemfaktoran ungkapan algebra">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">4 Teknik Pemfaktoran Ungkapan Algebra</text>
    ${grid}
  </svg>`;
}

function m2AlgebraicFractions() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hukum operasi tambah tolak darab dan bahagi pecahan algebra">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Operasi Asas Pecahan Algebra</text>
    <rect x="20" y="42" width="206" height="114" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="123" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Tambah &amp; Tolak</text>
    <text x="123" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">1. Cari GSTK penyebut</text>
    <text x="123" y="109" text-anchor="middle" font-size="10" fill="#334155">2. Samakan penyebut</text>
    <text x="123" y="130" text-anchor="middle" font-size="10" fill="#334155">3. Gabung pengangka (kurungan!)</text>
    <rect x="244" y="42" width="206" height="114" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="347" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Darab &amp; Bahagi</text>
    <text x="347" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">1. Bahagi -&gt; darab songsangan</text>
    <text x="347" y="109" text-anchor="middle" font-size="10" fill="#334155">2. Faktorkan pengangka &amp; penyebut</text>
    <text x="347" y="130" text-anchor="middle" font-size="10" fill="#334155">3. Mansuhkan faktor sepunya</text>
  </svg>`;
}

function m2FormulaSubject() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Menukar perkara rumus menggunakan operasi songsang">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Menukar Perkara Rumus: Operasi Songsang Seimbang</text>
    <rect x="26" y="44" width="176" height="52" rx="9" fill="#eff6ff" stroke="#2563eb"/>
    <text x="114" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Perkara Rumus Asal</text>
    <text x="114" y="85" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">J = 3x + 4y</text>
    <path d="M206 70 L264 70" stroke="#475569" stroke-width="2.4"/>
    <polygon points="262,65 272,70 262,75" fill="#475569"/>
    <text x="238" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#059669">Asing x</text>
    <rect x="274" y="44" width="170" height="52" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="359" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Perkara Rumus Baharu</text>
    <text x="359" y="85" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">x = (J - 4y) / 3</text>
    <rect x="26" y="110" width="418" height="46" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Petua: (+) songsang (-), (x) songsang (bahagi); hapus pecahan dengan darab penyebut</text>
    <text x="235" y="146" text-anchor="middle" font-size="9.5" fill="#475569">Perkara rumus mesti tunggal di sebelah kiri dengan pekali 1</text>
  </svg>`;
}

function m2FormulaPowerRoot() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Menukar perkara rumus melibatkan kuasa dua dan punca kuasa dua">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">Perkara Rumus Kuasa &amp; Punca + Gantian Nilai</text>
    <rect x="22" y="44" width="204" height="60" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="124" y="65" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Kuasa Dua &lt;-&gt; Punca Kuasa</text>
    <text x="124" y="85" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">V = pi r^2 h  -&gt;  r = punca(V / pi h)</text>
    <rect x="244" y="44" width="204" height="60" rx="9" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="346" y="65" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Punca &lt;-&gt; Kuasa Dua</text>
    <text x="346" y="85" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">y = punca(x + 2)  -&gt;  x = y^2 - 2</text>
    <rect x="22" y="116" width="426" height="40" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Asingkan sebutan kuasa atau punca dahulu sebelum mengambil punca atau kuasa dua!</text>
  </svg>`;
}

export const DIAGRAMS_M2_B1_B3 = {
  "m2-pattern-pascal": m2PatternPascal,
  "m2-sequence-rule": m2SequenceRule,
  "m2-nth-term-pattern": m2NthTermPattern,
  "m2-algebra-expansion": m2AlgebraExpansion,
  "m2-algebra-factorisation": m2AlgebraFactorisation,
  "m2-algebraic-fractions": m2AlgebraicFractions,
  "m2-formula-subject": m2FormulaSubject,
  "m2-formula-power-root": m2FormulaPowerRoot
};
