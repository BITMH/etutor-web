function s6TigaRangka() {
  const cols = [
    ["Rangka Dalam", "Tulang & rawan", "Semua vertebrata", "(termasuk ular & paus)", "#dbeafe", "#1e40af", 16],
    ["Rangka Luar", "Kitin berlilin / cangkerang", "Serangga, ketam", "Cegah dehidrasi", "#fef3c7", "#92400e", 166],
    ["Rangka Hidrostatik", "Bendalir bertekanan", "Cacing, lintah, obor", "Otot lingkar & membujur", "#dcfce7", "#166534", 316]
  ];
  const cards = cols.map(([t, a, b, c, bg, fg, x]) =>
    `<rect x="${x}" y="36" width="138" height="84" rx="8" fill="${bg}" stroke="${fg}" stroke-width="1.4"/>
     <text x="${x + 69}" y="55" text-anchor="middle" font-size="10" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 69}" y="73" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">${a}</text>
     <text x="${x + 69}" y="90" text-anchor="middle" font-size="8.2" fill="#334155">${b}</text>
     <text x="${x + 69}" y="106" text-anchor="middle" font-size="8" fill="#475569">${c}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga jenis rangka haiwan iaitu rangka dalam, rangka luar dan rangka hidrostatik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">3 Jenis Sistem Sokongan Haiwan &amp; Adaptasi Habitat</text>
    ${cards}
    <rect x="16" y="128" width="438" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="147" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f172a">Paus: Rangka kecil (daya apungan air) | Burung: Tulang berongga ringan &amp; sternum luas</text>
  </svg>`;
}

function s6SigmoidEkdisis() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan lengkung pertumbuhan sigmoid dengan lengkung tangga ekdisis serangga">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Lengkung Sigmoid vs Lengkung Tangga Ekdisis</text>
    <rect x="16" y="34" width="212" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d4ed8">Lengkung Sigmoid Umum (S)</text>
    <line x1="38" y1="130" x2="210" y2="130" stroke="#334155" stroke-width="1.5"/>
    <line x1="38" y1="62" x2="38" y2="130" stroke="#334155" stroke-width="1.5"/>
    <path d="M42 126 C78 124, 92 108, 114 88 C136 68, 162 66, 198 72" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <text x="122" y="148" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">Lambat -> Eksponen -> Perlahan -> Dewasa -> Tua</text>
    <rect x="242" y="34" width="212" height="126" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="348" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Graf Tangga Berperingkat (Belalang)</text>
    <line x1="264" y1="130" x2="438" y2="130" stroke="#334155" stroke-width="1.5"/>
    <line x1="264" y1="62" x2="264" y2="130" stroke="#334155" stroke-width="1.5"/>
    <polyline points="266,126 300,126 300,108 338,108 338,88 380,88 380,68 432,68" fill="none" stroke="#059669" stroke-width="2.5"/>
    <text x="319" y="102" text-anchor="middle" font-size="7.8" font-weight="700" fill="#065f46">Instar</text>
    <text x="356" y="82" text-anchor="middle" font-size="7.8" font-weight="700" fill="#b45309">Ekdisis</text>
    <text x="348" y="148" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">Melintang: Instar (nimfa) | Menegak: Ekdisis</text>
  </svg>`;
}

function s6RangkaSendi() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pembahagian rangka paksi dan apendaj manusia serta empat komponen sendi">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">Sistem Rangka Manusia (206 Tulang) &amp; Struktur Sendi</text>
    <rect x="16" y="36" width="212" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="122" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#075985">Rangka Paksi (Tengah)</text>
    <text x="122" y="69" text-anchor="middle" font-size="8.2" fill="#334155">Tengkorak, 33 ruas vertebra, sternum</text>
    <text x="122" y="82" text-anchor="middle" font-size="8.2" fill="#334155">12 pasang rusuk (7 terus, 3 rawan, 2 bebas)</text>
    <rect x="16" y="100" width="212" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="122" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">Rangka Apendaj (Anggota)</text>
    <text x="122" y="133" text-anchor="middle" font-size="8.2" fill="#334155">Lengkungan pektoral &amp; pelvis</text>
    <text x="122" y="146" text-anchor="middle" font-size="8.2" fill="#334155">Humerus-Radius-Ulna | Femur-Tibia-Fibula</text>
    <rect x="242" y="36" width="212" height="122" rx="8" fill="#fffbeb" stroke="#d97706"/>
    <text x="348" y="54" text-anchor="middle" font-size="9.8" font-weight="800" fill="#92400e">4 Struktur Sendi Engsel</text>
    <text x="252" y="76" font-size="8.5" font-weight="700" fill="#0f172a">Ligamen: Kenyal, tulang ke tulang</text>
    <text x="252" y="96" font-size="8.5" font-weight="700" fill="#0f172a">Tendon: Tak kenyal, otot ke tulang</text>
    <text x="252" y="116" font-size="8.5" font-weight="700" fill="#0f172a">Rawan: Kusyen kurangkan geseran</text>
    <text x="252" y="136" font-size="8.5" font-weight="700" fill="#0f172a">Cecair Sinovial: Pelincir &amp; nutrien</text>
  </svg>`;
}

