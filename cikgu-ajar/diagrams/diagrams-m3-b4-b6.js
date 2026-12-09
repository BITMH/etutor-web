function m3ScaleConcept() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Konsep lukisan berskala dan tafsiran skala satu nisbah en">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Skala = Panjang Lukisan : Panjang Objek Sebenar = 1 : n</text>
    <rect x="26" y="48" width="90" height="72" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <text x="71" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Objek (6 cm)</text>
    <path d="M126 84 L162 84" stroke="#475569" stroke-width="2.2"/>
    <text x="144" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706">1 : 2</text>
    <rect x="172" y="66" width="45" height="36" rx="5" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <text x="194" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Lukisan (3 cm)</text>
    <rect x="242" y="42" width="208" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="346" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Tafsiran Nilai n (Unit Sama)</text>
    <text x="254" y="86" font-size="10" fill="#059669" font-weight="700">n &gt; 1 (cth 1 : 5) -&gt; Lebih KECIL</text>
    <text x="254" y="108" font-size="10" fill="#2563eb" font-weight="700">n = 1 (1 : 1) -&gt; SAMA SAIZ</text>
    <text x="254" y="130" font-size="10" fill="#e11d48" font-weight="700">n &lt; 1 (cth 1 : 1/2) -&gt; Lebih BESAR</text>
    <text x="254" y="148" font-size="9" fill="#64748b">1 m = 100 cm | 1 km = 100 000 cm</text>
  </svg>`;
}

function m3ScaleGrid() {
  const g1 = [0, 1, 2, 3].map((i) => `<line x1="${28 + i * 24}" y1="48" x2="${28 + i * 24}" y2="120" stroke="#cbd5e1"/><line x1="28" y1="${48 + i * 24}" x2="100" y2="${48 + i * 24}" stroke="#cbd5e1"/>`).join("");
  const g2 = [0, 1, 2, 3].map((i) => `<line x1="${154 + i * 32}" y1="44" x2="${154 + i * 32}" y2="140" stroke="#cbd5e1"/><line x1="154" y1="${44 + i * 32}" x2="250" y2="${44 + i * 32}" stroke="#cbd5e1"/>`).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Melukis objek pada grid berbeza saiz dan rumus luas berskala">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">Lukisan Grid Berskala &amp; Penukaran Skala</text>
    ${g1}
    <polygon points="28,120 76,120 28,72" fill="#93c5fd" fill-opacity="0.45" stroke="#2563eb" stroke-width="2"/>
    <text x="64" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Grid 1 cm (2 unit)</text>
    ${g2}
    <polygon points="154,140 218,140 154,76" fill="#6ee7b7" fill-opacity="0.45" stroke="#059669" stroke-width="2"/>
    <text x="202" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Grid 1.5 cm (Skala 1 : 2/3)</text>
    <rect x="272" y="42" width="180" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="362" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Langkah Pantas Grid</text>
    <text x="284" y="86" font-size="9.5" fill="#0f172a">1. Kira panjang unit sebenar</text>
    <text x="284" y="106" font-size="9.5" fill="#0f172a">2. Bahagi nisbah skala n</text>
    <text x="284" y="126" font-size="9.5" fill="#e11d48" font-weight="700">Tukar skala: cari asal dahulu!</text>
    <text x="284" y="145" font-size="9.5" fill="#059669" font-weight="700">Luas Sebenar = Luas Lukisan x n^2</text>
  </svg>`;
}

