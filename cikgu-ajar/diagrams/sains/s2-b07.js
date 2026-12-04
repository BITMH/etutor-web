const FRAME = `<rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>`;

function svgWrap(label, title, body) {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="${label}">
    ${FRAME}
    <text x="235" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">${title}</text>
    ${body}
  </svg>`;
}

function s2B07CasElektrostatik() {
  return svgWrap(
    "Rajah interaksi cas elektrostatik dan pengesanan menggunakan elektroskop",
    "Cas Elektrostatik: Menarik, Menolak &amp; Elektroskop",
    `<rect x="18" y="34" width="212" height="60" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="124" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d4ed8">Cas Sama Menolak</text>
    <circle cx="70" cy="72" r="12" fill="#ef4444"/><text x="70" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">+</text>
    <path d="M52 72H32m0 0l6-5m-6 5l6 5" stroke="#dc2626" stroke-width="2" fill="none"/>
    <circle cx="178" cy="72" r="12" fill="#ef4444"/><text x="178" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">+</text>
    <path d="M196 72h20m0 0l-6-5m6 5l-6 5" stroke="#dc2626" stroke-width="2" fill="none"/>
    <rect x="18" y="101" width="212" height="60" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="124" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#047857">Cas Berlainan Menarik</text>
    <circle cx="72" cy="139" r="12" fill="#ef4444"/><text x="72" y="143" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">+</text>
    <circle cx="176" cy="139" r="12" fill="#2563eb"/><text x="176" y="143" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">-</text>
    <path d="M90 139h24m-6-5l6 5-6 5M158 139h-24m6-5l-6 5 6 5" stroke="#059669" stroke-width="2" fill="none"/>
    <rect x="244" y="34" width="208" height="127" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="348" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Elektroskop Daun Emas</text>
    <ellipse cx="348" cy="68" rx="22" ry="6" fill="#94a3b8" stroke="#475569"/>
    <line x1="348" y1="74" x2="348" y2="112" stroke="#475569" stroke-width="3"/>
    <rect x="308" y="84" width="80" height="64" rx="6" fill="none" stroke="#64748b" stroke-width="1.5"/>
    <line x1="348" y1="112" x2="330" y2="138" stroke="#d97706" stroke-width="2.5"/>
    <line x1="348" y1="112" x2="366" y2="138" stroke="#d97706" stroke-width="2.5"/>
    <text x="348" y="157" text-anchor="middle" font-size="8.5" font-weight="700" fill="#78350f">Daun emas mencapah bila bercas</text>`
  );
}

function s2B07ArusVoltanOhm() {
  return svgWrap(
    "Segi tiga Hukum Ohm V sama dengan I darab R dan graf V melawan I",
    "Hukum Ohm (V = I x R) &amp; Pengukuran Litar",
    `<polygon points="92,42 36,140 148,140" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <line x1="64" y1="92" x2="120" y2="92" stroke="#2563eb" stroke-width="1.6"/>
    <line x1="92" y1="92" x2="92" y2="140" stroke="#2563eb" stroke-width="1.6"/>
    <text x="92" y="78" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">V</text>
    <text x="68" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">I</text>
    <text x="116" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="#d97706">R</text>
    <text x="92" y="157" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">V (Volt) = I (Ampere) x R (Ohm)</text>
    <rect x="166" y="36" width="138" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Graf V melawan I</text>
    <line x1="186" y1="128" x2="290" y2="128" stroke="#475569" stroke-width="1.5"/>
    <line x1="186" y1="128" x2="186" y2="62" stroke="#475569" stroke-width="1.5"/>
    <line x1="186" y1="128" x2="278" y2="68" stroke="#2563eb" stroke-width="2.4"/>
    <text x="177" y="70" font-size="8.5" font-weight="700" fill="#1e3a8a">V</text>
    <text x="284" y="138" font-size="8.5" font-weight="700" fill="#059669">I</text>
    <text x="235" y="157" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">Kecerunan graf = Rintangan (R)</text>
    <rect x="316" y="36" width="136" height="50" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="384" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Ammeter (A)</text>
    <text x="384" y="70" text-anchor="middle" font-size="8.5" fill="#334155">Ukur Arus · Sambung Bersiri</text>
    <rect x="316" y="92" width="136" height="50" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="384" y="110" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Voltmeter (V)</text>
    <text x="384" y="126" text-anchor="middle" font-size="8.5" fill="#334155">Ukur Voltan · Sambung Selari</text>`
  );
}

function s2B07SumberTenaga() {
  return svgWrap(
    "Perbandingan sumber tenaga boleh baharu dan tidak boleh baharu",
    "Sumber Tenaga: Boleh Baharu vs Tidak Boleh Baharu",
    `<rect x="18" y="36" width="208" height="122" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="122" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Tenaga Boleh Baharu</text>
    <text x="122" y="74" text-anchor="middle" font-size="9" fill="#0f172a">Suria · Angin · Hidro · Biojisim</text>
    <text x="122" y="92" text-anchor="middle" font-size="9" fill="#0f172a">Geoterma · Ombak</text>
    <rect x="32" y="106" width="180" height="40" rx="6" fill="#d1fae5"/>
    <text x="122" y="123" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">Sentiasa dijana semula secara</text>
    <text x="122" y="137" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">semula jadi dan mesra alam</text>
    <rect x="244" y="36" width="208" height="122" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="348" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Tidak Boleh Baharu</text>
    <text x="348" y="74" text-anchor="middle" font-size="9" fill="#0f172a">Petroleum · Arang Batu · Gas Asli</text>
    <text x="348" y="92" text-anchor="middle" font-size="9" fill="#0f172a">Tenaga Nuklear (Uranium)</text>
    <rect x="258" y="106" width="180" height="40" rx="6" fill="#ffe4e6"/>
    <text x="348" y="123" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9f1239">Terhad dan akan habis digunakan</text>
    <text x="348" y="137" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9f1239">serta mencemarkan udara</text>`
  );
}