function s6OtotPertumbuhan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Mekanisme otot berantagonis lengan serta lengkung pertumbuhan lelaki berbanding perempuan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Otot Berantagonis &amp; Pola Pertumbuhan Remaja</text>
    <rect x="16" y="36" width="210" height="122" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="121" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Otot Berantagonis Lengan</text>
    <rect x="26" y="64" width="190" height="38" rx="6" fill="#fff" stroke="#fca5a5"/>
    <text x="121" y="79" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e40af">Membengkokkan Lengan:</text>
    <text x="121" y="93" text-anchor="middle" font-size="8.2" fill="#334155">Biseps mengecut | Triseps mengendur</text>
    <rect x="26" y="108" width="190" height="38" rx="6" fill="#fff" stroke="#fca5a5"/>
    <text x="121" y="123" text-anchor="middle" font-size="8.5" font-weight="800" fill="#065f46">Meluruskan Lengan:</text>
    <text x="121" y="137" text-anchor="middle" font-size="8.2" fill="#334155">Biseps mengendur | Triseps mengecut</text>
    <rect x="240" y="36" width="214" height="122" rx="8" fill="#f0f9ff" stroke="#0284c7"/>
    <text x="347" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#075985">Pertumbuhan Lelaki vs Perempuan</text>
    <line x1="262" y1="132" x2="438" y2="132" stroke="#334155" stroke-width="1.5"/>
    <line x1="262" y1="64" x2="262" y2="132" stroke="#334155" stroke-width="1.5"/>
    <path d="M266 126 Q315 104 344 82 Q382 68 430 66" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <path d="M266 126 Q308 94 334 84 Q374 82 430 80" fill="none" stroke="#db2777" stroke-width="2.2" stroke-dasharray="4 2"/>
    <text x="320" y="78" font-size="7.6" font-weight="700" fill="#be185d">12-14 thn: P awal</text>
    <text x="394" y="62" font-size="7.6" font-weight="700" fill="#1d4ed8">14-20 thn: L pintas</text>
    <text x="347" y="148" text-anchor="middle" font-size="8" font-weight="700" fill="#334155">Bayi -> Kanak2 -> Remaja -> Dewasa -> Tua</text>
  </svg>`;
}

function s6TumbuhanSokongan() {
  const cols = [
    ["Pokok Berkayu", "Tisu berkayu berlignin", "Akar banir, sokong, jangkang", "#fef3c7", "#92400e", 16],
    ["Pokok Herba", "Kesegahan sel air", "Sulur paut, duri, cengkam", "#dcfce7", "#166534", 166],
    ["Tumbuhan Akuatik", "Daya apungan air", "Tisu aerenkima beruang udara", "#e0f2fe", "#075985", 316]
  ];
  const boxes = cols.map(([t, a, b, bg, fg, x]) =>
    `<rect x="${x}" y="38" width="138" height="84" rx="8" fill="${bg}" stroke="${fg}" stroke-width="1.4"/>
     <text x="${x + 69}" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 69}" y="78" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0f172a">${a}</text>
     <text x="${x + 69}" y="98" text-anchor="middle" font-size="8" fill="#334155">${b}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sistem sokongan tumbuhan berkayu, tumbuhan herba dan tumbuhan akuatik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">Sistem Sokongan Tumbuhan Darat &amp; Akuatik</text>
    ${boxes}
    <rect x="16" y="130" width="438" height="28" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="148" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">Contoh: Durian (Banir), Bakau (Jangkang), Keembung (Segah), Teratai &amp; Keladi Bunting (Aerenkima)</text>
  </svg>`;
}

function s6GelangKesihatan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Mengira usia pokok menggunakan gelang pertumbuhan dan penjagaan kesihatan sistem rangka">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Gelang Tahun Pokok (Gerudi 75%) &amp; Kesihatan Rangka</text>
    <rect x="16" y="36" width="206" height="122" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="119" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#854d0e">1 Gelang = 1 Tahun Usia</text>
    <circle cx="82" cy="100" r="36" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
    <circle cx="82" cy="100" r="27" fill="none" stroke="#b45309" stroke-width="1.2"/>
    <circle cx="82" cy="100" r="18" fill="none" stroke="#b45309" stroke-width="1.2"/>
    <circle cx="82" cy="100" r="9" fill="none" stroke="#b45309" stroke-width="1.2"/>
    <line x1="82" y1="100" x2="118" y2="100" stroke="#dc2626" stroke-width="2.5"/>
    <text x="166" y="88" text-anchor="middle" font-size="8.2" font-weight="700" fill="#991b1b">Gerudi khas</text>
    <text x="166" y="102" text-anchor="middle" font-size="8.2" font-weight="700" fill="#991b1b">75% mata</text>
    <text x="166" y="116" text-anchor="middle" font-size="8" fill="#334155">(Elak tebang)</text>
    <rect x="236" y="36" width="218" height="122" rx="8" fill="#eff6ff" stroke="#2563eb"/>
    <text x="345" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Kesihatan Tulang &amp; 3 Kerjaya</text>
    <text x="246" y="75" font-size="8.4" font-weight="700" fill="#0f172a">Nutrisi: Kalsium &amp; Vitamin D (elak osteoporosis)</text>
    <text x="246" y="95" font-size="8.4" font-weight="700" fill="#0f172a">Postur tegak: Sejajar pusat graviti</text>
    <text x="246" y="116" font-size="8.3" fill="#334155">1. Ortopedik: Rawat tulang &amp; osteoporosis</text>
    <text x="246" y="133" font-size="8.3" fill="#334155">2. Kiropraktor: Selaras tulang belakang</text>
    <text x="246" y="150" font-size="8.3" fill="#334155">3. Fisioterapi: Pulih fungsi anggota</text>
  </svg>`;
}

export const DIAGRAMS_S4_B06 = {
  "s4-b06-tiga-rangka": s6TigaRangka,
  "s4-b06-sigmoid-ekdisis": s6SigmoidEkdisis,
  "s4-b06-rangka-sendi": s6RangkaSendi,
  "s4-b06-otot-pertumbuhan": s6OtotPertumbuhan,
  "s4-b06-tumbuhan-sokongan": s6TumbuhanSokongan,
  "s4-b06-gelang-kesihatan": s6GelangKesihatan
};
