function f5B06KuasaPenembusan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kuasa penembusan dan pesongan medan elektrik bagi sinar alfa, beta dan gama">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">6.1 Tiga Sinaran Radioaktif: Penembusan &amp; Pesongan Medan</text>
    <rect x="16" y="34" width="234" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="133" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Kuasa Penembusan (Rajah 6.1)</text>
    <rect x="96" y="58" width="6" height="94" fill="#fef08a" stroke="#ca8a04"/>
    <text x="99" y="160" text-anchor="middle" font-size="7" font-weight="700" fill="#854d0e">Kertas</text>
    <rect x="148" y="58" width="12" height="94" fill="#cbd5e1" stroke="#64748b"/>
    <text x="154" y="160" text-anchor="middle" font-size="7" font-weight="700" fill="#334155">Al 3-5mm</text>
    <rect x="202" y="58" width="24" height="94" fill="#475569" stroke="#0f172a"/>
    <text x="214" y="160" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">Plumbum</text>
    <line x1="28" y1="74" x2="95" y2="74" stroke="#dc2626" stroke-width="3"/>
    <text x="58" y="69" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">Alfa (+2)</text>
    <line x1="28" y1="104" x2="147" y2="104" stroke="#2563eb" stroke-width="2.2"/>
    <text x="58" y="99" text-anchor="middle" font-size="8" font-weight="800" fill="#2563eb">Beta (-1)</text>
    <line x1="28" y1="134" x2="210" y2="134" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 2"/>
    <text x="58" y="129" text-anchor="middle" font-size="8" font-weight="800" fill="#16a34a">Gama (0)</text>
    <rect x="260" y="34" width="194" height="128" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="357" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Medan Elektrik &amp; Pengionan</text>
    <rect x="274" y="58" width="166" height="14" rx="3" fill="#dc2626"/>
    <text x="357" y="68" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">Plat Positif (+)</text>
    <rect x="274" y="126" width="166" height="14" rx="3" fill="#1e293b"/>
    <text x="357" y="136" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">Plat Negatif (-)</text>
    <path d="M 278 98 Q 330 96 364 74" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <text x="386" y="83" font-size="7.8" font-weight="800" fill="#2563eb">Beta (kuat ke +)</text>
    <line x1="278" y1="98" x2="434" y2="98" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 2"/>
    <text x="386" y="108" font-size="7.8" font-weight="800" fill="#16a34a">Gama (lurus)</text>
    <path d="M 278 98 Q 350 104 404 123" fill="none" stroke="#dc2626" stroke-width="2.6"/>
    <text x="330" y="120" font-size="7.6" font-weight="800" fill="#dc2626">Alfa (sikit ke -)</text>
    <text x="357" y="154" text-anchor="middle" font-size="7.6" font-weight="700" fill="#334155">Pengionan: Alfa &gt; Beta &gt; Gama</text>
  </svg>`;
}

function f5B06PersamaanReputan() {
  const rows = [
    ["Reputan Alfa", "4_2 He (+2)", "A - 4, Z - 2", "210_84 Po -&gt; 206_82 Pb + 4_2 He", "#fee2e2", "#991b1b"],
    ["Reputan Beta", "0_-1 e (-1)", "A kekal, Z + 1", "1_0 n -&gt; 1_1 p + 0_-1 e", "#dbeafe", "#1e3a8a"],
    ["Reputan Gama", "Foton EM (0)", "A &amp; Z kekal", "234_92 U -&gt; 230_90 Th + 4_2 He + gama", "#dcfce7", "#166534"]
  ].map(([t, z, p, ex, bg, fg], i) => {
    const y = 38 + i * 42;
    return `<rect x="16" y="${y}" width="438" height="35" rx="7" fill="${bg}" stroke="#cbd5e1"/>
      <text x="26" y="${y + 15}" font-size="9.5" font-weight="800" fill="${fg}">${t}</text>
      <text x="26" y="${y + 28}" font-size="7.8" fill="#334155">Zarah: ${z}</text>
      <text x="160" y="${y + 22}" font-size="9" font-weight="800" fill="#0f172a">${p}</text>
      <text x="444" y="${y + 22}" text-anchor="end" font-size="8.3" font-weight="700" fill="${fg}">${ex}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual persamaan reputan radioaktif alfa, beta dan gama serta perubahan nombor nukleon dan proton">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Persamaan Reputan Radioaktif (Rawak &amp; Spontan)</text>
    ${rows}
  </svg>`;
}

function f5B06LengkungSeparuhHayat() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lengkung penyusutan eksponen separuh hayat dan pilihan radioisotop mengikut kegunaan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Separuh Hayat (T1/2) &amp; Aplikasi Radioisotop</text>
    <line x1="48" y1="142" x2="226" y2="142" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="48" y1="142" x2="48" y2="38" stroke="#0f172a" stroke-width="1.8"/>
    <path d="M 48 44 Q 82 108 102 93 Q 134 128 156 118 Q 186 135 218 136" fill="none" stroke="#dc2626" stroke-width="2.5"/>
    <circle cx="48" cy="44" r="3" fill="#1e3a8a"/>
    <circle cx="102" cy="93" r="3" fill="#1e3a8a"/>
    <circle cx="156" cy="118" r="3" fill="#1e3a8a"/>
    <circle cx="210" cy="130" r="3" fill="#1e3a8a"/>
    <text x="53" y="46" font-size="7.5" font-weight="700" fill="#0f172a">N0</text>
    <text x="104" y="88" font-size="7.5" font-weight="700" fill="#0f172a">N0/2</text>
    <text x="158" y="113" font-size="7.5" font-weight="700" fill="#0f172a">N0/4</text>
    <text x="136" y="156" text-anchor="middle" font-size="8" font-weight="700" fill="#0f172a">Masa (0, T1/2, 2T1/2, 3T1/2)</text>
    <text x="142" y="64" font-size="8.2" font-weight="800" fill="#dc2626">N = (1/2)^n N0</text>
    <text x="142" y="77" font-size="7.6" fill="#334155">n = t / T1/2</text>
    <rect x="242" y="34" width="212" height="128" rx="8" fill="#f0fdf4" stroke="#22c55e"/>
    <text x="348" y="51" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">Aplikasi Radioisotop Terpilih</text>
    <text x="252" y="69" font-size="8" fill="#0f172a">Tc-99m (6 jam, gama): Pengimejan organ</text>
    <text x="252" y="86" font-size="8" fill="#0f172a">Co-60: Radioterapi kanser &amp; awet makanan</text>
    <text x="252" y="103" font-size="8" fill="#0f172a">Na-24: Kesan kebocoran paip bawah tanah</text>
    <text x="252" y="120" font-size="8" fill="#0f172a">C-14 (5730 thn): Usia artifak/fosil organik</text>
    <text x="252" y="137" font-size="8" fill="#0f172a">U-238 / K-40: Usia batuan &amp; geologi Bumi</text>
    <text x="252" y="153" font-size="8" font-weight="700" fill="#166534">Pu-238: Bateri nuklear RTG kuar angkasa</text>
  </svg>`;
}

