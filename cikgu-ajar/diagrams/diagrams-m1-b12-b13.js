function m1DataCharts() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima perwakilan data: carta palang, carta pai, graf garis, plot titik dan plot batang-dan-daun">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Memilih Perwakilan Data yang Tepat (KSSM Bab 12)</text>
    <rect x="16" y="36" width="104" height="82" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <rect x="30" y="72" width="14" height="30" fill="#3b82f6"/>
    <rect x="52" y="56" width="14" height="46" fill="#2563eb"/>
    <rect x="74" y="64" width="14" height="38" fill="#60a5fa"/>
    <line x1="24" y1="102" x2="100" y2="102" stroke="#334155"/>
    <text x="68" y="49" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Carta Palang</text>
    <text x="68" y="113" text-anchor="middle" font-size="8" fill="#334155">Banding kategori</text>
    <rect x="128" y="36" width="104" height="82" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
    <circle cx="180" cy="78" r="22" fill="#34d399" stroke="#059669"/>
    <path d="M180 78 L180 56 A22 22 0 0 1 200 87 Z" fill="#fef08a" stroke="#059669"/>
    <path d="M180 78 L200 87 A22 22 0 0 1 162 91 Z" fill="#93c5fd" stroke="#059669"/>
    <text x="180" y="49" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Carta Pai</text>
    <text x="180" y="113" text-anchor="middle" font-size="8" fill="#334155">Pecahan &amp; sudut 360</text>
    <rect x="240" y="36" width="104" height="82" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
    <polyline points="254,96 274,80 294,86 314,62 330,68" fill="none" stroke="#d97706" stroke-width="2.2"/>
    <line x1="250" y1="102" x2="334" y2="102" stroke="#334155"/>
    <text x="292" y="49" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Graf Garis</text>
    <text x="292" y="113" text-anchor="middle" font-size="8" fill="#334155">Trend ikut masa</text>
    <rect x="352" y="36" width="104" height="82" rx="8" fill="#f5f3ff" stroke="#c4b5fd"/>
    <text x="404" y="49" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">Batang &amp; Daun</text>
    <text x="404" y="68" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">6 | 4  4  8</text>
    <text x="404" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">7 | 2  5  9</text>
    <text x="404" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">8 | 1  5</text>
    <text x="404" y="113" text-anchor="middle" font-size="8" fill="#334155">Kekal nilai asal</text>
    <rect x="16" y="126" width="440" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="236" y="141" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0f172a">Rumus Carta Pai: Sudut Sektor = (Kekerapan / Jumlah) x 360 darjah</text>
    <text x="236" y="155" text-anchor="middle" font-size="9" fill="#475569">Plot Titik juga sesuai untuk data berangka kecil yang menunjukkan kekerapan setiap nilai</text>
  </svg>`;
}

function m1DataInterpret() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan skala jujur bermula sifar dengan skala terpotong yang mengelirukan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">Awas Skala Paksi yang Mengelirukan Semasa Mentafsir Data!</text>
    <rect x="18" y="36" width="208" height="124" rx="9" fill="#fff1f2" stroke="#fda4af"/>
    <text x="122" y="53" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">Skala Terpotong (Mula 98)</text>
    <line x1="56" y1="62" x2="56" y2="128" stroke="#334155" stroke-width="1.5"/>
    <line x1="56" y1="128" x2="196" y2="128" stroke="#334155" stroke-width="1.5"/>
    <rect x="82" y="72" width="32" height="56" fill="#f43f5e"/>
    <rect x="136" y="109" width="32" height="19" fill="#94a3b8"/>
    <text x="98" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9f1239">104</text>
    <text x="152" y="105" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">100</text>
    <text x="48" y="128" text-anchor="end" font-size="8" fill="#9f1239">98</text>
    <text x="122" y="148" text-anchor="middle" font-size="8.8" fill="#9f1239">Nampak 3x ganda lebih tinggi!</text>
    <rect x="244" y="36" width="208" height="124" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="348" y="53" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Skala Jujur (Mula Sifar 0)</text>
    <line x1="282" y1="62" x2="282" y2="128" stroke="#334155" stroke-width="1.5"/>
    <line x1="282" y1="128" x2="422" y2="128" stroke="#334155" stroke-width="1.5"/>
    <rect x="308" y="72" width="32" height="56" fill="#10b981"/>
    <rect x="362" y="74" width="32" height="54" fill="#64748b"/>
    <text x="324" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">104</text>
    <text x="378" y="70" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">100</text>
    <text x="274" y="128" text-anchor="end" font-size="8" fill="#065f46">0</text>
    <text x="348" y="148" text-anchor="middle" font-size="8.8" fill="#065f46">Beza sebenar hanya 4% sahaja</text>
  </svg>`;
}

