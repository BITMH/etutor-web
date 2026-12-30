function s1BidangSains() {
  const cols = [
    ["Biologi", "Kajian benda hidup", "#ecfdf5", "#065f46", 18, 44],
    ["Fizik", "Tenaga, daya & gerakan", "#eff6ff", "#1e3a8a", 168, 44],
    ["Kimia", "Jirim & tindak balas", "#fffbeb", "#92400e", 318, 44],
    ["Geologi", "Batu, mineral & Bumi", "#fef2f2", "#991b1b", 18, 104],
    ["Astronomi", "Planet, bintang & galaksi", "#f5f3ff", "#5b21b6", 168, 104],
    ["Meteorologi", "Cuaca & iklim Bumi", "#ecfeff", "#155e75", 318, 104]
  ];
  const boxes = cols.map(([t, d, bg, fg, x, y]) =>
    `<rect x="${x}" y="${y}" width="134" height="48" rx="9" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 67}" y="${y + 20}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 67}" y="${y + 37}" text-anchor="middle" font-size="9" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Enam bidang utama dalam sains serta kerjaya berkaitan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Bidang Sains Utama &amp; Kerjaya (Doktor, Jurutera, Ahli Farmasi)</text>
    ${boxes}
  </svg>`;
}

function s1RadasMakmal() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima radas makmal asas iaitu bikar, kelalang kon, silinder penyukat, tabung uji dan buret">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Radas Asas Makmal Sains &amp; Kegunaannya</text>
    <path d="M26 48 L26 116 Q26 122 32 122 L76 122 Q82 122 82 116 L82 48" fill="#dbeafe" fill-opacity="0.45" stroke="#2563eb" stroke-width="2"/>
    <line x1="22" y1="48" x2="86" y2="48" stroke="#2563eb" stroke-width="2"/>
    <text x="54" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Bikar</text>
    <text x="54" y="151" text-anchor="middle" font-size="8.5" fill="#475569">Menyukat kasar</text>
    <path d="M128 46 L128 64 L106 118 Q104 122 109 122 L165 122 Q170 122 168 118 L146 64 L146 46 Z" fill="#d1fae5" fill-opacity="0.5" stroke="#059669" stroke-width="2"/>
    <text x="137" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Kelalang Kon</text>
    <text x="137" y="151" text-anchor="middle" font-size="8.5" fill="#475569">Menggoncang cecair</text>
    <rect x="205" y="40" width="24" height="82" rx="3" fill="#fef3c7" fill-opacity="0.6" stroke="#d97706" stroke-width="2"/>
    <line x1="196" y1="122" x2="238" y2="122" stroke="#d97706" stroke-width="2.5"/>
    <path d="M206 58 L216 58 M206 74 L216 74 M206 90 L216 90 M206 106 L216 106" stroke="#b45309" stroke-width="1.3"/>
    <text x="217" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Silinder Penyukat</text>
    <text x="217" y="151" text-anchor="middle" font-size="8.5" fill="#475569">Isi padu tetap</text>
    <path d="M286 48 L286 106 Q286 122 298 122 Q310 122 310 106 L310 48" fill="#ede9fe" fill-opacity="0.6" stroke="#7c3aed" stroke-width="2"/>
    <text x="298" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Tabung Uji</text>
    <text x="298" y="151" text-anchor="middle" font-size="8.5" fill="#475569">Sampel kecil</text>
    <rect x="372" y="36" width="14" height="72" fill="#fee2e2" fill-opacity="0.6" stroke="#dc2626" stroke-width="1.8"/>
    <path d="M379 108 L379 124 M372 114 L386 114" stroke="#dc2626" stroke-width="2"/>
    <text x="379" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Buret &amp; Pipet</text>
    <text x="379" y="151" text-anchor="middle" font-size="8.5" fill="#475569">Sukatan tepat</text>
  </svg>`;
}

function s1SimbolBahaya() {
  const syms = [
    ["Mudah Terbakar", "Etanol, Petrol", "#fee2e2", "#dc2626", "API", 18, 40],
    ["Mengakis", "Asid & Alkali Pekat", "#fef3c7", "#d97706", "KAKIS", 168, 40],
    ["Beracun", "Merkuri, Sianida", "#f3e8ff", "#7c3aed", "RACUN", 318, 40],
    ["Mudah Meletup", "Natrium, Hidrogen", "#ffedd5", "#ea580c", "LETUP", 18, 102],
    ["Merengsa", "Kloroform, Ammonia", "#e0f2fe", "#0284c7", "X", 168, 102],
    ["Radioaktif", "Uranium, Plutonium", "#fef9c3", "#a16207", "RAD", 318, 102]
  ];
  const cards = syms.map(([name, ex, bg, bd, code, x, y]) =>
    `<rect x="${x}" y="${y}" width="134" height="52" rx="8" fill="${bg}" stroke="${bd}" stroke-width="1.5"/>
     <polygon points="${x + 22},${y + 12} ${x + 36},${y + 38} ${x + 8},${y + 38}" fill="#fff" stroke="${bd}" stroke-width="1.5"/>
     <text x="${x + 22}" y="${y + 33}" text-anchor="middle" font-size="6.5" font-weight="800" fill="${bd}">${code}</text>
     <text x="${x + 86}" y="${y + 23}" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">${name}</text>
     <text x="${x + 86}" y="${y + 39}" text-anchor="middle" font-size="8.5" fill="#334155">${ex}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Enam simbol amaran bahaya bahan kimia di makmal sains">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">6 Simbol Amaran Bahaya di Makmal Sains</text>
    ${cards}
  </svg>`;
}

function s1KuantitiSi() {
  const rows = [
    ["Panjang", "l", "meter (m)", "#eff6ff"],
    ["Jisim", "m", "kilogram (kg)", "#ecfdf5"],
    ["Masa", "t", "saat (s)", "#fffbeb"],
    ["Suhu", "T", "kelvin (K)", "#fef2f2"],
    ["Arus Elektrik", "I", "ampere (A)", "#f5f3ff"]
  ];
  const table = rows.map(([q, s, u, bg], i) => {
    const y = 48 + i * 22;
    return `<rect x="18" y="${y}" width="256" height="19" rx="4" fill="${bg}"/>
      <text x="28" y="${y + 13}" font-size="9.5" font-weight="700" fill="#0f172a">${q}</text>
      <text x="142" y="${y + 13}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">${s}</text>
      <text x="264" y="${y + 13}" text-anchor="end" font-size="9.5" font-weight="700" fill="#065f46">${u}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima kuantiti asas fizik, unit SI dan imbuhan unit">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="146" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">5 Kuantiti Asas &amp; Unit SI</text>
    <text x="28" y="42" font-size="9" font-weight="800" fill="#475569">Kuantiti</text>
    <text x="142" y="42" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">Simbol</text>
    <text x="264" y="42" text-anchor="end" font-size="9" font-weight="800" fill="#475569">Unit SI</text>
    ${table}
    <rect x="290" y="28" width="162" height="130" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="371" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7c3aed">Tangga Imbuhan Unit</text>
    <text x="371" y="68" text-anchor="middle" font-size="9.5" fill="#0f172a">kilo (k) = x 1 000 (10^3)</text>
    <text x="371" y="86" text-anchor="middle" font-size="9.5" fill="#0f172a">desi (d) = x 0.1 (10^-1)</text>
    <text x="371" y="104" text-anchor="middle" font-size="9.5" fill="#0f172a">senti (c) = x 0.01 (10^-2)</text>
    <text x="371" y="122" text-anchor="middle" font-size="9.5" fill="#0f172a">mili (m) = x 0.001 (10^-3)</text>
    <text x="371" y="140" text-anchor="middle" font-size="9.5" fill="#0f172a">mikro (u) = 10^-6 | nano = 10^-9</text>
  </svg>`;
}

function s1AlatUkur() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan kejituan alat pengukur dan kedudukan mata bebas ralat paralaks">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Kejituan Alat Pengukur &amp; Elak Ralat Paralaks</text>
    <rect x="18" y="38" width="212" height="120" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="124" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Kejituan Alat Panjang</text>
    <text x="28" y="78" font-size="9.5" font-weight="700" fill="#0f172a">1. Pembaris Meter: 0.1 cm</text>
    <text x="28" y="100" font-size="9.5" font-weight="700" fill="#059669">2. Angkup Vernier: 0.01 cm</text>
    <text x="28" y="122" font-size="9.5" font-weight="700" fill="#7c3aed">3. Tolok Skru Mikrometer: 0.01 mm</text>
    <text x="28" y="144" font-size="8.5" fill="#dc2626">Bacaan Sebenar = Bacaan - Ralat Sifar</text>
    <rect x="244" y="38" width="208" height="120" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="348" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Kedudukan Mata (Paralaks)</text>
    <rect x="266" y="126" width="164" height="16" fill="#fef3c7" stroke="#d97706"/>
    <line x1="348" y1="68" x2="348" y2="126" stroke="#059669" stroke-width="2.2"/>
    <circle cx="348" cy="66" r="6" fill="#059669"/>
    <text x="348" y="88" text-anchor="middle" font-size="8.5" font-weight="800" fill="#065f46">TEPAT (90 darjah)</text>
    <line x1="286" y1="74" x2="348" y2="126" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="410" y1="74" x2="348" y2="126" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="282" y="72" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">Salah</text>
    <text x="414" y="72" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">Salah</text>
  </svg>`;
}