function m3TrigSides() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sisi hipotenus, bertentangan dan bersebelahan bagi sudut tirus teta">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Nisbah Trigonometri dalam Segi Tiga Bersudut Tegak</text>
    <polygon points="48,146 212,146 48,46" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.2"/>
    <rect x="48" y="132" width="14" height="14" fill="none" stroke="#1e3a8a" stroke-width="1.6"/>
    <path d="M178 146 A34 34 0 0 1 183 128" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="164" y="138" font-size="11" font-weight="800" fill="#dc2626">teta</text>
    <text x="130" y="162" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">Bersebelahan (A)</text>
    <text x="38" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#d97706" transform="rotate(-90 38 96)">Bertentangan (O)</text>
    <text x="142" y="88" font-size="10" font-weight="800" fill="#2563eb" transform="rotate(31 142 88)">Hipotenus (H)</text>
    <rect x="240" y="42" width="212" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="346" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">Takrifan (SOH CAH TOA)</text>
    <text x="256" y="88" font-size="10.5" font-weight="700" fill="#0f172a">sin teta = Bertentangan / Hipotenus</text>
    <text x="256" y="110" font-size="10.5" font-weight="700" fill="#0f172a">kos teta = Bersebelahan / Hipotenus</text>
    <text x="256" y="132" font-size="10.5" font-weight="700" fill="#0f172a">tan teta = Bertentangan / Bersebelahan</text>
    <text x="346" y="150" text-anchor="middle" font-size="9" fill="#64748b">O &amp; A bertukar mengikut sudut tirus dipilih</text>
  </svg>`;
}

function m3TrigSpecial() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sudut khas 30, 45, 60 darjah dan kesan perubahan sudut">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">Sudut Khas 30°, 45°, 60° &amp; Kesan Perubahan Sudut</text>
    <polygon points="28,142 96,142 28,46" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <text x="62" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">1</text>
    <text x="19" y="96" font-size="9.5" font-weight="700" fill="#065f46">v3</text>
    <text x="69" y="90" font-size="9.5" font-weight="700" fill="#065f46">2</text>
    <text x="34" y="74" font-size="9" font-weight="800" fill="#dc2626">30°</text>
    <text x="72" y="136" font-size="9" font-weight="800" fill="#dc2626">60°</text>
    <polygon points="122,142 184,142 122,80" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <text x="153" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">1</text>
    <text x="114" y="114" font-size="9.5" font-weight="700" fill="#1e3a8a">1</text>
    <text x="158" y="106" font-size="9.5" font-weight="700" fill="#1e3a8a">v2</text>
    <text x="158" y="136" font-size="9" font-weight="800" fill="#dc2626">45°</text>
    <rect x="206" y="40" width="246" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="57" font-size="10" font-weight="800" fill="#334155">Nisbah</text>
    <text x="296" y="57" font-size="10" font-weight="800" fill="#1e3a8a">30°</text>
    <text x="354" y="57" font-size="10" font-weight="800" fill="#059669">45°</text>
    <text x="412" y="57" font-size="10" font-weight="800" fill="#7c3aed">60°</text>
    <text x="220" y="77" font-size="10" font-weight="700" fill="#0f172a">sin</text>
    <text x="294" y="77" font-size="10">1/2</text><text x="350" y="77" font-size="10">1/v2</text><text x="408" y="77" font-size="10">v3/2</text>
    <text x="220" y="96" font-size="10" font-weight="700" fill="#0f172a">kos</text>
    <text x="291" y="96" font-size="10">v3/2</text><text x="350" y="96" font-size="10">1/v2</text><text x="411" y="96" font-size="10">1/2</text>
    <text x="220" y="115" font-size="10" font-weight="700" fill="#0f172a">tan</text>
    <text x="291" y="115" font-size="10">1/v3</text><text x="358" y="115" font-size="10">1</text><text x="413" y="115" font-size="10">v3</text>
    <rect x="206" y="130" width="246" height="28" rx="7" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="329" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Bila teta naik: sin &amp; tan NAIK, kos TURUN</text>
  </svg>`;
}

