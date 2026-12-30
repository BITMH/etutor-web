function m2CoordDistance() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus jarak antara dua titik A dan B menggunakan Teorem Pythagoras">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Jarak Antara Dua Titik pada Satah Cartes</text>
    <path d="M34 148 H234 M48 38 V158" stroke="#475569" stroke-width="1.6"/>
    <text x="236" y="151" font-size="9.5" font-weight="700" fill="#475569">x</text>
    <text x="45" y="34" font-size="9.5" font-weight="700" fill="#475569">y</text>
    <line x1="76" y1="126" x2="196" y2="126" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="196" y1="126" x2="196" y2="54" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 3"/>
    <rect x="188" y="118" width="8" height="8" fill="none" stroke="#64748b" stroke-width="1.2"/>
    <line x1="76" y1="126" x2="196" y2="54" stroke="#dc2626" stroke-width="2.6"/>
    <circle cx="76" cy="126" r="4" fill="#1e3a8a"/>
    <circle cx="196" cy="54" r="4" fill="#1e3a8a"/>
    <text x="64" y="140" font-size="9.5" font-weight="700" fill="#1e3a8a">A(x1, y1)</text>
    <text x="172" y="46" font-size="9.5" font-weight="700" fill="#1e3a8a">B(x2, y2)</text>
    <text x="136" y="139" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">x2 - x1</text>
    <text x="218" y="94" font-size="9.5" font-weight="700" fill="#059669">y2 - y1</text>
    <text x="122" y="83" font-size="10" font-weight="800" fill="#dc2626">Jarak AB</text>
    <rect x="252" y="42" width="200" height="110" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="352" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Rumus Jarak (Pythagoras)</text>
    <text x="352" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">AB = punca[(x2 - x1)^2 + (y2 - y1)^2]</text>
    <text x="352" y="108" text-anchor="middle" font-size="9.5" fill="#334155">Sama y: Jarak = |x2 - x1|</text>
    <text x="352" y="126" text-anchor="middle" font-size="9.5" fill="#334155">Sama x: Jarak = |y2 - y1|</text>
    <text x="352" y="143" text-anchor="middle" font-size="9" font-weight="700" fill="#059669">Jarak sentiasa bernilai positif</text>
  </svg>`;
}

function m2CoordMidpoint() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Titik tengah M antara titik P dan titik Q pada satah Cartes">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">Titik Tengah Tembereng Garis pada Satah Cartes</text>
    <line x1="48" y1="132" x2="218" y2="56" stroke="#2563eb" stroke-width="2.5"/>
    <line x1="87" y1="108" x2="94" y2="119" stroke="#d97706" stroke-width="2"/>
    <line x1="172" y1="70" x2="179" y2="81" stroke="#d97706" stroke-width="2"/>
    <circle cx="48" cy="132" r="4.5" fill="#1e3a8a"/>
    <circle cx="133" cy="94" r="5" fill="#dc2626"/>
    <circle cx="218" cy="56" r="4.5" fill="#1e3a8a"/>
    <text x="48" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">P(x1, y1)</text>
    <text x="138" y="114" font-size="10" font-weight="800" fill="#dc2626">M(xM, yM)</text>
    <text x="214" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Q(x2, y2)</text>
    <text x="72" y="96" font-size="9" font-weight="700" fill="#d97706">PM = MQ</text>
    <rect x="246" y="40" width="208" height="116" rx="9" fill="#f0fdf4" stroke="#86efac"/>
    <text x="350" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Rumus Titik Tengah M</text>
    <text x="350" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">xM = (x1 + x2) / 2</text>
    <text x="350" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">yM = (y1 + y2) / 2</text>
    <line x1="264" y1="112" x2="436" y2="112" stroke="#bbf7d0"/>
    <text x="350" y="129" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Cari titik hujung Q:</text>
    <text x="350" y="145" text-anchor="middle" font-size="9.5" fill="#334155">x2 = 2(xM) - x1  |  y2 = 2(yM) - y1</text>
  </svg>`;
}