function s2B07LitarBersiri() {
  return svgWrap(
    "Rajah litar bersiri dengan dua mentol dan rumus arus voltan rintangan",
    "Litar Bersiri: Satu Laluan Arus Sahaja",
    `<rect x="24" y="42" width="196" height="106" rx="4" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <rect x="102" y="32" width="40" height="20" fill="#fff"/>
    <line x1="112" y1="32" x2="112" y2="52" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="122" y1="37" x2="122" y2="47" stroke="#0f172a" stroke-width="4"/>
    <line x1="128" y1="32" x2="128" y2="52" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="138" y1="37" x2="138" y2="47" stroke="#0f172a" stroke-width="4"/>
    <circle cx="82" cy="148" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <path d="M74 140l16 16M90 140l-16 16" stroke="#b45309" stroke-width="1.6"/>
    <circle cx="162" cy="148" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <path d="M154 140l16 16M170 140l-16 16" stroke="#b45309" stroke-width="1.6"/>
    <text x="122" y="96" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">1 Laluan Arus</text>
    <rect x="238" y="36" width="214" height="122" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="345" y="57" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Rumus Litar Bersiri</text>
    <text x="345" y="79" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Arus: I = I1 = I2 (Sama)</text>
    <text x="345" y="98" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Voltan: V = V1 + V2 (Dikongsi)</text>
    <text x="345" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Rintangan: R = R1 + R2 (Bertambah)</text>
    <text x="345" y="142" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b91c1c">1 mentol rosak = semua mentol padam</text>`
  );
}

