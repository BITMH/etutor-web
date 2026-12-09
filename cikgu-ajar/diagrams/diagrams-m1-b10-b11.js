function m1PerimeterShapes() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Konsep perimeter bentuk gabungan dan sisi selari tersembunyi">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Perimeter: Jumlah Panjang Semua Sisi Luar Sahaja</text>
    <path d="M36 42 H156 V82 H96 V136 H36 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
    <text x="96" y="37" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">12 m</text>
    <text x="28" y="92" text-anchor="end" font-size="9.5" font-weight="700" fill="#1e3a8a">9 m</text>
    <text x="66" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">5 m</text>
    <text x="103" y="112" font-size="9" font-weight="700" fill="#d97706">4 m</text>
    <text x="126" y="95" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">x = 7 m</text>
    <text x="163" y="65" font-size="9" font-weight="700" fill="#dc2626">y = 5 m</text>
    <rect x="210" y="38" width="242" height="118" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="331" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Langkah Cari Sisi Hilang</text>
    <text x="331" y="76" text-anchor="middle" font-size="9.5" fill="#dc2626">x = 12 - 5 = 7 m (mendatar)</text>
    <text x="331" y="94" text-anchor="middle" font-size="9.5" fill="#dc2626">y = 9 - 4 = 5 m (menegak)</text>
    <line x1="228" y1="106" x2="434" y2="106" stroke="#e2e8f0"/>
    <text x="331" y="123" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">P = 12 + 9 + 5 + 4 + 7 + 5 = 42 m</text>
    <text x="331" y="142" text-anchor="middle" font-size="9" fill="#475569">Awas: Jangan tambah garis di dalam bentuk</text>
  </svg>`;
}

function m1QuadAreas() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat rumus luas segi tiga, segi empat selari, lelayang dan trapezium">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">4 Rumus Luas Asas (Guna Tinggi Serenjang t)</text>
    <rect x="14" y="34" width="106" height="126" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <polygon points="32,102 102,102 74,50" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.8"/>
    <line x1="74" y1="50" x2="74" y2="102" stroke="#dc2626" stroke-dasharray="3 2"/>
    <text x="67" y="45" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Segi Tiga</text>
    <text x="79" y="80" font-size="8.5" fill="#dc2626">t</text>
    <text x="67" y="116" text-anchor="middle" font-size="8.5" fill="#334155">tapak a</text>
    <text x="67" y="142" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">1/2 x a x t</text>
    <rect x="126" y="34" width="106" height="126" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <polygon points="140,102 198,102 214,52 156,52" fill="#a7f3d0" stroke="#059669" stroke-width="1.8"/>
    <line x1="156" y1="52" x2="156" y2="102" stroke="#dc2626" stroke-dasharray="3 2"/>
    <text x="179" y="45" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Segi Empat Selari</text>
    <text x="162" y="80" font-size="8.5" fill="#dc2626">t</text>
    <text x="179" y="116" text-anchor="middle" font-size="8.5" fill="#334155">tapak a</text>
    <text x="179" y="142" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">a x t</text>
    <rect x="238" y="34" width="106" height="126" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
    <polygon points="291,48 318,72 291,110 264,72" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
    <line x1="291" y1="48" x2="291" y2="110" stroke="#dc2626" stroke-dasharray="3 2"/>
    <line x1="264" y1="72" x2="318" y2="72" stroke="#dc2626" stroke-dasharray="3 2"/>
    <text x="291" y="45" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Lelayang</text>
    <text x="291" y="122" text-anchor="middle" font-size="8.5" fill="#334155">pepenjuru a &amp; b</text>
    <text x="291" y="142" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">1/2 x a x b</text>
    <rect x="350" y="34" width="106" height="126" rx="9" fill="#f5f3ff" stroke="#c4b5fd"/>
    <polygon points="376,54 426,54 440,102 364,102" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.8"/>
    <line x1="382" y1="54" x2="382" y2="102" stroke="#dc2626" stroke-dasharray="3 2"/>
    <text x="403" y="45" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">Trapezium</text>
    <text x="387" y="80" font-size="8.5" fill="#dc2626">t</text>
    <text x="403" y="116" text-anchor="middle" font-size="8.5" fill="#334155">sisi selari a, b</text>
    <text x="403" y="142" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">1/2 x (a + b) x t</text>
  </svg>`;
}