function m3TrigSolve() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aplikasi mencari panjang sisi dan sudut dengan nisbah trigonometri">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Mencari Panjang Sisi, Sudut &amp; Masalah Harian</text>
    <line x1="48" y1="42" x2="48" y2="146" stroke="#334155" stroke-width="3"/>
    <line x1="34" y1="146" x2="188" y2="146" stroke="#334155" stroke-width="2.5"/>
    <line x1="48" y1="54" x2="168" y2="146" stroke="#dc2626" stroke-width="3"/>
    <rect x="48" y="134" width="12" height="12" fill="none" stroke="#334155"/>
    <path d="M138 146 A30 30 0 0 1 144 128" fill="none" stroke="#2563eb" stroke-width="2"/>
    <text x="122" y="138" font-size="10" font-weight="800" fill="#2563eb">teta</text>
    <text x="116" y="92" font-size="10" font-weight="700" fill="#dc2626">Tangga 5 m</text>
    <text x="34" y="102" font-size="10" font-weight="700" fill="#059669" transform="rotate(-90 34 102)">Tinggi h</text>
    <text x="108" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Tapak d</text>
    <rect x="206" y="42" width="246" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="329" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Strategi Penyelesaian</text>
    <text x="218" y="86" font-size="9.5" fill="#0f172a">1. Cari Sisi: Pilih nisbah yg ada sisi</text>
    <text x="230" y="101" font-size="9.5" fill="#2563eb" font-weight="700">diberi &amp; sisi dicari (cth h = 5 sin teta)</text>
    <text x="218" y="122" font-size="9.5" fill="#0f172a">2. Cari Sudut: Guna songsangan kalkulator</text>
    <text x="230" y="137" font-size="9.5" fill="#e11d48" font-weight="700">teta = sin^-1 / kos^-1 / tan^-1 (nisbah)</text>
    <text x="230" y="151" font-size="9" fill="#64748b">1° = 60' (tukar perpuluhan kpd minit)</text>
  </svg>`;
}

function m3CircleAngles() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sudut pada lilitan dan sudut pusat yang dicangkum lengkok sama">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Sudut pada Lilitan &amp; Sudut Pusat (Lengkok Sama)</text>
    <circle cx="96" cy="96" r="54" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
    <circle cx="96" cy="96" r="3" fill="#dc2626"/>
    <polygon points="56,133 136,133 96,42" fill="none" stroke="#059669" stroke-width="1.8"/>
    <polyline points="56,133 96,96 136,133" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="90" y="64" font-size="9.5" font-weight="800" fill="#059669">x</text>
    <text x="90" y="114" font-size="9.5" font-weight="800" fill="#dc2626">2x</text>
    <text x="103" y="96" font-size="9.5" font-weight="800" fill="#dc2626">O</text>
    <text x="48" y="144" font-size="9.5" font-weight="700" fill="#334155">P</text>
    <text x="138" y="144" font-size="9.5" font-weight="700" fill="#334155">Q</text>
    <rect x="174" y="40" width="278" height="118" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="313" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">3 Teorem Teras Lengkok</text>
    <text x="186" y="82" font-size="9.8" fill="#0f172a">1. Sudut pada lilitan dicangkum lengkok</text>
    <text x="198" y="96" font-size="9.8" fill="#059669" font-weight="700">sama adalah SAMA BESAR.</text>
    <text x="186" y="116" font-size="9.8" fill="#0f172a">2. Sudut pusat = 2 x Sudut lilitan.</text>
    <text x="186" y="136" font-size="9.8" fill="#e11d48" font-weight="700">3. Sudut dlm semibulatan = 90°</text>
    <text x="186" y="151" font-size="9" fill="#475569">(Sudut lilitan berkadaran dgn panjang lengkok)</text>
  </svg>`;
}