function s2B07LitarSelari() {
  return svgWrap(
    "Rajah litar selari bercabang dengan dua mentol dan rumus",
    "Litar Selari: Laluan Bercabang (Pendawaian Rumah)",
    `<rect x="24" y="40" width="196" height="114" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="24" y1="98" x2="220" y2="98" stroke="#1e293b" stroke-width="2.2"/>
    <rect x="102" y="30" width="40" height="20" fill="#fff"/>
    <line x1="112" y1="30" x2="112" y2="50" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="122" y1="35" x2="122" y2="45" stroke="#0f172a" stroke-width="4"/>
    <circle cx="122" cy="98" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <path d="M114 90l16 16M130 90l-16 16" stroke="#b45309" stroke-width="1.6"/>
    <circle cx="122" cy="154" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <path d="M114 146l16 16M130 146l-16 16" stroke="#b45309" stroke-width="1.6"/>
    <rect x="238" y="36" width="214" height="122" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="345" y="57" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Rumus Litar Selari</text>
    <text x="345" y="79" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Arus: I = I1 + I2 (Terbahagi)</text>
    <text x="345" y="98" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Voltan: V = V1 = V2 (Sama)</text>
    <text x="345" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">1/R = 1/R1 + 1/R2 (Lebih kecil)</text>
    <text x="345" y="142" text-anchor="middle" font-size="8.5" font-weight="700" fill="#047857">1 mentol rosak = mentol lain tetap menyala</text>`
  );
}

function s2B07SimbolKomponen() {
  const items = [
    ["Sel Kering", `<line x1="58" y1="62" x2="58" y2="82" stroke="#0f172a" stroke-width="2.5"/><line x1="68" y1="67" x2="68" y2="77" stroke="#0f172a" stroke-width="4"/><line x1="40" y1="72" x2="58" y2="72" stroke="#0f172a" stroke-width="2"/><line x1="68" y1="72" x2="86" y2="72" stroke="#0f172a" stroke-width="2"/>`, 63, 96],
    ["Suis", `<line x1="145" y1="72" x2="162" y2="72" stroke="#0f172a" stroke-width="2"/><line x1="162" y1="72" x2="184" y2="60" stroke="#0f172a" stroke-width="2"/><line x1="184" y1="72" x2="202" y2="72" stroke="#0f172a" stroke-width="2"/>`, 173, 96],
    ["Mentol", `<circle cx="285" cy="72" r="12" fill="#fef9c3" stroke="#0f172a" stroke-width="2"/><path d="M277 64l16 16M293 64l-16 16" stroke="#0f172a" stroke-width="1.6"/>`, 285, 96],
    ["Perintang", `<line x1="360" y1="72" x2="375" y2="72" stroke="#0f172a" stroke-width="2"/><rect x="375" y="64" width="38" height="16" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><line x1="413" y1="72" x2="428" y2="72" stroke="#0f172a" stroke-width="2"/>`, 394, 96],
    ["Ammeter", `<circle cx="115" cy="134" r="14" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="115" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">A</text>`, 115, 160],
    ["Voltmeter", `<circle cx="235" cy="134" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><text x="235" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">V</text>`, 235, 160],
    ["Fius", `<rect x="334" y="126" width="42" height="16" fill="#fff" stroke="#0f172a" stroke-width="2"/><line x1="320" y1="134" x2="390" y2="134" stroke="#0f172a" stroke-width="1.8"/>`, 355, 160]
  ];
  return svgWrap(
    "Simbol komponen piawai dalam rajah litar elektrik",
    "Simbol Komponen Litar Elektrik Piawai",
    items.map(([n, svg, tx, ty]) => `${svg}<text x="${tx}" y="${ty}" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">${n}</text>`).join("")
  );
}

function s2B07MedanMagnet() {
  return svgWrap(
    "Corak garisan medan magnet dari kutub utara ke kutub selatan",
    "Medan Magnet: Dari Kutub Utara (U) ke Selatan (S)",
    `<path d="M150 76 C150 38, 320 38, 320 76" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
    <path d="M150 104 C150 142, 320 142, 320 104" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
    <path d="M135 76 C125 22, 345 22, 335 76" fill="none" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="4 3"/>
    <path d="M135 104 C125 158, 345 158, 335 104" fill="none" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="4 3"/>
    <polygon points="238,43 230,39 230,47" fill="#1d4ed8"/>
    <polygon points="238,137 230,133 230,141" fill="#1d4ed8"/>
    <rect x="125" y="76" width="110" height="28" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
    <rect x="235" y="76" width="110" height="28" fill="#2563eb" stroke="#1e40af" stroke-width="1.6"/>
    <text x="180" y="94" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">U</text>
    <text x="290" y="94" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">S</text>
    <text x="235" y="162" text-anchor="middle" font-size="8.8" font-weight="700" fill="#334155">Garisan lebih rapat di kutub (medan terkuat) dan tidak pernah bersilang</text>`
  );
}