function m1PerimeterAreaLink() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perkaitan perimeter tetap 28 meter dengan luas maksimum pada segi empat sama">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d9488">Perimeter Sama (P = 28 m), Luas Berbeza!</text>
    <rect x="22" y="72" width="124" height="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="84" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">12 m x 2 m</text>
    <text x="84" y="112" text-anchor="middle" font-size="9.5" fill="#334155">Luas = 24 m^2</text>
    <rect x="170" y="54" width="106" height="44" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="223" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">10 m x 4 m</text>
    <text x="223" y="112" text-anchor="middle" font-size="9.5" fill="#334155">Luas = 40 m^2</text>
    <rect x="314" y="44" width="76" height="76" fill="#d1fae5" stroke="#059669" stroke-width="2.5"/>
    <text x="352" y="38" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">7 m x 7 m</text>
    <text x="352" y="86" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">MAKS!</text>
    <text x="352" y="133" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">Luas = 49 m^2</text>
    <rect x="24" y="140" width="422" height="24" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Bagi perimeter tetap, luas maksimum terhasil apabila segi empat sama dibina</text>
  </svg>`;
}

function m1SetIntro() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga cara menghurai set, simbol unsur dan kesamaan set">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">3 Cara Menghurai Set &amp; Tatatanda Asas</text>
    <rect x="18" y="36" width="138" height="74" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="87" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">1. Perihalan</text>
    <text x="87" y="74" text-anchor="middle" font-size="9" fill="#334155">P ialah set nombor</text>
    <text x="87" y="88" text-anchor="middle" font-size="9" fill="#334155">ganjil kurang drpd 10</text>
    <rect x="166" y="36" width="138" height="74" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="235" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">2. Penyenaraian</text>
    <text x="235" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">P = {1, 3, 5, 7, 9}</text>
    <text x="235" y="94" text-anchor="middle" font-size="9" fill="#059669">Bilangan unsur: n(P) = 5</text>
    <rect x="314" y="36" width="138" height="74" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="383" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">3. Pembina Set</text>
    <text x="383" y="74" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">P = {x : x ganjil,</text>
    <text x="383" y="89" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">x &lt; 10}</text>
    <rect x="18" y="120" width="434" height="40" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Unsur: 5 ∈ P  |  Bukan unsur: 2 ∉ P  |  Set kosong: ∅ atau { } iaitu n(∅) = 0</text>
    <text x="235" y="152" text-anchor="middle" font-size="9.2" fill="#7c3aed">Kesamaan Set (A = B): Kedua-dua set mempunyai unsur yang tepat sama tanpa kira susunan</text>
  </svg>`;
}

function m1VennSubset() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Gambar rajah Venn, set semesta, pelengkap dan subset">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Gambar Rajah Venn: Set Semesta (ξ), Pelengkap (A') &amp; Subset (⊂)</text>
    <rect x="20" y="34" width="212" height="126" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
    <text x="30" y="50" font-size="12" font-weight="800" fill="#0f172a">ξ</text>
    <ellipse cx="132" cy="98" rx="74" ry="46" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
    <text x="182" y="66" font-size="10.5" font-weight="800" fill="#1e3a8a">B</text>
    <circle cx="118" cy="100" r="30" fill="#a7f3d0" stroke="#059669" stroke-width="2"/>
    <text x="118" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">A</text>
    <text x="118" y="110" text-anchor="middle" font-size="8.5" fill="#065f46">A ⊂ B</text>
    <text x="50" y="148" font-size="9.5" font-weight="700" fill="#dc2626">Luar A = A'</text>
    <rect x="246" y="34" width="206" height="126" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="349" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Rumus &amp; Hubungan Penting</text>
    <text x="349" y="76" text-anchor="middle" font-size="9.5" fill="#dc2626">Pelengkap A': unsur ξ di luar A</text>
    <text x="349" y="95" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">n(A) + n(A') = n(ξ)</text>
    <text x="349" y="116" text-anchor="middle" font-size="9.5" fill="#065f46">Subset A ⊂ B: semua unsur A ada dlm B</text>
    <text x="349" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed">Bilangan subset = 2^n (n = n(P))</text>
    <text x="349" y="152" text-anchor="middle" font-size="8.5" fill="#475569">Nota: ∅ dan P sendiri sentiasa subset P</text>
  </svg>`;
}

export const DIAGRAMS_M1_B10_B11 = {
  "m1-perimeter-shapes": m1PerimeterShapes,
  "m1-quad-areas": m1QuadAreas,
  "m1-perimeter-area-link": m1PerimeterAreaLink,
  "m1-set-intro": m1SetIntro,
  "m1-venn-subset": m1VennSubset
};
