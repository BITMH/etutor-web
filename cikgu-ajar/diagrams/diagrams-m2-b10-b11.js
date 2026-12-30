function m2GradientSlope() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Segi tiga kecerunan jarak mencancang dibahagi jarak mengufuk dan tanda m">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Kecerunan Garis Lurus: m = Mencancang / Mengufuk</text>
    <line x1="36" y1="142" x2="224" y2="142" stroke="#475569" stroke-width="1.4"/>
    <line x1="48" y1="32" x2="48" y2="152" stroke="#475569" stroke-width="1.4"/>
    <polygon points="74,124 190,124 190,52" fill="#eff6ff" stroke="#93c5fd" stroke-dasharray="4 3"/>
    <line x1="64" y1="130" x2="204" y2="43" stroke="#2563eb" stroke-width="2.6"/>
    <circle cx="74" cy="124" r="4" fill="#059669"/><circle cx="190" cy="52" r="4" fill="#dc2626"/>
    <text x="64" y="116" font-size="9" font-weight="700" fill="#065f46">(x1, y1)</text>
    <text x="172" y="44" font-size="9" font-weight="700" fill="#9f1239">(x2, y2)</text>
    <text x="132" y="137" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">x2 - x1 (mengufuk)</text>
    <text x="195" y="92" font-size="9" font-weight="700" fill="#2563eb">y2 - y1</text>
    <rect x="246" y="34" width="206" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="349" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Jenis Arah Kecerunan</text>
    <text x="260" y="76" font-size="9.5" font-weight="700" fill="#059669">m &gt; 0 : Condong ke kanan (/)</text>
    <text x="260" y="96" font-size="9.5" font-weight="700" fill="#e11d48">m &lt; 0 : Condong ke kiri (\\)</text>
    <text x="260" y="116" font-size="9.5" font-weight="700" fill="#d97706">m = 0 : Garis mengufuk (-)</text>
    <text x="260" y="136" font-size="9.5" font-weight="700" fill="#64748b">Tak tertakrif : Mencancang (|)</text>
  </svg>`;
}

function m2GradientIntercepts() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pintasan-x, pintasan-y dan rumus kecerunan daripada pintasan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">Pintasan-x, Pintasan-y &amp; Titik Segaris</text>
    <line x1="34" y1="126" x2="216" y2="126" stroke="#475569" stroke-width="1.4"/>
    <line x1="70" y1="34" x2="70" y2="152" stroke="#475569" stroke-width="1.4"/>
    <line x1="52" y1="42" x2="196" y2="144" stroke="#7c3aed" stroke-width="2.6"/>
    <circle cx="70" cy="55" r="4.5" fill="#2563eb"/>
    <circle cx="171" cy="126" r="4.5" fill="#059669"/>
    <text x="78" y="55" font-size="9.5" font-weight="800" fill="#1e3a8a">(0, pintasan-y)</text>
    <text x="171" y="116" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">(pintasan-x, 0)</text>
    <text x="208" y="138" font-size="9.5" font-weight="700" fill="#475569">x</text>
    <text x="60" y="40" font-size="9.5" font-weight="700" fill="#475569">y</text>
    <rect x="236" y="34" width="216" height="122" rx="10" fill="#f5f3ff" stroke="#c4b5fd"/>
    <text x="344" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Rumus Penting 10.1B</text>
    <text x="344" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">m = - (pintasan-y) / (pintasan-x)</text>
    <text x="344" y="102" text-anchor="middle" font-size="9.5" fill="#334155">Pintasan-x: ganti y = 0</text>
    <text x="344" y="120" text-anchor="middle" font-size="9.5" fill="#334155">Pintasan-y: ganti x = 0</text>
    <text x="344" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">Titik A, B, C segaris: m(AB) = m(BC)</text>
  </svg>`;
}