function s1Ketumpatan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Susunan lapisan bahan mengikut ketumpatan dan segitiga rumus ketumpatan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Ketumpatan = Jisim / Isi Padu (Timbul &amp; Tenggelam)</text>
    <rect x="44" y="40" width="90" height="114" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <rect x="46" y="46" width="86" height="32" fill="#fde047" fill-opacity="0.7"/>
    <text x="89" y="66" text-anchor="middle" font-size="9" font-weight="700" fill="#713f12">Minyak (0.9)</text>
    <rect x="46" y="78" width="86" height="40" fill="#93c5fd" fill-opacity="0.7"/>
    <text x="89" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">Air (1.0 g/cm^3)</text>
    <rect x="46" y="118" width="86" height="34" fill="#cbd5e1"/>
    <text x="89" y="139" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Merkuri (13.6)</text>
    <rect x="74" y="42" width="28" height="12" rx="2" fill="#92400e"/>
    <text x="150" y="52" font-size="8.5" font-weight="700" fill="#92400e">Gabus (0.24) terapung</text>
    <circle cx="89" cy="144" r="6" fill="#475569"/>
    <text x="150" y="146" font-size="8.5" font-weight="700" fill="#334155">Besi (7.9) tenggelam</text>
    <polygon points="364,46 306,138 422,138" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <line x1="335" y1="92" x2="393" y2="92" stroke="#2563eb" stroke-width="1.8"/>
    <line x1="364" y1="92" x2="364" y2="138" stroke="#2563eb" stroke-width="1.8"/>
    <text x="364" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Jisim (m)</text>
    <text x="342" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">p</text>
    <text x="386" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">V</text>
    <text x="364" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">Unit: g/cm^3 atau kg/m^3</text>
  </svg>`;
}

function s1LangkahSaintifik() {
  const steps = [
    ["1. Masalah", 16, 40, "#eff6ff", "#1e3a8a"],
    ["2. Hipotesis", 104, 40, "#ecfdf5", "#065f46"],
    ["3. Pemboleh Ubah", 192, 40, "#fffbeb", "#92400e"],
    ["4. Rancang", 280, 40, "#f5f3ff", "#5b21b6"],
    ["5. Eksperimen", 368, 40, "#fef2f2", "#991b1b"],
    ["6. Kumpul Data", 368, 102, "#ecfeff", "#155e75"],
    ["7. Analisis Data", 260, 102, "#eff6ff", "#1e3a8a"],
    ["8. Kesimpulan", 152, 102, "#ecfdf5", "#065f46"],
    ["9. Laporan", 44, 102, "#fffbeb", "#92400e"]
  ];
  const nodes = steps.map(([lbl, x, y, bg, fg]) =>
    `<rect x="${x}" y="${y}" width="84" height="40" rx="8" fill="${bg}" stroke="#94a3b8"/>
     <text x="${x + 42}" y="${y + 24}" text-anchor="middle" font-size="8.8" font-weight="800" fill="${fg}">${lbl}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sembilan langkah berurutan dalam kaedah penyiasatan saintifik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">9 Langkah Penyiasatan Saintifik (Aliran Kerja)</text>
    ${nodes}
    <path d="M100 60 L104 60 M188 60 L192 60 M276 60 L280 60 M364 60 L368 60 M410 80 L410 102 M368 122 L344 122 M260 122 L236 122 M152 122 L128 122" stroke="#475569" stroke-width="2"/>
    <text x="235" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">Jika hipotesis ditolak, buat hipotesis baharu dan ulang ujian</text>
  </svg>`;
}

function s1PembolehUbah() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga jenis pemboleh ubah eksperimen iaitu dimanipulasi, bergerak balas dan dimalarkan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">3 Pemboleh Ubah Dalam Eksperimen Sains</text>
    <rect x="16" y="38" width="138" height="118" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <text x="85" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Dimanipulasi (PM)</text>
    <text x="85" y="78" text-anchor="middle" font-size="9" fill="#334155">Diubah oleh pengkaji</text>
    <text x="85" y="96" text-anchor="middle" font-size="9" fill="#334155">sebelum eksperimen</text>
    <text x="85" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">Paksi-x graf /</text>
    <text x="85" y="136" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">Lajur kiri jadual</text>
    <rect x="166" y="38" width="138" height="118" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    <text x="235" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Bergerak Balas (PB)</text>
    <text x="235" y="78" text-anchor="middle" font-size="9" fill="#334155">Diukur atau diperhatikan</text>
    <text x="235" y="96" text-anchor="middle" font-size="9" fill="#334155">sebagai kesan PM</text>
    <text x="235" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">Paksi-y graf /</text>
    <text x="235" y="136" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">Lajur kanan jadual</text>
    <rect x="316" y="38" width="138" height="118" rx="9" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
    <text x="385" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Dimalarkan (PD)</text>
    <text x="385" y="78" text-anchor="middle" font-size="9" fill="#334155">Ditetapkan sama</text>
    <text x="385" y="96" text-anchor="middle" font-size="9" fill="#334155">sepanjang ujian</text>
    <text x="385" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Menjamin ujian</text>
    <text x="385" y="136" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">adil &amp; sahih</text>
  </svg>`;
}

