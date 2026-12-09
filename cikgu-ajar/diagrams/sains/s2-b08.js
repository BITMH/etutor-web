const FRAME = `<rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>`;

function svgWrap(label, title, body) {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="${label}">
    ${FRAME}
    <text x="235" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">${title}</text>
    ${body}
  </svg>`;
}

function s2B08NeracaSpring() {
  return svgWrap(
    "Neraca spring mengukur berat beban dalam unit newton",
    "Neraca Spring: Mengukur Daya dalam Unit Newton (N)",
    `<rect x="40" y="36" width="110" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <circle cx="95" cy="48" r="6" fill="none" stroke="#475569" stroke-width="2"/>
    <rect x="83" y="54" width="24" height="58" rx="3" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
    <path d="M95 58v8l-4 3 8 4-8 4 8 4-4 3v8" fill="none" stroke="#2563eb" stroke-width="1.8"/>
    <line x1="87" y1="88" x2="103" y2="88" stroke="#dc2626" stroke-width="2"/>
    <path d="M95 112v10c0 4 5 4 5 0" fill="none" stroke="#475569" stroke-width="2"/>
    <rect x="77" y="126" width="36" height="22" rx="4" fill="#f59e0b" stroke="#b45309"/>
    <text x="95" y="141" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">20 N</text>
    <rect x="168" y="36" width="282" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="309" y="55" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Berat (W) vs Jisim (m)</text>
    <text x="309" y="72" text-anchor="middle" font-size="9" fill="#0f172a">Jisim (kg): kuantiti jirim tetap di mana sahaja</text>
    <text x="309" y="86" text-anchor="middle" font-size="9" fill="#0f172a">Berat (N): daya tarikan graviti (W = m x g, 1 kg = 10 N)</text>
    <rect x="168" y="102" width="282" height="56" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="309" y="122" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Daya Ialah Kuantiti Vektor</text>
    <text x="309" y="140" text-anchor="middle" font-size="9" fill="#334155">Mempunyai magnitud (nilai dalam N), arah dan titik aplikasi</text>`
  );
}

function s2B08TindakanTindakBalas() {
  return svgWrap(
    "Pasangan daya tindakan dan tindak balas sama magnitud tetapi bertentangan arah",
    "Pasangan Daya Tindakan &amp; Tindak Balas (Sama, Bertentangan)",
    `<rect x="18" y="38" width="208" height="120" rx="9" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="122" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Buku Pegun di Atas Meja</text>
    <line x1="44" y1="116" x2="200" y2="116" stroke="#78350f" stroke-width="4"/>
    <rect x="86" y="92" width="72" height="22" rx="3" fill="#3b82f6" stroke="#1d4ed8"/>
    <text x="122" y="107" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Buku</text>
    <path d="M122 90V64m-5 6l5-6 5 6" stroke="#059669" stroke-width="2.2" fill="none"/>
    <text x="164" y="76" font-size="8" font-weight="700" fill="#059669">Daya Normal</text>
    <path d="M122 118v26m-5-6l5 6 5-6" stroke="#dc2626" stroke-width="2.2" fill="none"/>
    <text x="164" y="142" font-size="8" font-weight="700" fill="#dc2626">Berat</text>
    <rect x="242" y="38" width="210" height="120" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="347" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Objek Terapung di Air</text>
    <rect x="264" y="92" width="166" height="52" rx="4" fill="#bae6fd"/>
    <rect x="315" y="78" width="64" height="28" rx="4" fill="#f59e0b" stroke="#b45309"/>
    <path d="M347 76V58m-4 5l4-5 4 5" stroke="#059669" stroke-width="2.2" fill="none"/>
    <text x="394" y="69" font-size="8" font-weight="700" fill="#065f46">Apungan</text>
    <path d="M347 108v24m-4-5l4 5 4-5" stroke="#dc2626" stroke-width="2.2" fill="none"/>
    <text x="394" y="128" font-size="8" font-weight="700" fill="#dc2626">Berat</text>
    <text x="347" y="153" text-anchor="middle" font-size="8" font-weight="700" fill="#0f172a">Daya apungan = Berat objek</text>`
  );
}

function s2B08JenisDaya() {
  const cards = [
    ["Daya Graviti", "Menarik objek ke pusat Bumi", 22, 36, "#eff6ff", "#3b82f6", "#1e3a8a"],
    ["Daya Geseran", "Menentang gerakan antara dua permukaan", 244, 36, "#fff1f2", "#f43f5e", "#9f1239"],
    ["Daya Elastik", "Bahan kembali ke bentuk asal selepas diregang", 22, 82, "#ecfdf5", "#10b981", "#065f46"],
    ["Daya Normal", "Daya tindak balas berserenjang permukaan", 244, 82, "#fffbeb", "#f59e0b", "#92400e"],
    ["Daya Apungan", "Tujahan ke atas dalam bendalir (air/udara)", 133, 124, "#f5f3ff", "#8b5cf6", "#5b21b6"]
  ];
  return svgWrap(
    "Lima jenis daya utama dalam Sains Tingkatan 2",
    "Lima Jenis Daya Utama di Sekeliling Kita",
    cards.map(([t, d, x, y, bg, st, tc]) =>
      `<rect x="${x}" y="${y}" width="204" height="38" rx="7" fill="${bg}" stroke="${st}"/>
       <text x="${x + 102}" y="${y + 15}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${tc}">${t}</text>
       <text x="${x + 102}" y="${y + 29}" text-anchor="middle" font-size="8" fill="#334155">${d}</text>`
    ).join("")
  );
}

function s2B08DayaApungan() {
  return svgWrap(
    "Hubungan daya apungan ketumpatan objek dan garis Plimsoll kapal",
    "Daya Apungan, Ketumpatan &amp; Garis Plimsoll",
    `<rect x="18" y="38" width="218" height="120" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="127" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Ketumpatan &amp; Apungan</text>
    <rect x="46" y="66" width="50" height="26" rx="4" fill="#fde047" stroke="#ca8a04"/>
    <text x="71" y="83" text-anchor="middle" font-size="8.5" font-weight="800" fill="#713f12">Timbul</text>
    <text x="71" y="106" text-anchor="middle" font-size="8" fill="#0f172a">Kurang tumpat</text>
    <rect x="150" y="114" width="50" height="26" rx="4" fill="#64748b" stroke="#334155"/>
    <text x="175" y="131" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Tenggelam</text>
    <text x="175" y="151" text-anchor="middle" font-size="8" fill="#0f172a">Lebih tumpat</text>
    <rect x="250" y="38" width="202" height="120" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="351" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Formula &amp; Garis Plimsoll</text>
    <text x="351" y="75" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">Daya Apungan =</text>
    <text x="351" y="90" text-anchor="middle" font-size="8.8" font-weight="700" fill="#2563eb">Berat Sebenar - Berat Ketara</text>
    <line x1="274" y1="106" x2="428" y2="106" stroke="#cbd5e1"/>
    <text x="351" y="123" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">Garis Plimsoll pada kapal:</text>
    <text x="351" y="138" text-anchor="middle" font-size="8" fill="#334155">Had muatan selamat mengikut suhu</text>
    <text x="351" y="150" text-anchor="middle" font-size="8" fill="#334155">&amp; kepekatan garam air laut</text>`
  );
}

function s2B08TigaKelasTuas() {
  const rows = [
    ["Kelas 1 (L - F - E)", "Fulkrum di tengah", "Gunting, playar, jongkang-jongket", 36, 95, 45, 145, "#dbeafe", "#2563eb"],
    ["Kelas 2 (F - L - E)", "Beban di tengah", "Kereta sorong, pemecah buah keras", 76, 45, 95, 145, "#dcfce7", "#16a34a"],
    ["Kelas 3 (F - E - L)", "Daya di tengah", "Penyepit ais, joran, penyapu", 116, 45, 145, 95, "#fef3c7", "#d97706"]
  ];
  return svgWrap(
    "Rajah perbandingan tuas kelas pertama kedua dan ketiga",
    "Tiga Kelas Tuas: Kedudukan Fulkrum (F), Beban (L), Daya (E)",
    rows.map(([lbl, mid, ex, y, fx, lx, exx, bg, st]) =>
      `<rect x="18" y="${y}" width="434" height="36" rx="7" fill="${bg}" stroke="${st}"/>
       <text x="28" y="${y + 15}" font-size="9" font-weight="800" fill="#0f172a">${lbl}</text>
       <text x="28" y="${y + 28}" font-size="8" fill="#334155">${mid} · ${ex}</text>
       <line x1="255" y1="${y + 18}" x2="435" y2="${y + 18}" stroke="#334155" stroke-width="2.5"/>
       <polygon points="${fx + 225},${y + 18} ${fx + 219},${y + 28} ${fx + 231},${y + 28}" fill="#0f172a"/>
       <rect x="${lx + 216}" y="${y + 7}" width="18" height="11" fill="#dc2626"/>
       <circle cx="${exx + 225}" cy="${y + 12}" r="5" fill="#1d4ed8"/>`
    ).join("")
  );
}

function s2B08MomenDaya() {
  return svgWrap(
    "Rajah keseimbangan tuas dan pengiraan momen daya",
    "Momen Daya = Daya (N) x Jarak Tegak (m)",
    `<line x1="56" y1="90" x2="414" y2="90" stroke="#334155" stroke-width="4"/>
    <polygon points="235,92 222,118 248,118" fill="#475569"/>
    <text x="235" y="131" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">Fulkrum (Pangsi)</text>
    <rect x="85" y="64" width="38" height="24" rx="3" fill="#dc2626"/>
    <text x="104" y="80" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">20 N</text>
    <text x="170" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">2 m</text>
    <rect x="330" y="64" width="38" height="24" rx="3" fill="#2563eb"/>
    <text x="349" y="80" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">40 N</text>
    <text x="292" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">1 m</text>
    <rect x="28" y="138" width="414" height="24" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="154" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Kiri: 20 N x 2 m = 40 N m  |  Kanan: 40 N x 1 m = 40 N m  (Tuas Seimbang)</text>`
  );
}

function s2B08TekananLuas() {
  return svgWrap(
    "Hubungan tekanan dengan daya dan luas permukaan P sama dengan F bahagi A",
    "Tekanan (P = F / A): Luas Kecil Menghasilkan Tekanan Tinggi",
    `<rect x="18" y="38" width="208" height="120" rx="8" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="122" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9f1239">Luas Sentuhan Kecil</text>
    <polygon points="104,70 140,70 122,118" fill="#64748b"/>
    <line x1="62" y1="118" x2="182" y2="118" stroke="#78350f" stroke-width="3"/>
    <text x="122" y="135" text-anchor="middle" font-size="8.8" font-weight="700" fill="#be123c">Tekanan Tinggi (P besar)</text>
    <text x="122" y="149" text-anchor="middle" font-size="8" fill="#334155">Contoh: Mata pisau, paku runcing</text>
    <rect x="244" y="38" width="208" height="120" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="348" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Luas Sentuhan Besar</text>
    <rect x="292" y="88" width="112" height="24" rx="4" fill="#64748b"/>
    <line x1="274" y1="114" x2="422" y2="114" stroke="#78350f" stroke-width="3"/>
    <text x="348" y="135" text-anchor="middle" font-size="8.8" font-weight="700" fill="#047857">Tekanan Rendah (P kecil)</text>
    <text x="348" y="149" text-anchor="middle" font-size="8" fill="#334155">Contoh: Tayar traktor, kasut salji</text>`
  );
}

function s2B08TekananGas() {
  return svgWrap(
    "Teori kinetik gas menunjukkan perlanggaran molekul menghasilkan tekanan gas",
    "Tekanan Gas: Perlanggaran Molekul pada Dinding Bekas",
    `<rect x="24" y="38" width="130" height="118" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <text x="89" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Bekas Biasa</text>
    <circle cx="58" cy="84" r="5" fill="#2563eb"/><circle cx="116" cy="78" r="5" fill="#2563eb"/>
    <circle cx="72" cy="126" r="5" fill="#2563eb"/><circle cx="122" cy="120" r="5" fill="#2563eb"/>
    <rect x="172" y="58" width="100" height="98" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="222" y="74" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Isi Padu Kecil</text>
    <circle cx="195" cy="96" r="5" fill="#dc2626"/><circle cx="245" cy="94" r="5" fill="#dc2626"/>
    <circle cx="204" cy="134" r="5" fill="#dc2626"/><circle cx="240" cy="132" r="5" fill="#dc2626"/>
    <text x="222" y="116" text-anchor="middle" font-size="8" font-weight="700" fill="#b45309">Kerap langgar!</text>
    <rect x="288" y="38" width="164" height="118" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="370" y="58" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Faktor Meningkatkan</text>
    <text x="370" y="72" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Tekanan Gas:</text>
    <text x="370" y="96" text-anchor="middle" font-size="8.5" fill="#334155">1. Kurangkan isi padu bekas</text>
    <text x="370" y="114" text-anchor="middle" font-size="8.5" fill="#334155">2. Tingkatkan suhu gas</text>
    <text x="370" y="132" text-anchor="middle" font-size="8.5" fill="#334155">3. Tambah bilangan molekul</text>`
  );
}

function s2B08TekananAtmosfera() {
  return svgWrap(
    "Kesan altitud terhadap tekanan atmosfera dan aplikasi harian",
    "Tekanan Atmosfera, Altitud &amp; Kedalaman Cecair",
    `<polygon points="32,146 96,46 160,146" fill="#cbd5e1" stroke="#64748b" stroke-width="1.8"/>
    <text x="96" y="42" text-anchor="middle" font-size="8.5" font-weight="800" fill="#2563eb">Puncak: Udara nipis, P rendah</text>
    <text x="96" y="159" text-anchor="middle" font-size="8.5" font-weight="800" fill="#065f46">Aras Laut: P tinggi (~101 kPa)</text>
    <rect x="184" y="38" width="268" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="318" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Aplikasi Tekanan Atmosfera</text>
    <text x="318" y="72" text-anchor="middle" font-size="8.5" fill="#0f172a">Penyedut minuman · Picagari · Pam sedut · Sifon</text>
    <text x="318" y="86" text-anchor="middle" font-size="8" fill="#334155">Tekanan luar lebih tinggi menolak cecair masuk ke kawasan P rendah</text>
    <rect x="184" y="102" width="268" height="56" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="318" y="120" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Tekanan dalam Cecair</text>
    <text x="318" y="137" text-anchor="middle" font-size="8.5" fill="#0f172a">Bertambah dengan kedalaman: Dinding empangan lebih tebal di dasar</text>
    <text x="318" y="150" text-anchor="middle" font-size="8" fill="#334155">Tangki air dibina di tempat tinggi untuk tekanan aliran kuat</text>`
  );
}

export const DIAGRAMS_S2_B08 = {
  "s2-b08-neraca-spring": s2B08NeracaSpring,
  "s2-b08-tindakan-tindakbalas": s2B08TindakanTindakBalas,
  "s2-b08-jenis-daya": s2B08JenisDaya,
  "s2-b08-daya-apungan": s2B08DayaApungan,
  "s2-b08-tiga-kelas-tuas": s2B08TigaKelasTuas,
  "s2-b08-momen-daya": s2B08MomenDaya,
  "s2-b08-tekanan-luas": s2B08TekananLuas,
  "s2-b08-tekanan-gas": s2B08TekananGas,
  "s2-b08-tekanan-atmosfera": s2B08TekananAtmosfera
};