function f5B06PembelahanBerantai() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pembelahan nukleus berat Uranium-235 dibedil neutron menjadi Barium-141, Kripton-92 dan tiga neutron baharu">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">6.2 Pembelahan Nukleus U-235 &amp; Tindak Balas Berantai</text>
    <circle cx="34" cy="88" r="7" fill="#475569"/>
    <text x="34" y="109" text-anchor="middle" font-size="7.8" font-weight="700" fill="#334155">1_0 n</text>
    <line x1="42" y1="88" x2="70" y2="88" stroke="#475569" stroke-width="2"/>
    <circle cx="96" cy="88" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="96" y="91" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">U-235</text>
    <text x="132" y="92" font-size="12" font-weight="800" fill="#dc2626">-&gt;</text>
    <ellipse cx="176" cy="88" rx="26" ry="18" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
    <text x="176" y="86" text-anchor="middle" font-size="8" font-weight="800" fill="#991b1b">U-236*</text>
    <text x="176" y="98" text-anchor="middle" font-size="7" fill="#7f1d1d">(Tak stabil)</text>
    <text x="216" y="92" font-size="12" font-weight="800" fill="#16a34a">-&gt;</text>
    <circle cx="268" cy="60" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
    <text x="268" y="63" text-anchor="middle" font-size="8" font-weight="800" fill="#1e3a8a">Ba-141</text>
    <circle cx="268" cy="116" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="268" y="119" text-anchor="middle" font-size="8" font-weight="800" fill="#166534">Kr-92</text>
    <circle cx="322" cy="56" r="6" fill="#475569"/>
    <circle cx="322" cy="88" r="6" fill="#475569"/>
    <circle cx="322" cy="120" r="6" fill="#475569"/>
    <text x="348" y="91" font-size="8.5" font-weight="800" fill="#0f172a">3 neutron</text>
    <rect x="336" y="128" width="118" height="32" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="395" y="142" text-anchor="middle" font-size="8" font-weight="800" fill="#991b1b">+ Tenaga Besar</text>
    <text x="395" y="154" text-anchor="middle" font-size="7.2" fill="#334155">Bedil U-235 lain (Berantai)</text>
    <text x="235" y="160" text-anchor="middle" font-size="8" font-weight="700" fill="#1e3a8a">Malaysia: Reaktor TRIGA PUSPATI (ANM, Bangi) utk penyelidikan</text>
  </svg>`;
}

function f5B06PelakuranNukleus() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pelakuran nukleus ringan Deuterium dan Tritium membentuk Helium-4, satu neutron dan tenaga besar pada suhu ekstrem">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Pelakuran Nukleus (Matahari &amp; Reaktor Tokamak)</text>
    <circle cx="62" cy="66" r="17" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
    <text x="62" y="69" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">2_1 H</text>
    <text x="62" y="92" text-anchor="middle" font-size="7.5" fill="#334155">Deuterium</text>
    <text x="98" y="72" font-size="14" font-weight="800" fill="#0f172a">+</text>
    <circle cx="134" cy="66" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="134" y="69" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">3_1 H</text>
    <text x="134" y="92" text-anchor="middle" font-size="7.5" fill="#334155">Tritium</text>
    <text x="176" y="72" font-size="14" font-weight="800" fill="#dc2626">-&gt;</text>
    <circle cx="222" cy="66" r="20" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="222" y="69" text-anchor="middle" font-size="8.5" font-weight="800" fill="#166534">4_2 He</text>
    <text x="222" y="94" text-anchor="middle" font-size="7.5" fill="#334155">Helium</text>
    <text x="256" y="72" font-size="13" font-weight="800" fill="#0f172a">+</text>
    <circle cx="284" cy="66" r="10" fill="#475569"/>
    <text x="284" y="88" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">1_0 n</text>
    <rect x="314" y="46" width="138" height="44" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="383" y="64" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">+ Tenaga Sangat Besar</text>
    <text x="383" y="79" text-anchor="middle" font-size="7.5" fill="#334155">Bebas karbon, kurang sisa</text>
    <rect x="18" y="108" width="434" height="50" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="235" y="126" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">Syarat Ekstrem Atasi Daya Tolakan Nukleus Positif:</text>
    <text x="235" y="144" text-anchor="middle" font-size="8.2" fill="#334155">Suhu amat tinggi (~15.6 juta K di Matahari; ratusan juta K di Tokamak) &amp; tekanan 250 bilion atm</text>
  </svg>`;
}