function s2B07Elektromagnet() {
  return svgWrap(
    "Rajah elektromagnet solenoid berteras besi lembut dengan bekalan bateri",
    "Elektromagnet: Solenoid Berteras Besi Lembut",
    `<rect x="120" y="64" width="210" height="24" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="1.8"/>
    <text x="225" y="80" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">Teras Besi Lembut</text>
    <path d="M145 64 C150 50, 165 50, 170 64 C175 78, 180 96, 185 88 C190 50, 205 50, 210 64 C215 78, 220 96, 225 88 C230 50, 245 50, 250 64 C255 78, 260 96, 265 88 C270 50, 285 50, 290 64" fill="none" stroke="#d97706" stroke-width="2.8"/>
    <path d="M145 88v42h55M290 88v42h-55" fill="none" stroke="#1e293b" stroke-width="2"/>
    <line x1="205" y1="120" x2="205" y2="140" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="215" y1="125" x2="215" y2="135" stroke="#0f172a" stroke-width="4"/>
    <text x="210" y="154" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e3a8a">Arus +</text>
    <rect x="352" y="42" width="100" height="114" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="402" y="59" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Faktor Kuat:</text>
    <text x="402" y="80" text-anchor="middle" font-size="8.5" fill="#0f172a">1. Tambah lilitan</text>
    <text x="402" y="99" text-anchor="middle" font-size="8.5" fill="#0f172a">2. Besarkan arus</text>
    <text x="402" y="118" text-anchor="middle" font-size="8.5" fill="#0f172a">3. Teras besi lembut</text>
    <text x="402" y="142" text-anchor="middle" font-size="8" font-weight="700" fill="#b45309">Magnet sementara</text>`
  );
}

function s2B07LocengElektrik() {
  return svgWrap(
    "Aliran kerja loceng elektrik menggunakan elektromagnet",
    "Aplikasi Elektromagnet: Kitaran Loceng Elektrik",
    `<rect x="18" y="44" width="98" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
    <text x="67" y="63" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">1. Suis Ditekan</text>
    <text x="67" y="78" text-anchor="middle" font-size="8" fill="#334155">Arus mengalir</text>
    <path d="M118 66h18m-5-4l5 4-5 4" stroke="#2563eb" stroke-width="2" fill="none"/>
    <rect x="140" y="44" width="110" height="44" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="195" y="63" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">2. Elektromagnet</text>
    <text x="195" y="78" text-anchor="middle" font-size="8" fill="#334155">Tarik angker &amp; tukul</text>
    <path d="M252 66h18m-5-4l5 4-5 4" stroke="#f59e0b" stroke-width="2" fill="none"/>
    <rect x="274" y="44" width="178" height="44" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="363" y="63" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">3. Gong Berbunyi &amp; Litar Putus</text>
    <text x="363" y="78" text-anchor="middle" font-size="8" fill="#334155">Elektromagnet hilang kuasa, spring tarik balik</text>
    <rect x="18" y="106" width="434" height="50" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Aplikasi Lain Elektromagnet Dalam Kehidupan Harian</text>
    <text x="235" y="144" text-anchor="middle" font-size="8.8" fill="#334155">Kren besi buruk · Geganti elektrik · Pembesar suara · Kereta api Maglev</text>`
  );
}

export const DIAGRAMS_S2_B07 = {
  "s2-b07-cas-elektrostatik": s2B07CasElektrostatik,
  "s2-b07-arus-voltan-ohm": s2B07ArusVoltanOhm,
  "s2-b07-sumber-tenaga": s2B07SumberTenaga,
  "s2-b07-litar-bersiri": s2B07LitarBersiri,
  "s2-b07-litar-selari": s2B07LitarSelari,
  "s2-b07-simbol-komponen": s2B07SimbolKomponen,
  "s2-b07-medan-magnet": s2B07MedanMagnet,
  "s2-b07-elektromagnet": s2B07Elektromagnet,
  "s2-b07-loceng-elektrik": s2B07LocengElektrik
};
