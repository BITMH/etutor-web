function s5DnaKromosom() {
  const hier = [
    ["Nukleus", "Pusat kawal sel", "#ede9fe", "#5b21b6", 16],
    ["Kromosom", "46 (44+XX / XY)", "#dbeafe", "#1e40af", 128],
    ["Molekul DNA", "Heliks ganda dua", "#dcfce7", "#166534", 240],
    ["Gen", "Segmen ciri", "#fef3c7", "#92400e", 352]
  ];
  const boxes = hier.map(([t, d, bg, fg, x]) =>
    `<rect x="${x}" y="38" width="100" height="44" rx="7" fill="${bg}" stroke="${fg}" stroke-width="1.3"/>
     <text x="${x + 50}" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 50}" y="71" text-anchor="middle" font-size="8.2" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hierarki bahan genetik daripada nukleus, kromosom, DNA hingga unit nukleotida">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">Hierarki Genetik &amp; 3 Komponen Unit Nukleotida DNA</text>
    ${boxes}
    <path d="M116 60 L127 60 M228 60 L239 60 M340 60 L351 60" stroke="#64748b" stroke-width="2"/>
    <rect x="16" y="96" width="438" height="62" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="114" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">Unit Asas DNA = Nukleotida (3 Komponen Wajib SPM)</text>
    <circle cx="96" cy="136" r="11" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="96" y="139" text-anchor="middle" font-size="8" font-weight="800" fill="#713f12">P</text>
    <text x="148" y="140" font-size="8.8" font-weight="700" fill="#334155">Kumpulan Fosfat</text>
    <polygon points="242,126 254,135 249,148 235,148 230,135" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
    <text x="262" y="140" font-size="8.8" font-weight="700" fill="#334155">Gula Deoksiribosa</text>
    <rect x="358" y="128" width="26" height="18" rx="3" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="392" y="140" font-size="8.8" font-weight="700" fill="#334155">Bes Bernitrogen</text>
  </svg>`;
}

function s5MitosisMeiosis() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan pembahagian sel mitosis dan meiosis serta pindah silang">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Mitosis (Sel Soma) vs Meiosis (Organ Pembiakan)</text>
    <rect x="16" y="34" width="212" height="126" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="52" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1d4ed8">MITOSIS (PMAT)</text>
    <circle cx="122" cy="76" r="15" fill="#fff" stroke="#2563eb" stroke-width="1.8"/>
    <text x="122" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">2n=46</text>
    <path d="M110 92 L82 110 M134 92 L162 110" stroke="#2563eb" stroke-width="1.8"/>
    <circle cx="76" cy="122" r="13" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
    <text x="76" y="126" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">2n</text>
    <circle cx="168" cy="122" r="13" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
    <text x="168" y="126" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">2n</text>
    <text x="122" y="150" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">2 sel anak seiras | Baiki luka &amp; tumbuh</text>
    <rect x="242" y="34" width="212" height="126" rx="9" fill="#f5f3ff" stroke="#7c3aed"/>
    <text x="348" y="52" text-anchor="middle" font-size="10.2" font-weight="800" fill="#5b21b6">MEIOSIS I &amp; II (Variasi)</text>
    <circle cx="348" cy="76" r="15" fill="#fff" stroke="#7c3aed" stroke-width="1.8"/>
    <text x="348" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="#5b21b6">2n=46</text>
    <text x="415" y="79" text-anchor="middle" font-size="7.8" font-weight="700" fill="#7c3aed">Pindah Silang</text>
    <path d="M336 92 L286 112 M344 92 L328 112 M352 92 L368 112 M360 92 L410 112" stroke="#7c3aed" stroke-width="1.5"/>
    <circle cx="284" cy="124" r="11" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="284" y="128" text-anchor="middle" font-size="8" font-weight="800" fill="#5b21b6">n</text>
    <circle cx="326" cy="124" r="11" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="326" y="128" text-anchor="middle" font-size="8" font-weight="800" fill="#5b21b6">n</text>
    <circle cx="370" cy="124" r="11" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="370" y="128" text-anchor="middle" font-size="8" font-weight="800" fill="#5b21b6">n</text>
    <circle cx="412" cy="124" r="11" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="412" y="128" text-anchor="middle" font-size="8" font-weight="800" fill="#5b21b6">n</text>
    <text x="348" y="150" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">4 gamet tidak seiras (n=23) | Testis/Ovari</text>
  </svg>`;
}

function s5MutasiKariotip() {
  const rows = [
    ["Sindrom Down", "47 (Trisomi 21)", "Leher pendek, mata sepet", "#fef3c7", "#92400e", 16, 42],
    ["Sindrom Turner", "45 (44 + XO)", "Perempuan tiada ciri seks", "#fce7f3", "#9d174d", 16, 82],
    ["Klinefelter", "47 (44 + XXY)", "Lelaki testis kecil, mandul", "#dbeafe", "#1e40af", 16, 122]
  ];
  const left = rows.map(([t, f, d, bg, fg, x, y]) =>
    `<rect x="${x}" y="${y}" width="210" height="34" rx="6" fill="${bg}" stroke="${fg}"/>
     <text x="${x + 10}" y="${y + 15}" font-size="9.2" font-weight="800" fill="${fg}">${t}: ${f}</text>
     <text x="${x + 10}" y="${y + 28}" font-size="8.2" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan mutasi kromosom dan mutasi gen serta saringan talasemia">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">Mutasi Kromosom (45/47) vs Mutasi Gen</text>
    ${left}
    <rect x="242" y="42" width="212" height="114" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="348" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">4 Mutasi Gen Utama</text>
    <text x="252" y="80" font-size="8.6" font-weight="700" fill="#0f172a">1. Hemofilia (Kromosom X): Sukar beku</text>
    <text x="252" y="99" font-size="8.6" font-weight="700" fill="#0f172a">2. Buta Warna (Kromosom X): Merah/Hijau</text>
    <text x="252" y="118" font-size="8.6" font-weight="700" fill="#0f172a">3. Anemia Sel Sabit: Sel bentuk sabit</text>
    <text x="252" y="137" font-size="8.6" font-weight="700" fill="#0f172a">4. Talasemia: Sel kecil (Saringan KKM)</text>
  </svg>`;
}

function s5DnaRekombinan() {
  const steps = [
    ["1. Potong", "Enzim pemotong", "#dbeafe", "#1e40af", 16],
    ["2. Cantum", "Enzim ligase", "#ede9fe", "#5b21b6", 128],
    ["3. Bakteria", "E. coli + plasmid", "#dcfce7", "#166534", 240],
    ["4. Tangki", "Tulenkan insulin", "#fef3c7", "#92400e", 352]
  ];
  const boxes = steps.map(([t, d, bg, fg, x]) =>
    `<rect x="${x}" y="42" width="100" height="52" rx="7" fill="${bg}" stroke="${fg}" stroke-width="1.4"/>
     <text x="${x + 50}" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 50}" y="81" text-anchor="middle" font-size="8.2" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aliran teknologi DNA rekombinan menghasilkan insulin manusia melalui bakteria E. coli">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Teknologi DNA Rekombinan: Penghasilan Insulin &amp; GMO</text>
    ${boxes}
    <path d="M116 68 L127 68 M228 68 L239 68 M340 68 L351 68" stroke="#059669" stroke-width="2.2"/>
    <rect x="16" y="106" width="212" height="52" rx="7" fill="#ecfdf5" stroke="#10b981"/>
    <text x="122" y="124" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">Kebaikan GMO &amp; Rekombinan</text>
    <text x="122" y="140" text-anchor="middle" font-size="8.2" fill="#334155">Rawat diabetes; padi/jagung/sawit tahan perosak</text>
    <rect x="242" y="106" width="212" height="52" rx="7" fill="#fef2f2" stroke="#ef4444"/>
    <text x="348" y="124" text-anchor="middle" font-size="9.2" font-weight="800" fill="#991b1b">Kawalan Etika &amp; Undang-Undang</text>
    <text x="348" y="140" text-anchor="middle" font-size="8.2" fill="#334155">Elak alahan, kepupusan &amp; senjata biologi</text>
  </svg>`;
}

function s5VariasiGraf() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan lengkung taburan normal variasi selanjar dan carta bar diskret variasi tak selanjar">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Graf Variasi Selanjar vs Variasi Tak Selanjar</text>
    <rect x="16" y="34" width="212" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d4ed8">Variasi Selanjar (Taburan Normal)</text>
    <line x1="36" y1="126" x2="210" y2="126" stroke="#334155" stroke-width="1.5"/>
    <line x1="36" y1="62" x2="36" y2="126" stroke="#334155" stroke-width="1.5"/>
    <rect x="52" y="108" width="22" height="18" fill="#93c5fd" stroke="#2563eb"/>
    <rect x="74" y="88" width="22" height="38" fill="#93c5fd" stroke="#2563eb"/>
    <rect x="96" y="66" width="22" height="60" fill="#60a5fa" stroke="#2563eb"/>
    <rect x="118" y="66" width="22" height="60" fill="#60a5fa" stroke="#2563eb"/>
    <rect x="140" y="88" width="22" height="38" fill="#93c5fd" stroke="#2563eb"/>
    <rect x="162" y="108" width="22" height="18" fill="#93c5fd" stroke="#2563eb"/>
    <path d="M48 122 Q118 42 190 122" fill="none" stroke="#1e3a8a" stroke-width="2"/>
    <text x="122" y="143" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">Tinggi, Jisim, Warna Kulit (Genetik + Sekitar)</text>
    <rect x="242" y="34" width="212" height="126" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
    <text x="348" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">Variasi Tak Selanjar (Carta Bar)</text>
    <line x1="264" y1="126" x2="438" y2="126" stroke="#334155" stroke-width="1.5"/>
    <line x1="264" y1="62" x2="264" y2="126" stroke="#334155" stroke-width="1.5"/>
    <rect x="278" y="78" width="24" height="48" fill="#c4b5fd" stroke="#6d28d9"/>
    <rect x="316" y="94" width="24" height="32" fill="#c4b5fd" stroke="#6d28d9"/>
    <rect x="354" y="106" width="24" height="20" fill="#c4b5fd" stroke="#6d28d9"/>
    <rect x="392" y="68" width="24" height="58" fill="#a78bfa" stroke="#6d28d9"/>
    <text x="290" y="136" text-anchor="middle" font-size="7.8" fill="#4c1d95">A</text>
    <text x="328" y="136" text-anchor="middle" font-size="7.8" fill="#4c1d95">B</text>
    <text x="366" y="136" text-anchor="middle" font-size="7.8" fill="#4c1d95">AB</text>
    <text x="404" y="136" text-anchor="middle" font-size="7.8" fill="#4c1d95">O</text>
    <text x="348" y="150" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">Darah, Cap Jari, Lidah (Genetik Sahaja)</text>
  </svg>`;
}