function f5B06TerasReaktor() {
  const parts = [
    ["Moderator (Grafit / Air)", "Memperlahankan neutron pantas untuk belahan berkesan", "#eff6ff", "#1e3a8a", 36],
    ["Rod Pengawal (Boron / Kadmium)", "Menyerap neutron berlebihan untuk kawal kadar tindak balas", "#fef2f2", "#991b1b", 66],
    ["Agen Penyejuk &amp; Penukar Haba", "Pindah haba teras untuk didihkan air menjadi stim tekanan tinggi", "#fffbeb", "#92400e", 96],
    ["Turbin, Penjana &amp; Kondensor", "Stim putar turbin -&gt; elektrik; kondensor sejukkan stim semula", "#f0fdf4", "#166534", 126]
  ].map(([t, d, bg, fg, y]) =>
    `<rect x="18" y="${y}" width="434" height="24" rx="5" fill="${bg}" stroke="#cbd5e1"/>
     <text x="26" y="${y + 15}" font-size="8.5" font-weight="800" fill="${fg}">${t}</text>
     <text x="444" y="${y + 15}" text-anchor="end" font-size="8" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat komponen teras reaktor nuklear iaitu moderator, rod pengawal, penukar haba dan turbin penjana">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Komponen Reaktor Nuklear &amp; Penjanaan Elektrik (Rajah 6.12)</text>
    ${parts}
    <text x="235" y="163" text-anchor="middle" font-size="7.8" font-weight="700" fill="#475569">Perisai dinding konkrit tebal menghalang kebocoran sinaran radioaktif keluar</text>
  </svg>`;
}

function f5B06CacatJisimEmc2() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Takrif unit jisim atom berdasarkan karbon-12 dan rumus tenaga Einstein E bersamaan mc kuasa dua">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Unit Jisim Atom (u.j.a.) &amp; Kecacatan Jisim (E = mc^2)</text>
    <rect x="16" y="36" width="210" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="121" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Takrif 1 u.j.a. (Aktiviti 6.5)</text>
    <text x="26" y="72" font-size="8.2" fill="#0f172a">1 atom C-12 = 12 u.j.a. = 1.993 x 10^-26 kg</text>
    <text x="26" y="90" font-size="8.2" fill="#0f172a">1 u.j.a. = 1/12 jisim atom Karbon-12</text>
    <rect x="26" y="102" width="190" height="24" rx="5" fill="#fff" stroke="#93c5fd"/>
    <text x="121" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d4ed8">1 u.j.a. = 1.66 x 10^-27 kg</text>
    <text x="121" y="146" text-anchor="middle" font-size="7.8" fill="#334155">1 MeV = 1.60 x 10^-13 J</text>
    <rect x="238" y="36" width="216" height="122" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="346" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Persamaan Einstein</text>
    <text x="346" y="74" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">E = m c^2</text>
    <text x="248" y="95" font-size="8.1" fill="#334155">m = cacat jisim (Jisim sebelum - selepas)</text>
    <text x="248" y="112" font-size="8.1" fill="#334155">c = 3.00 x 10^8 m s^-1 (kuasa dua!)</text>
    <text x="248" y="130" font-size="8" font-weight="700" fill="#b91c1c">Wajib tukar u.j.a. -&gt; kg sebelum darab c^2</text>
    <text x="248" y="146" font-size="7.8" fill="#334155">Jisim hilang bertukar menjadi tenaga nuklear</text>
  </svg>`;
}

function f5B06PengiraanTenaga() {
  const steps = [
    ["1. Jumlah Sebelum", "Jisim reaktan (u.j.a.)", "#eff6ff", "#1e3a8a", 16],
    ["2. Jumlah Selepas", "Jisim hasil (u.j.a.)", "#fffbeb", "#92400e", 128],
    ["3. Cacat Jisim m", "(Sebelum - Selepas) x 1.66e-27 kg", "#fef2f2", "#991b1b", 240],
    ["4. Tenaga E = mc^2", "m x (3.00 x 10^8)^2 -> J / MeV", "#f0fdf4", "#166534", 352]
  ].map(([t, d, bg, fg, x]) =>
    `<rect x="${x}" y="42" width="102" height="72" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 51}" y="62" text-anchor="middle" font-size="8.5" font-weight="800" fill="${fg}">${t}</text>
     <line x1="${x + 8}" y1="70" x2="${x + 94}" y2="70" stroke="#cbd5e1"/>
     <text x="${x + 51}" y="88" text-anchor="middle" font-size="7.5" fill="#334155">${d.split(" ").slice(0, 2).join(" ")}</text>
     <text x="${x + 51}" y="102" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0f172a">${d.split(" ").slice(2).join(" ")}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Carta aliran empat langkah mengira tenaga nuklear daripada kecacatan jisim">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">4 Langkah Pengiraan Tenaga Tindak Balas Nuklear</text>
    ${steps}
    <rect x="16" y="124" width="438" height="34" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="139" text-anchor="middle" font-size="8.2" font-weight="800" fill="#dc2626">Perangkap Lazim: Lupa darab 1.66 x 10^-27 kg atau lupa kuasa dua pada c!</text>
    <text x="235" y="152" text-anchor="middle" font-size="7.8" fill="#334155">Untuk tukar Joule ke MeV: bahagi dengan 1.60 x 10^-13 J</text>
  </svg>`;
}

function f5B06AlternatifMalaysia() {
  const items = [
    ["(a) Kos", "Bina, operasi &amp; selenggara", 18, 42, "#eff6ff", "#1e3a8a"],
    ["(b) Lokasi Tapak", "Stabil, bebas gempa, dekat air", 166, 42, "#f0fdf4", "#166534"],
    ["(c) Alam Sekitar", "Jejak karbon amat rendah", 314, 42, "#ecfeff", "#0e7490"],
    ["(d) Keselamatan", "Kesihatan awam &amp; risiko radiasi", 18, 92, "#fef2f2", "#991b1b"],
    ["(e) Kepakaran", "Teknologi &amp; tenaga mahir tempatan", 166, 92, "#fffbeb", "#92400e"],
    ["(f) Sisa Radioaktif", "Pengurusan simpanan jangka panjang", 314, 92, "#f5f3ff", "#5b21b6"]
  ].map(([t, d, x, y, bg, fg]) =>
    `<rect x="${x}" y="${y}" width="138" height="40" rx="7" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 69}" y="${y + 16}" text-anchor="middle" font-size="8.5" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 69}" y="${y + 31}" text-anchor="middle" font-size="7.4" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Enam kriteria forum KSSM untuk menilai kewajaran loji kuasa nuklear sebagai tenaga alternatif di Malaysia">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">6 Kriteria Penilaian Loji Kuasa Nuklear di Malaysia (hlm. 227)</text>
    ${items}
    <text x="235" y="154" text-anchor="middle" font-size="8" font-weight="700" fill="#0f172a">Sumber semasa Malaysia: arang batu, gas asli &amp; hidroelektrik (Empangan Bakun, Sarawak)</text>
  </svg>`;
}

export const DIAGRAMS_F5_B06 = {
  "f5-b06-kuasa-penembusan": f5B06KuasaPenembusan,
  "f5-b06-persamaan-reputan": f5B06PersamaanReputan,
  "f5-b06-lengkung-separuh-hayat": f5B06LengkungSeparuhHayat,
  "f5-b06-pembelahan-berantai": f5B06PembelahanBerantai,
  "f5-b06-pelakuran-nukleus": f5B06PelakuranNukleus,
  "f5-b06-teras-reaktor": f5B06TerasReaktor,
  "f5-b06-cacat-jisim-emc2": f5B06CacatJisimEmc2,
  "f5-b06-pengiraan-tenaga": f5B06PengiraanTenaga,
  "f5-b06-alternatif-malaysia": f5B06AlternatifMalaysia
};