function s1BandulEksperimen() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Radas eksperimen bandul ringkas untuk menyiasat hubungan panjang benang dan tempoh ayunan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Contoh Eksperimen Bandul Ringkas</text>
    <rect x="46" y="144" width="120" height="8" rx="2" fill="#475569"/>
    <rect x="66" y="38" width="8" height="106" fill="#475569"/>
    <rect x="66" y="42" width="90" height="7" fill="#64748b"/>
    <line x1="142" y1="49" x2="142" y2="112" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>
    <line x1="142" y1="49" x2="178" y2="104" stroke="#0f172a" stroke-width="2"/>
    <circle cx="178" cy="108" r="10" fill="#dc2626" stroke="#991b1b" stroke-width="1.5"/>
    <circle cx="142" cy="116" r="10" fill="#fca5a5" fill-opacity="0.5" stroke="#dc2626" stroke-dasharray="3 2"/>
    <text x="192" y="84" font-size="9" font-weight="700" fill="#1e3a8a">Panjang benang (PM)</text>
    <rect x="242" y="40" width="210" height="114" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="347" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Pemboleh Ubah &amp; Kesimpulan</text>
    <text x="254" y="82" font-size="9.5" fill="#1e3a8a">PM: Panjang benang (cm)</text>
    <text x="254" y="102" font-size="9.5" fill="#065f46">PB: Tempoh 10 ayunan (s)</text>
    <text x="254" y="122" font-size="9.5" fill="#92400e">PD: Jisim ladung &amp; sudut ayunan</text>
    <text x="254" y="142" font-size="9" font-weight="700" fill="#dc2626">Semakin panjang benang, semakin lama tempoh</text>
  </svg>`;
}

export const DIAGRAMS_S1_B01 = {
  "s1-b01-bidang-sains": s1BidangSains,
  "s1-b01-radas-makmal": s1RadasMakmal,
  "s1-b01-simbol-bahaya": s1SimbolBahaya,
  "s1-b01-kuantiti-si": s1KuantitiSi,
  "s1-b01-alat-ukur": s1AlatUkur,
  "s1-b01-ketumpatan": s1Ketumpatan,
  "s1-b01-langkah-saintifik": s1LangkahSaintifik,
  "s1-b01-pemboleh-ubah": s1PembolehUbah,
  "s1-b01-bandul-eksperimen": s1BandulEksperimen
};
