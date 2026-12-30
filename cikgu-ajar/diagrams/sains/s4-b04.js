function s4TonggakSektor() {
  const tonggak = [
    ["Tenaga", "Cekap & jimat", "#dcfce7", "#166534", 16],
    ["Alam Sekitar", "Pulihara bumi", "#dbeafe", "#1e40af", 128],
    ["Ekonomi", "Teknologi mampan", "#fef3c7", "#92400e", 240],
    ["Sosial", "Kualiti hidup", "#f3e8ff", "#6b21a8", 352]
  ];
  const boxes = tonggak.map(([t, d, bg, fg, x]) =>
    `<rect x="${x}" y="34" width="102" height="40" rx="7" fill="${bg}" stroke="${fg}" stroke-width="1.3"/>
     <text x="${x + 51}" y="51" text-anchor="middle" font-size="10" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 51}" y="65" text-anchor="middle" font-size="8.2" fill="#334155">${d}</text>`
  ).join("");
  const sek = [
    ["Tenaga", 16, 94], ["Pertanian & Hutan", 146, 94], ["Pengangkutan", 276, 94],
    ["Sisa & Air Sisa", 16, 128], ["Bangunan (GBI)", 146, 128], ["Industri & TMK Hijau", 276, 128]
  ];
  const sboxes = sek.map(([s, x, y]) =>
    `<rect x="${x}" y="${y}" width="178" height="27" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
     <text x="${x + 89}" y="${y + 17}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">${s}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat tonggak Dasar Teknologi Hijau Kebangsaan dan tujuh sektor Teknologi Hijau">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Dasar TH Kebangsaan (Julai 2009): 4 Tonggak &amp; 7 Sektor</text>
    ${boxes}
    <text x="235" y="88" text-anchor="middle" font-size="9" font-weight="800" fill="#0f766e">7 Sektor Utama Teknologi Hijau (Termasuk Bangunan Berlian &amp; TMK)</text>
    ${sboxes}
  </svg>`;
}

function s4TenagaBaharu() {
  const clean = [
    ["Solar", "Cahaya sepanjang tahun", "#fef9c3", "#a16207", 244, 48],
    ["Hidroelektrik", "Empangan Kenyir", "#dbeafe", "#1d4ed8", 352, 48],
    ["Angin & Ombak", "Bersih bebas asap", "#ecfeff", "#0e7490", 244, 92],
    ["Geoterma & Bio", "Haba bumi & organik", "#dcfce7", "#15803d", 352, 92]
  ];
  const cboxes = clean.map(([t, d, bg, fg, x, y]) =>
    `<rect x="${x}" y="${y}" width="102" height="38" rx="6" fill="${bg}" stroke="${fg}"/>
     <text x="${x + 51}" y="${y + 16}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 51}" y="${y + 29}" text-anchor="middle" font-size="7.8" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan bahan api fosil dengan sumber tenaga boleh baharu">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Peralihan Sektor Tenaga: Bahan Api Fosil vs Boleh Baharu</text>
    <rect x="16" y="34" width="186" height="126" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="109" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">Tidak Boleh Baharu (Fosil)</text>
    <rect x="30" y="62" width="158" height="24" rx="5" fill="#fee2e2"/>
    <text x="109" y="78" text-anchor="middle" font-size="9" font-weight="700" fill="#7f1d1d">Petroleum, Arang Batu, Gas Asli</text>
    <path d="M109 88 L109 102" stroke="#dc2626" stroke-width="2"/>
    <polygon points="104,100 114,100 109,107" fill="#dc2626"/>
    <rect x="26" y="109" width="166" height="42" rx="6" fill="#fff" stroke="#fca5a5"/>
    <text x="109" y="126" text-anchor="middle" font-size="8.8" font-weight="700" fill="#991b1b">Bebas CO2 &amp; Gas Rumah Hijau</text>
    <text x="109" y="141" text-anchor="middle" font-size="8.3" fill="#475569">Pemanasan global, banjir &amp; kemarau</text>
    <path d="M206 96 L230 96" stroke="#059669" stroke-width="3"/>
    <polygon points="227,90 237,96 227,102" fill="#059669"/>
    <rect x="238" y="34" width="222" height="126" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="349" y="44" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Tenaga Boleh Baharu &amp; Cekap</text>
    ${cboxes}
    <rect x="244" y="135" width="210" height="20" rx="4" fill="#d1fae5"/>
    <text x="349" y="148" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">LED + Tutup Suis + Aircond 24-25 darjah C</text>
  </svg>`;
}

function s4Sisa5R() {
  const steps = [
    ["1. Tolak", "Refuse", "#fee2e2", "#991b1b", 16],
    ["2. Kurang", "Reduce", "#ffedd5", "#9a3412", 104],
    ["3. Guna Semula", "Reuse", "#fef9c3", "#854d0e", 192],
    ["4. Kitar Semula", "Recycle", "#dcfce7", "#166534", 280],
    ["5. Pulih", "Recovery", "#dbeafe", "#1e40af", 368]
  ];
  const cards = steps.map(([t, s, bg, fg, x]) =>
    `<rect x="${x}" y="38" width="84" height="50" rx="7" fill="${bg}" stroke="${fg}" stroke-width="1.3"/>
     <text x="${x + 42}" y="58" text-anchor="middle" font-size="9.2" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 42}" y="74" text-anchor="middle" font-size="8.2" fill="#334155">${s}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hierarki pengurusan sisa 5R serta olahan kompos dan biojisim">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Konsep 5R ke Arah Sisa Sifar &amp; Rawatan Biologi</text>
    ${cards}
    <rect x="16" y="100" width="212" height="58" rx="8" fill="#fef3c7" stroke="#d97706"/>
    <text x="122" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Fakta Kertas &amp; Tapak Pelupusan</text>
    <text x="122" y="133" text-anchor="middle" font-size="8.5" fill="#334155">1 tan kertas = 2 hingga 4 tan kayu</text>
    <text x="122" y="147" text-anchor="middle" font-size="8.5" fill="#334155">Sisa reput bebas metana &amp; larut resapan</text>
    <rect x="242" y="100" width="212" height="58" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="348" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Solusi Hijau (Pengasingan 2015)</text>
    <text x="348" y="133" text-anchor="middle" font-size="8.5" fill="#334155">Rawatan biologi -> Baja kompos &amp; Biojisim</text>
    <text x="348" y="147" text-anchor="middle" font-size="8.5" fill="#334155">Loji air sisa bersihkan kumbahan</text>
  </svg>`;
}

function s4PengangkutanHijau() {
  const tiers = [
    ["Pejalan Kaki & Basikal (Sifar CO2)", 90, 40, "#dcfce7", "#166534"],
    ["Pengangkutan Awam: MRT & Bas Elektrik Melaka", 140, 68, "#d1fae5", "#065f46"],
    ["Kenderaan Berkumpulan / NGV (LNG & CNG)", 190, 96, "#e0f2fe", "#075985"],
    ["EEV, Hibrid & Biodiesel Sawit", 230, 124, "#fef3c7", "#92400e"]
  ];
  const bars = tiers.map(([lbl, w, y, bg, fg]) =>
    `<rect x="${135 - w / 2}" y="${y}" width="${w}" height="22" rx="5" fill="${bg}" stroke="${fg}"/>
     <text x="135" y="${y + 14.5}" text-anchor="middle" font-size="8.2" font-weight="700" fill="${fg}">${lbl}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Piramid pengangkutan hijau berbanding kesan asap kenderaan petrol">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Piramid Pengangkutan Hijau vs Pencemaran Fosil</text>
    ${bars}
    <rect x="266" y="38" width="188" height="58" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="360" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Asap Petrol &amp; Diesel (95%)</text>
    <text x="360" y="69" text-anchor="middle" font-size="8.3" fill="#334155">NOx + Hidrokarbon + UV -> Asbut 1954</text>
    <text x="360" y="83" text-anchor="middle" font-size="8.3" fill="#334155">Hujan asid hakis konkrit, besi &amp; tayar</text>
    <rect x="266" y="104" width="188" height="52" rx="8" fill="#eff6ff" stroke="#2563eb"/>
    <text x="360" y="121" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Bahan Api Bio Malaysia</text>
    <text x="360" y="136" text-anchor="middle" font-size="8.3" fill="#334155">Metil ester asid lemak &amp; bioetanol</text>
    <text x="360" y="149" text-anchor="middle" font-size="8.3" fill="#334155">Sumber minyak sayuran &amp; lemak haiwan</text>
  </svg>`;
}

function s4JejakKarbon() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Faktor meningkatkan jejak kaki karbon dan amalan mengecilkannya">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Jejak Kaki Karbon (CO2 Aktiviti Manusia)</text>
    <rect x="16" y="38" width="196" height="120" rx="9" fill="#fef2f2" stroke="#ef4444"/>
    <text x="114" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">Menambah Jejak Karbon</text>
    <text x="26" y="76" font-size="8.8" fill="#334155">- Memandu kereta petrol seorang diri</text>
    <text x="26" y="96" font-size="8.8" fill="#334155">- Pembakaran terbuka sampah &amp; ladang</text>
    <text x="26" y="116" font-size="8.8" fill="#334155">- Membazir elektrik &amp; aircond 16 darjah C</text>
    <text x="26" y="136" font-size="8.8" fill="#334155">- Sisa makanan terbuang ke tapak lupus</text>
    <path d="M218 98 L252 98" stroke="#059669" stroke-width="3"/>
    <polygon points="248,92 258,98 248,104" fill="#059669"/>
    <rect x="260" y="38" width="194" height="120" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="357" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Mengecilkan Jejak Karbon</text>
    <text x="270" y="76" font-size="8.8" fill="#334155">+ Berbasikal, berjalan &amp; kongsi kereta</text>
    <text x="270" y="96" font-size="8.8" fill="#334155">+ Tutup suis, LED &amp; suhu 24-25 darjah C</text>
    <text x="270" y="116" font-size="8.8" fill="#334155">+ Amalkan 5R &amp; guna beg kitar semula</text>
    <text x="270" y="136" font-size="8.8" fill="#334155">+ Tanam pokok serap CO2 (fotosintesis)</text>
  </svg>`;
}

function s4SintesisLestari() {
  const nodes = [
    ["Tenaga 4.2", "Solar, Hidro Kenyir, 5 Bintang", "#fef9c3", "#a16207", 18, 40],
    ["Sisa 4.3", "5R, Kompos & Loji Air Sisa", "#dcfce7", "#166534", 244, 40],
    ["Tani & Hutan 4.4", "Kawalan biologi & Renjer Hutan", "#d1fae5", "#065f46", 18, 108],
    ["Angkut 4.5", "NGV, Biofuel & Bas Elektrik", "#e0f2fe", "#075985", 244, 108]
  ];
  const boxes = nodes.map(([t, d, bg, fg, x, y]) =>
    `<rect x="${x}" y="${y}" width="208" height="46" rx="8" fill="${bg}" stroke="${fg}" stroke-width="1.4"/>
     <text x="${x + 104}" y="${y + 19}" text-anchor="middle" font-size="10" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 104}" y="${y + 35}" text-anchor="middle" font-size="8.5" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Peta sintesis bandar lestari menggabungkan empat sektor Teknologi Hijau">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Sintesis SPM Bab 4: Pelan Bandar Lestari &amp; Pameran IGEM</text>
    ${boxes}
    <rect x="155" y="76" width="160" height="36" rx="18" fill="#059669"/>
    <text x="235" y="98" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">Jejak Karbon Sifar</text>
  </svg>`;
}

export const DIAGRAMS_S4_B04 = {
  "s4-b04-tonggak-sektor": s4TonggakSektor,
  "s4-b04-tenaga-baharu": s4TenagaBaharu,
  "s4-b04-sisa-5r": s4Sisa5R,
  "s4-b04-pengangkutan-hijau": s4PengangkutanHijau,
  "s4-b04-jejak-karbon": s4JejakKarbon,
  "s4-b04-sintesis-lestari": s4SintesisLestari
};