function m3CyclicQuad() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sisi empat kitaran dan sudut peluaran bertentangan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">Sisi Empat Kitaran (4 Bucu atas Lilitan)</text>
    <circle cx="96" cy="95" r="52" fill="#f8fafc" stroke="#0d9488" stroke-width="2"/>
    <polygon points="62,56 134,58 142,120 56,128" fill="#ccfbf1" fill-opacity="0.45" stroke="#0f766e" stroke-width="2"/>
    <line x1="142" y1="120" x2="178" y2="117" stroke="#dc2626" stroke-width="2"/>
    <text x="51" y="54" font-size="9.5" font-weight="800" fill="#1e3a8a">A (a)</text>
    <text x="136" y="54" font-size="9.5" font-weight="800" fill="#334155">B</text>
    <text x="133" y="134" font-size="9.5" font-weight="800" fill="#334155">C (c)</text>
    <text x="45" y="139" font-size="9.5" font-weight="800" fill="#334155">D</text>
    <text x="160" y="112" font-size="9.5" font-weight="800" fill="#dc2626">e</text>
    <rect x="196" y="40" width="256" height="118" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="324" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">Sifat Wajib Sisi Empat Kitaran</text>
    <text x="208" y="86" font-size="10" font-weight="700" fill="#0f172a">1. Sudut bertentangan = 180°</text>
    <text x="220" y="102" font-size="10" fill="#1e3a8a">a + c = 180°  dan  b + d = 180°</text>
    <text x="208" y="124" font-size="10" font-weight="700" fill="#dc2626">2. Sudut peluaran e = sudut a</text>
    <text x="220" y="140" font-size="9.5" fill="#475569">(Sama dgn sudut pedalaman bertentangan)</text>
  </svg>`;
}

function m3TangentCircle() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tangen bersudut tepat dengan jejari dan teorem tembereng selang-seli">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#be123c">Tangen kepada Bulatan &amp; Tembereng Selang-seli</text>
    <circle cx="96" cy="86" r="46" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
    <line x1="22" y1="132" x2="178" y2="132" stroke="#dc2626" stroke-width="2.2"/>
    <line x1="96" y1="86" x2="96" y2="132" stroke="#059669" stroke-width="2" stroke-dasharray="3 2"/>
    <rect x="96" y="122" width="10" height="10" fill="none" stroke="#059669" stroke-width="1.5"/>
    <polygon points="96,132 136,64 62,56" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
    <text x="103" y="86" font-size="9.5" font-weight="800" fill="#059669">O</text>
    <text x="92" y="146" font-size="9.5" font-weight="800" fill="#dc2626">T</text>
    <text x="122" y="127" font-size="9.5" font-weight="800" fill="#7c3aed">x</text>
    <text x="72" y="66" font-size="9.5" font-weight="800" fill="#7c3aed">x</text>
    <rect x="192" y="40" width="260" height="118" rx="10" fill="#fff1f2" stroke="#fda4af"/>
    <text x="322" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">3 Sifat Utama Tangen</text>
    <text x="204" y="82" font-size="9.8" fill="#0f172a">1. Jejari OT serenjang tangen (90°).</text>
    <text x="204" y="102" font-size="9.8" fill="#0f172a">2. Dua tangen dr titik luar: PA = PB</text>
    <text x="216" y="117" font-size="9.5" fill="#059669" font-weight="700">&amp; sudut di pusat + luar = 180°.</text>
    <text x="204" y="137" font-size="9.8" fill="#7c3aed" font-weight="700">3. Sudut tangen-perentas = sudut</text>
    <text x="216" y="151" font-size="9.5" fill="#7c3aed" font-weight="700">tembereng selang-seli (x = x).</text>
  </svg>`;
}

function m3TangentCombo() {
  const steps = [
    ["1. Kesan Jejari &amp; 90°", "Semibulatan &amp; jejari tangen", "#eff6ff", "#1e3a8a"],
    ["2. Sudut Pusat / Lilitan", "Pusat = 2 x lilitan; sama lengkok", "#ecfdf5", "#065f46"],
    ["3. Sisi Empat Kitaran", "Bertentangan 180°; peluaran sama", "#fffbeb", "#92400e"],
    ["4. Tangen &amp; Perentas", "PA = PB; tembereng selang-seli", "#fff1f2", "#9f1239"]
  ];
  const cards = steps.map((s, i) => {
    const x = 18 + (i % 2) * 222;
    const y = i < 2 ? 42 : 102;
    return `<rect x="${x}" y="${y}" width="212" height="50" rx="9" fill="${s[2]}" stroke="#cbd5e1"/>
      <text x="${x + 106}" y="${y + 21}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${s[3]}">${s[0]}</text>
      <text x="${x + 106}" y="${y + 39}" text-anchor="middle" font-size="9.5" fill="#334155">${s[1]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Peta strategi empat langkah menyelesaikan gabungan sudut dan tangen bulatan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Peta Strategi Masalah Gabungan Sudut &amp; Tangen Bulatan</text>
    ${cards}
  </svg>`;
}

export const DIAGRAMS_M3_B4_B6 = {
  "m3-scale-concept": m3ScaleConcept,
  "m3-scale-grid": m3ScaleGrid,
  "m3-trig-sides": m3TrigSides,
  "m3-trig-special": m3TrigSpecial,
  "m3-trig-solve": m3TrigSolve,
  "m3-circle-angles": m3CircleAngles,
  "m3-cyclic-quad": m3CyclicQuad,
  "m3-tangent-circle": m3TangentCircle,
  "m3-tangent-combo": m3TangentCombo
};