function m1Pythagoras() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Segi tiga bersudut tegak dengan rumus Teorem Pythagoras c kuasa dua sama dengan a kuasa dua tambah b kuasa dua">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Teorem Pythagoras: Segi Tiga Bersudut Tegak</text>
    <polygon points="58,52 58,136 184,136" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>
    <rect x="58" y="122" width="14" height="14" fill="none" stroke="#1e3a8a" stroke-width="1.6"/>
    <text x="46" y="96" text-anchor="end" font-size="11" font-weight="800" fill="#059669">a</text>
    <text x="121" y="152" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">b</text>
    <text x="132" y="88" font-size="11.5" font-weight="800" fill="#dc2626">c (Hipotenus)</text>
    <text x="90" y="126" font-size="8.5" fill="#1e3a8a">90</text>
    <rect x="228" y="38" width="224" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="340" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">c^2 = a^2 + b^2</text>
    <text x="340" y="79" text-anchor="middle" font-size="9.5" fill="#0f172a">Cari hipotenus c: c = punca(a^2 + b^2)</text>
    <text x="340" y="98" text-anchor="middle" font-size="9.5" fill="#059669">Cari sisi lain a: a = punca(c^2 - b^2)</text>
    <line x1="244" y1="110" x2="436" y2="110" stroke="#e2e8f0"/>
    <text x="340" y="128" text-anchor="middle" font-size="9.3" font-weight="700" fill="#7c3aed">Tigaan Lazim: (3, 4, 5)</text>
    <text x="340" y="145" text-anchor="middle" font-size="9.3" font-weight="700" fill="#7c3aed">(5, 12, 13)  |  (8, 15, 17)  |  (7, 24, 25)</text>
  </svg>`;
}

function m1PythagorasConverse() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Akas Teorem Pythagoras mengelas sudut tegak, sudut tirus dan sudut cakah">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">Akas Teorem Pythagoras (c = Sisi Terpanjang)</text>
    <rect x="16" y="38" width="140" height="122" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="86" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Sudut Tegak (90)</text>
    <polygon points="52,72 52,112 118,112" fill="#a7f3d0" stroke="#059669" stroke-width="2"/>
    <rect x="52" y="102" width="10" height="10" fill="none" stroke="#065f46"/>
    <text x="86" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">c^2 = a^2 + b^2</text>
    <text x="86" y="149" text-anchor="middle" font-size="8.5" fill="#334155">Contoh: 9, 40, 41</text>
    <rect x="165" y="38" width="140" height="122" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Sudut Tirus (&lt; 90)</text>
    <polygon points="200,112 268,112 238,72" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
    <text x="235" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">c^2 &lt; a^2 + b^2</text>
    <text x="235" y="149" text-anchor="middle" font-size="8.5" fill="#334155">Contoh: 7, 8, 10</text>
    <rect x="314" y="38" width="140" height="122" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="384" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Sudut Cakah (&gt; 90)</text>
    <polygon points="344,112 424,112 332,76" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
    <text x="384" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">c^2 &gt; a^2 + b^2</text>
    <text x="384" y="149" text-anchor="middle" font-size="8.5" fill="#334155">Contoh: 5, 7, 9</text>
  </svg>`;
}

export const DIAGRAMS_M1_B12_B13 = {
  "m1-data-charts": m1DataCharts,
  "m1-data-interpret": m1DataInterpret,
  "m1-pythagoras": m1Pythagoras,
  "m1-pythagoras-converse": m1PythagorasConverse
};