function m2TranslationVector() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Translasi objek oleh vektor lajur a ke kanan dan b ke atas">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">Translasi: Pergerakan Seragam Vektor (a / b)</text>
    <polygon points="44,132 96,132 66,94" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
    <text x="68" y="146" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Objek P(x, y)</text>
    <polygon points="154,94 206,94 176,56" fill="#a7f3d0" stroke="#059669" stroke-width="2"/>
    <text x="180" y="48" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Imej P'(x+a, y+b)</text>
    <line x1="66" y1="94" x2="176" y2="94" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="176" y1="94" x2="176" y2="56" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="66" y1="94" x2="172" y2="58" stroke="#0f172a" stroke-width="2"/>
    <text x="122" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">+a (kanan)</text>
    <text x="182" y="78" font-size="9" font-weight="700" fill="#be123c">+b (atas)</text>
    <rect x="246" y="36" width="206" height="118" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="349" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Panduan Vektor Translasi</text>
    <text x="349" y="80" text-anchor="middle" font-size="9.5" fill="#0f172a">a &gt; 0: kanan  |  a &lt; 0: kiri</text>
    <text x="349" y="100" text-anchor="middle" font-size="9.5" fill="#0f172a">b &gt; 0: atas   |  b &lt; 0: bawah</text>
    <text x="349" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Imej = Objek + Vektor</text>
    <text x="349" y="140" text-anchor="middle" font-size="9.5" fill="#334155">Bentuk, saiz &amp; orientasi kekal</text>
  </svg>`;
}

function m2ReflectionAxis() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pantulan objek dan imej dengan jarak serenjang sama ke paksi pantulan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e11d48">Pantulan: Jarak Serenjang Sama &amp; Songsang Sisi</text>
    <line x1="132" y1="36" x2="132" y2="152" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="5 3"/>
    <text x="132" y="163" text-anchor="middle" font-size="9" font-weight="800" fill="#be123c">Paksi Pantulan</text>
    <polygon points="48,128 100,128 100,66" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
    <polygon points="216,128 164,128 164,66" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
    <line x1="100" y1="66" x2="164" y2="66" stroke="#64748b" stroke-dasharray="3 3"/>
    <text x="74" y="143" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Objek (d)</text>
    <text x="190" y="143" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9f1239">Imej (d)</text>
    <rect x="246" y="36" width="206" height="118" rx="10" fill="#fff1f2" stroke="#fda4af"/>
    <text x="349" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Rumus Pantulan Khas</text>
    <text x="349" y="78" text-anchor="middle" font-size="9.5" fill="#0f172a">Paksi-x: (x, y) -&gt; (x, -y)</text>
    <text x="349" y="96" text-anchor="middle" font-size="9.5" fill="#0f172a">Paksi-y: (x, y) -&gt; (-x, y)</text>
    <text x="349" y="114" text-anchor="middle" font-size="9.5" fill="#0f172a">Garis y = x: (x, y) -&gt; (y, x)</text>
    <text x="349" y="132" text-anchor="middle" font-size="9.5" fill="#0f172a">Garis x = k: (2k - x, y)</text>
  </svg>`;
}

function m2RotationCenter() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Putaran 90 darjah berpusat di asalan dengan jarak jejari sama">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#d97706">Putaran: Pusat, Sudut &amp; Arah Putaran</text>
    <line x1="36" y1="118" x2="220" y2="118" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="126" y1="36" x2="126" y2="152" stroke="#94a3b8" stroke-width="1.2"/>
    <circle cx="126" cy="118" r="4.5" fill="#dc2626"/>
    <text x="112" y="132" font-size="9.5" font-weight="800" fill="#dc2626">Pusat O</text>
    <polygon points="154,112 192,112 192,82" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
    <polygon points="120,90 120,52 90,52" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
    <path d="M182 82 A 64 64 0 0 0 124 54" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="174" y="56" font-size="9" font-weight="800" fill="#059669">90 deg Lawan Jam</text>
    <rect x="242" y="36" width="210" height="118" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="347" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Pemetaan Asalan O(0, 0)</text>
    <text x="347" y="78" text-anchor="middle" font-size="9.5" fill="#0f172a">90 deg Lawan Jam: (x, y) -&gt; (-y, x)</text>
    <text x="347" y="98" text-anchor="middle" font-size="9.5" fill="#0f172a">90 deg Ikut Jam: (x, y) -&gt; (y, -x)</text>
    <text x="347" y="118" text-anchor="middle" font-size="9.5" fill="#0f172a">180 deg (mana arah): (-x, -y)</text>
    <text x="347" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#059669">Jarak pusat ke objek = imej</text>
  </svg>`;
}

function m2IsometrySymmetry() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan isometri dan contoh simetri putaran peringkat 3 serta 4">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Isometri &amp; Peringkat Simetri Putaran</text>
    <rect x="20" y="38" width="206" height="116" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="123" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">3 Transformasi Isometri</text>
    <text x="123" y="78" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">1. Translasi (orientasi kekal)</text>
    <text x="123" y="98" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706">2. Putaran (orientasi kekal)</text>
    <text x="123" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">3. Pantulan (orientasi songsang)</text>
    <text x="123" y="140" text-anchor="middle" font-size="9" fill="#334155">Semua kekalkan bentuk &amp; saiz</text>
    <rect x="242" y="38" width="210" height="116" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="347" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Simetri Putaran (360 deg / n)</text>
    <polygon points="295,72 272,112 318,112" fill="#a7f3d0" stroke="#059669" stroke-width="2"/>
    <text x="295" y="130" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Peringkat 3 (120 deg)</text>
    <rect x="372" y="74" width="38" height="38" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
    <text x="391" y="130" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Peringkat 4 (90 deg)</text>
  </svg>`;
}

export const DIAGRAMS_M2_B10_B11 = {
  "m2-gradient-slope": m2GradientSlope,
  "m2-gradient-intercepts": m2GradientIntercepts,
  "m2-translation-vector": m2TranslationVector,
  "m2-reflection-axis": m2ReflectionAxis,
  "m2-rotation-center": m2RotationCenter,
  "m2-isometry-symmetry": m2IsometrySymmetry
};