function m2CoordSystem() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pepenjuru segi empat selari bersilang pada titik tengah yang sama">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">Aplikasi Poligon &amp; Pepenjuru pada Satah Cartes</text>
    <polygon points="48,136 164,136 206,56 90,56" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <line x1="48" y1="136" x2="206" y2="56" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
    <line x1="164" y1="136" x2="90" y2="56" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3"/>
    <circle cx="127" cy="96" r="4.5" fill="#7c3aed"/>
    <text x="40" y="150" font-size="10" font-weight="800" fill="#1e3a8a">P</text>
    <text x="166" y="150" font-size="10" font-weight="800" fill="#1e3a8a">Q</text>
    <text x="208" y="54" font-size="10" font-weight="800" fill="#1e3a8a">R</text>
    <text x="80" y="52" font-size="10" font-weight="800" fill="#1e3a8a">S</text>
    <text x="136" y="92" font-size="9.5" font-weight="800" fill="#7c3aed">M (kongsi)</text>
    <rect x="236" y="40" width="216" height="116" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="344" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Strategi Penyelesaian Masalah</text>
    <text x="344" y="80" text-anchor="middle" font-size="9.5" fill="#0f172a">1. Segi empat selari: Titik tengah PR = QS</text>
    <text x="344" y="99" text-anchor="middle" font-size="9.5" fill="#0f172a">2. Perimeter = jumlah panjang semua sisi</text>
    <text x="344" y="118" text-anchor="middle" font-size="9.5" fill="#0f172a">3. Luas segi tiga = 1/2 x tapak x tinggi</text>
    <text x="344" y="139" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">4. Semak skala paksi x &amp; y (km / m)</text>
  </svg>`;
}

function m2FunctionMapping() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbezaan hubungan fungsi dengan bukan fungsi melalui gambar rajah anak panah">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Mengenal Pasti Fungsi: Setiap Input Tepat Satu Output</text>
    <rect x="18" y="34" width="208" height="106" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="122" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">FUNGSI (Sah)</text>
    <ellipse cx="64" cy="92" rx="22" ry="32" fill="#fff" stroke="#059669"/>
    <ellipse cx="180" cy="92" rx="22" ry="32" fill="#fff" stroke="#059669"/>
    <text x="64" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">1</text>
    <text x="64" y="95" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">2</text>
    <text x="64" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">3</text>
    <text x="180" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">4</text>
    <text x="180" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">9</text>
    <path d="M84 73 L160 77 M84 92 L160 79 M84 111 L160 103" stroke="#059669" stroke-width="1.8"/>
    <text x="122" y="134" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">Satu-ke-satu / Banyak-ke-satu</text>
    <rect x="244" y="34" width="208" height="106" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="348" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">BUKAN FUNGSI</text>
    <ellipse cx="290" cy="92" rx="22" ry="32" fill="#fff" stroke="#e11d48"/>
    <ellipse cx="406" cy="92" rx="22" ry="32" fill="#fff" stroke="#e11d48"/>
    <text x="290" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">2</text>
    <text x="290" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">3</text>
    <text x="406" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">4</text>
    <text x="406" y="95" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">6</text>
    <text x="406" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">9</text>
    <path d="M310 77 L386 73 M310 79 L386 92 M310 103 L386 111" stroke="#e11d48" stroke-width="1.8"/>
    <text x="348" y="134" text-anchor="middle" font-size="8.8" font-weight="700" fill="#9f1239">Satu-ke-banyak (input bercabang)</text>
    <text x="235" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Ujian Garis Mencancang: Memotong graf pada tepat 1 titik = Fungsi</text>
  </svg>`;
}

