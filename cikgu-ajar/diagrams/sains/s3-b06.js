function s3b06PenjanaKuasa() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Prinsip penjanaan arus elektrik aruhan apabila gegelung memotong medan magnet serta sumber tenaga">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Penjana Elektrik &amp; Sumber Tenaga</text>
    <rect x="18" y="34" width="212" height="125" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
    <text x="124" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Prinsip Penjana (Dinamo)</text>
    <rect x="30" y="72" width="32" height="44" rx="4" fill="#ef4444"/><text x="46" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">U</text>
    <rect x="186" y="72" width="32" height="44" rx="4" fill="#2563eb"/><text x="202" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">S</text>
    <line x1="66" y1="84" x2="182" y2="84" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <line x1="66" y1="104" x2="182" y2="104" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <rect x="96" y="76" width="56" height="36" rx="4" fill="none" stroke="#d97706" stroke-width="2.5"/>
    <text x="124" y="133" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Gegelung berputar memotong</text>
    <text x="124" y="147" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">garis medan magnet -&gt; Arus aruhan</text>
    <rect x="240" y="34" width="212" height="58" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
    <text x="346" y="51" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Sumber Boleh Baharu</text>
    <text x="346" y="69" text-anchor="middle" font-size="9" fill="#1e293b">Hidro, suria, angin, biojisim, ombak</text>
    <text x="346" y="83" text-anchor="middle" font-size="9" fill="#059669">Diganti semula secara berterusan</text>
    <rect x="240" y="101" width="212" height="58" rx="9" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/>
    <text x="346" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">Sumber Tidak Boleh Baharu</text>
    <text x="346" y="136" text-anchor="middle" font-size="9" fill="#1e293b">Arang batu, petroleum, gas asli, nuklear</text>
    <text x="346" y="150" text-anchor="middle" font-size="9" fill="#dc2626">Terhad &amp; bahan fosil bebas gas rumah hijau</text>
  </svg>`;
}

function s3b06OskAtAu() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Paparan Osiloskop Sinar Katod bagi Arus Terus dan Arus Ulang-alik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">Paparan OSK: Arus Terus (AT) vs Arus Ulang-alik (AU)</text>
    <rect x="18" y="34" width="212" height="125" rx="9" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/>
    <text x="124" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">Arus Terus (AT / DC)</text>
    <rect x="44" y="58" width="160" height="62" rx="6" fill="#0f172a"/>
    <line x1="44" y1="89" x2="204" y2="89" stroke="#334155" stroke-dasharray="3 3"/>
    <line x1="48" y1="73" x2="200" y2="73" stroke="#22c55e" stroke-width="2.8"/>
    <text x="124" y="135" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Mengalir satu arah sahaja</text>
    <text x="124" y="149" text-anchor="middle" font-size="9" fill="#334155">Sumber: Sel kering, bateri, sel suria</text>
    <rect x="240" y="34" width="212" height="125" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="346" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Arus Ulang-alik (AU / AC)</text>
    <rect x="266" y="58" width="160" height="62" rx="6" fill="#0f172a"/>
    <line x1="266" y1="89" x2="426" y2="89" stroke="#334155" stroke-dasharray="3 3"/>
    <path d="M270 89 Q290 61 310 89 T350 89 T390 89 T422 89" fill="none" stroke="#38bdf8" stroke-width="2.6"/>
    <text x="346" y="135" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Arah berubah secara berkala</text>
    <text x="346" y="149" text-anchor="middle" font-size="9" fill="#334155">Sumber: Penjana kuasa (Malaysia 50 Hz)</text>
  </svg>`;
}