function s5HydrangeaFaktor() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Faktor genetik dan faktor persekitaran pH tanah pada bunga Hydrangea">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Punca Variasi: Faktor Genetik &amp; Persekitaran (Hydrangea sp.)</text>
    <rect x="16" y="36" width="208" height="122" rx="8" fill="#f8fafc" stroke="#64748b"/>
    <text x="120" y="54" text-anchor="middle" font-size="9.8" font-weight="800" fill="#1e3a8a">4 Faktor Genetik Variasi</text>
    <text x="26" y="75" font-size="8.6" font-weight="700" fill="#334155">1. Pindah silang semasa Profasa I</text>
    <text x="26" y="95" font-size="8.6" font-weight="700" fill="#334155">2. Penyusunan kromosom secara bebas</text>
    <text x="26" y="115" font-size="8.6" font-weight="700" fill="#334155">3. Persenyawaan secara rawak</text>
    <text x="26" y="135" font-size="8.6" font-weight="700" fill="#334155">4. Mutasi spontan / mutagen</text>
    <rect x="238" y="36" width="216" height="58" rx="8" fill="#dbeafe" stroke="#2563eb"/>
    <circle cx="268" cy="65" r="14" fill="#3b82f6"/>
    <text x="356" y="58" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Tanah Berasid (pH rendah)</text>
    <text x="356" y="75" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e40af">Bunga Hydrangea Warna BIRU</text>
    <rect x="238" y="100" width="216" height="58" rx="8" fill="#fce7f3" stroke="#db2777"/>
    <circle cx="268" cy="129" r="14" fill="#ec4899"/>
    <text x="356" y="122" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9d174d">Tanah Beralkali / Neutral</text>
    <text x="356" y="139" text-anchor="middle" font-size="8.6" font-weight="700" fill="#be185d">Bunga Hydrangea MERAH JAMBU</text>
  </svg>`;
}

export const DIAGRAMS_S4_B05 = {
  "s4-b05-dna-kromosom": s5DnaKromosom,
  "s4-b05-mitosis-meiosis": s5MitosisMeiosis,
  "s4-b05-mutasi-kariotip": s5MutasiKariotip,
  "s4-b05-dna-rekombinan": s5DnaRekombinan,
  "s4-b05-variasi-graf": s5VariasiGraf,
  "s4-b05-hydrangea-faktor": s5HydrangeaFaktor
};