function m2FunctionGraphs() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat bentuk graf fungsi iaitu linear, kuadratik, kubik dan salingan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">4 Bentuk Graf Fungsi Utama (KSSM Tingkatan 2)</text>
    <rect x="16" y="34" width="102" height="122" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="67" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Linear</text>
    <path d="M30 92 H104 M67 58 V124" stroke="#94a3b8" stroke-width="1.1"/>
    <line x1="36" y1="116" x2="98" y2="66" stroke="#2563eb" stroke-width="2.3"/>
    <text x="67" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">y = mx + c</text>
    <rect x="128" y="34" width="102" height="122" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="179" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Kuadratik</text>
    <path d="M142 92 H216 M179 58 V124" stroke="#94a3b8" stroke-width="1.1"/>
    <path d="M148 64 Q179 134 210 64" fill="none" stroke="#059669" stroke-width="2.3"/>
    <text x="179" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">y = ax^2 + c</text>
    <rect x="240" y="34" width="102" height="122" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="291" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Kubik</text>
    <path d="M254 92 H328 M291 58 V124" stroke="#94a3b8" stroke-width="1.1"/>
    <path d="M262 120 C278 118, 286 92, 291 92 C296 92, 304 66, 320 64" fill="none" stroke="#d97706" stroke-width="2.3"/>
    <text x="291" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">y = ax^3 + c</text>
    <rect x="352" y="34" width="102" height="122" rx="8" fill="#fff1f2" stroke="#fda4af"/>
    <text x="403" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">Salingan</text>
    <path d="M366 92 H440 M403 58 V124" stroke="#94a3b8" stroke-width="1.1"/>
    <path d="M408 62 Q410 86 436 88 M370 96 Q396 98 398 122" fill="none" stroke="#e11d48" stroke-width="2.3"/>
    <text x="403" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">y = a / x</text>
  </svg>`;
}

function m2SpeedTriangle() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Segi tiga rumus laju jarak masa dan penukaran unit km per jam ke meter per saat">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Segi Tiga Laju &amp; Penukaran Unit Kelajuan</text>
    <polygon points="108,38 40,146 176,146" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="74" y1="92" x2="142" y2="92" stroke="#2563eb" stroke-width="1.8"/>
    <line x1="108" y1="92" x2="108" y2="146" stroke="#2563eb" stroke-width="1.8"/>
    <text x="108" y="79" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">Jarak (d)</text>
    <text x="80" y="126" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Laju (v)</text>
    <text x="137" y="126" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Masa (t)</text>
    <rect x="202" y="38" width="248" height="60" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="326" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Penukaran Unit Pantas</text>
    <text x="242" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">km/j</text>
    <text x="410" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">m/s</text>
    <path d="M272 70 H380" stroke="#dc2626" stroke-width="1.8"/>
    <text x="326" y="66" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626">bahagi 3.6 -&gt;</text>
    <path d="M380 86 H272" stroke="#7c3aed" stroke-width="1.8"/>
    <text x="326" y="94" text-anchor="middle" font-size="9" font-weight="800" fill="#7c3aed">&lt;- darab 3.6</text>
    <rect x="202" y="106" width="248" height="48" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="326" y="125" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Laju Purata = Jumlah Jarak / Jumlah Masa</text>
    <text x="326" y="143" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Jangan ambil purata dua laju! Campur masa rehat.</text>
  </svg>`;
}

function m2AccelerationSlope() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf laju lawan masa menunjukkan pecutan, laju seragam dan nyahpecutan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f7669">Pecutan &amp; Nyahpecutan: Perubahan Laju Terhadap Masa</text>
    <path d="M40 144 H254 M48 38 V152" stroke="#475569" stroke-width="1.6"/>
    <text x="256" y="147" font-size="9.5" font-weight="700" fill="#475569">t (s)</text>
    <text x="42" y="34" font-size="9.5" font-weight="700" fill="#475569">v (m/s)</text>
    <polyline points="48,130 112,62 178,62 238,144" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <circle cx="48" cy="130" r="3.5" fill="#1e3a8a"/>
    <circle cx="112" cy="62" r="3.5" fill="#059669"/>
    <circle cx="178" cy="62" r="3.5" fill="#d97706"/>
    <circle cx="238" cy="144" r="3.5" fill="#dc2626"/>
    <text x="64" y="92" font-size="9.5" font-weight="800" fill="#059669">Pecutan</text>
    <text x="145" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#d97706">Seragam (a=0)</text>
    <text x="218" y="98" font-size="9.5" font-weight="800" fill="#dc2626">Nyahpecutan</text>
    <rect x="272" y="38" width="180" height="114" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="362" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Rumus Pecutan (a)</text>
    <text x="362" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">a = (v - u) / t</text>
    <text x="362" y="102" text-anchor="middle" font-size="9.2" fill="#059669">v &gt; u : memecut (a &gt; 0)</text>
    <text x="362" y="120" text-anchor="middle" font-size="9.2" fill="#dc2626">v &lt; u : nyahpecut (a &lt; 0)</text>
    <text x="362" y="139" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">u = laju awal, v = laju akhir</text>
  </svg>`;
}

export const DIAGRAMS_M2_B7_B9 = {
  "m2-coord-distance": m2CoordDistance,
  "m2-coord-midpoint": m2CoordMidpoint,
  "m2-coord-system": m2CoordSystem,
  "m2-function-mapping": m2FunctionMapping,
  "m2-function-graphs": m2FunctionGraphs,
  "m2-speed-triangle": m2SpeedTriangle,
  "m2-acceleration-slope": m2AccelerationSlope
};