function s3b06TransformerJenis() {
  const cols = [
    ["Transformer Injak Naik", "#fffbeb", "#d97706", "#92400e", 3, 7, "Np < Ns  |  Vp < Vs", "Menaikkan voltan output"],
    ["Transformer Injak Turun", "#ecfdf5", "#059669", "#065f46", 7, 3, "Np > Ns  |  Vp > Vs", "Menurunkan voltan output"]
  ];
  const cards = cols.map((c, i) => {
    const x = 18 + i * 222;
    return `<rect x="${x}" y="34" width="212" height="125" rx="9" fill="${c[1]}" stroke="${c[2]}" stroke-width="1.5"/>
      <text x="${x + 106}" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="${c[3]}">${c[0]}</text>
      <rect x="${x + 56}" y="62" width="100" height="48" rx="4" fill="none" stroke="#475569" stroke-width="8"/>
      <rect x="${x + 48}" y="70" width="16" height="${c[4] * 4 + 6}" rx="3" fill="#2563eb"/>
      <rect x="${x + 148}" y="70" width="16" height="${c[5] * 4 + 6}" rx="3" fill="#dc2626"/>
      <text x="${x + 30}" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">Np</text>
      <text x="${x + 182}" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#9f1239">Ns</text>
      <text x="${x + 106}" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">${c[6]}</text>
      <text x="${x + 106}" y="147" text-anchor="middle" font-size="9" fill="#334155">${c[7]} (AU sahaja)</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan binaan transformer injak naik dan transformer injak turun">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Transformer: Teras Besi Lembut Berlamina (AU Sahaja)</text>
    ${cards}
  </svg>`;
}

function s3b06FormulaTransformer() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Formula nisbah transformer dan contoh pengiraan voltan sekunder">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Formula Transformer Unggul: Vp / Vs = Np / Ns</text>
    <rect x="18" y="36" width="196" height="122" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="116" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Maksud Pemboleh Ubah</text>
    <text x="30" y="77" font-size="9.5" fill="#0f172a">Vp = Voltan primer (input)</text>
    <text x="30" y="96" font-size="9.5" fill="#0f172a">Vs = Voltan sekunder (output)</text>
    <text x="30" y="115" font-size="9.5" fill="#0f172a">Np = Bilangan lilitan primer</text>
    <text x="30" y="134" font-size="9.5" fill="#0f172a">Ns = Bilangan lilitan sekunder</text>
    <rect x="226" y="36" width="226" height="122" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
    <text x="339" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Contoh Pengecas Telefon</text>
    <text x="238" y="76" font-size="9.5" fill="#0f172a">Diberi: Vp = 240 V, Np = 1200, Ns = 60</text>
    <text x="238" y="96" font-size="9.5" font-weight="700" fill="#059669">240 / Vs = 1200 / 60 = 20</text>
    <text x="238" y="116" font-size="10" font-weight="800" fill="#0f172a">Vs = 240 / 20 = 12 V</text>
    <text x="238" y="138" font-size="9" fill="#334155">Np &gt; Ns -&gt; Transformer Injak Turun</text>
  </svg>`;
}

function s3b06GridNasional() {
  const nodes = [
    ["Jana Kuasa", "11 / 25 kV", "#eff6ff", "#2563eb"],
    ["Injak Naik", "132-500 kV", "#fff1f2", "#e11d48"],
    ["Grid Nasional", "Arus Rendah", "#fffbeb", "#d97706"],
    ["Pencawang", "33 / 11 kV", "#ecfdf5", "#059669"],
    ["Pengguna", "415 / 240 V", "#f5f3ff", "#7c3aed"]
  ];
  const boxes = nodes.map((n, i) => {
    const x = 16 + i * 89;
    const arrow = i < 4 ? `<line x1="${x + 81}" y1="74" x2="${x + 88}" y2="74" stroke="#475569" stroke-width="2"/>` : "";
    return `<rect x="${x}" y="44" width="80" height="60" rx="8" fill="${n[2]}" stroke="${n[3]}" stroke-width="1.5"/>
      <text x="${x + 40}" y="66" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">${n[0]}</text>
      <text x="${x + 40}" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="${n[3]}">${n[1]}</text>${arrow}`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Peringkat penghantaran dan pengagihan tenaga elektrik melalui Rangkaian Grid Nasional">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Penghantaran &amp; Pengagihan Rangkaian Grid Nasional</text>
    ${boxes}
    <rect x="16" y="116" width="438" height="42" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="133" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9f1239">Mengapa voltan dinaikkan kepada 132 kV hingga 500 kV?</text>
    <text x="235" y="149" text-anchor="middle" font-size="9" fill="#334155">Voltan tinggi mengecilkan arus dalam kabel lalu mengurangkan kehilangan tenaga haba</text>
  </svg>`;
}

function s3b06FasaPendawaian() {
  const cols = [
    ["Pendawaian Satu Fasa (240 V)", "#eff6ff", "#2563eb", "#1e3a8a", ["1 wayar hidup + 1 wayar neutral", "Sesuai bagi rumah kediaman", "Penggunaan kuasa ringan / sederhana"]],
    ["Pendawaian Tiga Fasa (415 V)", "#ecfdf5", "#059669", "#065f46", ["3 wayar hidup + 1 wayar neutral", "Sesuai bagi kilang &amp; bangunan besar", "Menampung mesin berkuasa tinggi"]]
  ];
  const cards = cols.map((c, i) => {
    const x = 18 + i * 222;
    const lines = c[4].map((t, j) => `<text x="${x + 106}" y="${82 + j * 22}" text-anchor="middle" font-size="9.5" fill="#1e293b">${t}</text>`).join("");
    return `<rect x="${x}" y="38" width="212" height="118" rx="9" fill="${c[1]}" stroke="${c[2]}" stroke-width="1.5"/>
      <text x="${x + 106}" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="${c[3]}">${c[0]}</text>${lines}`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan pendawaian satu fasa dan tiga fasa">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Sistem Pendawaian: Satu Fasa vs Tiga Fasa</text>
    ${cards}
  </svg>`;
}

function s3b06PalamTigaPin() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kod warna wayar palam tiga pin, kedudukan fius serta peranan MCB dan ELCB">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">Palam 3-Pin &amp; Komponen Keselamatan Rumah</text>
    <rect x="18" y="34" width="222" height="125" rx="9" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
    <rect x="115" y="46" width="28" height="22" rx="3" fill="#ca8a04"/><text x="129" y="61" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">E</text>
    <rect x="52" y="90" width="28" height="22" rx="3" fill="#2563eb"/><text x="66" y="105" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">N</text>
    <rect x="178" y="90" width="28" height="22" rx="3" fill="#92400e"/><text x="192" y="105" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">L</text>
    <rect x="126" y="93" width="44" height="16" rx="3" fill="#fee2e2" stroke="#dc2626"/><text x="148" y="104" text-anchor="middle" font-size="8.5" font-weight="800" fill="#991b1b">FIUS</text>
    <text x="129" y="80" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803d">Bumi (Kuning-Hijau)</text>
    <text x="66" y="128" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e40af">Neutral (Biru, 0 V)</text>
    <text x="184" y="128" text-anchor="middle" font-size="8.5" font-weight="700" fill="#78350f">Hidup (Perang, 240 V)</text>
    <text x="129" y="148" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">Fius sentiasa dipasang pada wayar Hidup</text>
    <rect x="250" y="34" width="202" height="125" rx="9" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
    <text x="351" y="53" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Peranti Keselamatan Utama</text>
    <text x="260" y="74" font-size="9" font-weight="700" fill="#0f172a">MCB: Putus litar bila arus berlebihan</text>
    <text x="260" y="94" font-size="9" font-weight="700" fill="#0f172a">ELCB: Kesan kebocoran arus ke bumi</text>
    <text x="260" y="114" font-size="9" font-weight="700" fill="#0f172a">Wayar Bumi: Alir arus bocor ke tanah</text>
    <text x="260" y="138" font-size="9" fill="#991b1b">Fius melebur jika arus melebihi had</text>
  </svg>`;
}

function s3b06KosFius() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Formula pengiraan tenaga elektrik dalam kilowatt-jam, kos bil dan kadaran fius">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Pengiraan Tenaga Elektrik, Kos &amp; Kadaran Fius</text>
    <rect x="18" y="36" width="212" height="122" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
    <text x="124" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Tenaga &amp; Kos Bil</text>
    <text x="124" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">E (kWj) = P (kW) x t (jam)</text>
    <text x="124" y="94" text-anchor="middle" font-size="9.5" fill="#334155">Kos = Tenaga (kWj) x Kadar tarif</text>
    <text x="124" y="114" text-anchor="middle" font-size="9" fill="#065f46">Cth: 2000 W (2 kW) guna 3 jam</text>
    <text x="124" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">E = 2 x 3 = 6 kWj</text>
    <text x="124" y="147" text-anchor="middle" font-size="9" fill="#334155">Jika tarif RM 0.25 -&gt; Kos = RM 1.50</text>
    <rect x="240" y="36" width="212" height="122" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="346" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Memilih Kadaran Fius</text>
    <text x="346" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Arus, I = Kuasa (P) / Voltan (V)</text>
    <text x="346" y="94" text-anchor="middle" font-size="9" fill="#334155">Fius piawai: 1A, 2A, 3A, 5A, 10A, 13A</text>
    <text x="346" y="114" text-anchor="middle" font-size="9" fill="#1e3a8a">Cth: Cerek 2000 W, 240 V</text>
    <text x="346" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">I = 2000 / 240 = 8.33 A</text>
    <text x="346" y="147" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">Pilih fius 10 A (sedikit lebih tinggi)</text>
  </svg>`;
}

export const DIAGRAMS_S3_B06 = {
  "s3-b06-penjana-kuasa": s3b06PenjanaKuasa,
  "s3-b06-osk-at-au": s3b06OskAtAu,
  "s3-b06-transformer-jenis": s3b06TransformerJenis,
  "s3-b06-formula-transformer": s3b06FormulaTransformer,
  "s3-b06-grid-nasional": s3b06GridNasional,
  "s3-b06-fasa-pendawaian": s3b06FasaPendawaian,
  "s3-b06-palam-tiga-pin": s3b06PalamTigaPin,
  "s3-b06-kos-fius": s3b06KosFius
};
