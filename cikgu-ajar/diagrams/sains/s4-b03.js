function s4B03Termometer() {
  const cards = [
    ["Termometer Klinik", "35C - 42C", "Ada pencerutan; ketiak/mulut", "#eff6ff", "#1e3a8a", 16],
    ["Termometer Makmal", "-10C - 110C", "Tiada pencerutan; sukat cecair", "#fef3c7", "#92400e", 128],
    ["Termometer Rektal", "Bayi < 3 bulan", "Masuk 1.5-2.5 cm + jeli petroleum", "#fdf2f8", "#9d174d", 240],
    ["Termometer Inframerah", "Jarak ~5 cm", "Tanpa sentuh; jauhkan dari mata", "#ecfdf5", "#065f46", 352]
  ].map(([t, s, d, bg, fg, x]) =>
    `<rect x="${x}" y="38" width="102" height="86" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 51}" y="55" text-anchor="middle" font-size="8.6" font-weight="800" fill="${fg}">${t.split(" ")[0]}</text>
     <text x="${x + 51}" y="67" text-anchor="middle" font-size="8.6" font-weight="800" fill="${fg}">${t.split(" ")[1]}</text>
     <rect x="${x + 6}" y="74" width="90" height="16" rx="4" fill="#fff"/>
     <text x="${x + 51}" y="85" text-anchor="middle" font-size="8" font-weight="800" fill="#0f172a">${s}</text>
     <text x="${x + 51}" y="102" text-anchor="middle" font-size="7.3" fill="#334155">${d.split(";")[0]}</text>
     <text x="${x + 51}" y="114" text-anchor="middle" font-size="7.3" fill="#334155">${d.split(";")[1] || ""}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat jenis termometer dan suhu badan normal 36.9 darjah Celsius berbanding demam melebihi 37 darjah Celsius">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">4 Jenis Termometer &amp; Julat Kegunaan (Subtopik 3.1)</text>
    ${cards}
    <rect x="16" y="132" width="438" height="28" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="235" y="150" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">Suhu Normal: 36.9C | Demam: &gt; 37C (Jangkitan, panas melampau, senaman berat)</text>
  </svg>`;
}

function s4B03Pencerutan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbezaan bahagian pencerutan pada termometer klinik berbanding tiub lurus termometer makmal">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Fungsi Pencerutan: Termometer Klinik vs Makmal</text>
    <rect x="18" y="38" width="208" height="120" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Termometer Klinik (Ada Pencerutan)</text>
    <rect x="34" y="68" width="176" height="16" rx="8" fill="#fff" stroke="#64748b"/>
    <circle cx="44" cy="76" r="8" fill="#dc2626"/>
    <path d="M52 76 L72 76 L78 73 L84 76 L160 76" stroke="#dc2626" stroke-width="3" fill="none"/>
    <text x="78" y="98" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">Pencerutan</text>
    <text x="28" y="118" font-size="8.2" fill="#0f172a">Halang merkuri turun cepat selepas</text>
    <text x="28" y="132" font-size="8.2" fill="#0f172a">keluar dari mulut/ketiak (2-3 min).</text>
    <text x="28" y="147" font-size="8.2" font-weight="700" fill="#1d4ed8">Wajib kibas di bawah 35C dahulu!</text>
    <rect x="244" y="38" width="208" height="120" rx="9" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="348" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Termometer Makmal (Tiada Pencerutan)</text>
    <rect x="260" y="68" width="176" height="16" rx="8" fill="#fff" stroke="#64748b"/>
    <circle cx="270" cy="76" r="8" fill="#dc2626"/>
    <line x1="278" y1="76" x2="365" y2="76" stroke="#dc2626" stroke-width="3"/>
    <text x="348" y="98" text-anchor="middle" font-size="8" font-weight="800" fill="#b45309">Tiub lurus (tiada sekatan)</text>
    <text x="254" y="118" font-size="8.2" fill="#0f172a">Merkuri jatuh cepat ke suhu bilik</text>
    <text x="254" y="132" font-size="8.2" fill="#0f172a">jika dikeluarkan dari mulut/cecair.</text>
    <text x="254" y="147" font-size="8.2" font-weight="700" fill="#b45309">Mesti baca semasa bebuli terendam!</text>
  </svg>`;
}

function s4B03TitikNadi() {
  const rows = [
    ["Bayi (2 bulan)", "~130 bpm", "#fee2e2"],
    ["Kanak (10 tahun)", "~80 bpm", "#fef3c7"],
    ["Dewasa (20 tahun)", "~70 bpm", "#dcfce7"],
    ["Atlet terlatih", "45 - 60 bpm", "#dbeafe"]
  ].map(([k, v, bg], i) => {
    const y = 62 + i * 23;
    return `<rect x="242" y="${y}" width="200" height="19" rx="4" fill="${bg}"/>
      <text x="250" y="${y + 13}" font-size="8.4" font-weight="700" fill="#0f172a">${k}</text>
      <text x="434" y="${y + 13}" text-anchor="end" font-size="8.4" font-weight="800" fill="#1e3a8a">${v}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Titik nadi arteri pergelangan tangan serta dapatan Eksperimen 3.1 mengikut umur, jantina dan aktiviti">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Kadar Denyutan Nadi (bpm) &amp; Eksperimen 3.1</text>
    <rect x="16" y="36" width="204" height="124" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="118" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Titik Nadi Pergelangan Tangan</text>
    <text x="26" y="72" font-size="8" fill="#0f172a">Sebab dipilih: Arteri dekat kulit,</text>
    <text x="26" y="85" font-size="8" fill="#0f172a">jelas, menonjol &amp; mudah dirasai.</text>
    <text x="26" y="103" font-size="8" font-weight="700" fill="#047857">Guna 2 jari (bukan ibu jari) 1 minit.</text>
    <text x="26" y="121" font-size="8" fill="#334155">Jantina: Perempuan &gt; Lelaki</text>
    <text x="26" y="136" font-size="8" fill="#334155">Hamil &amp; lasak: Nadi meningkat</text>
    <text x="26" y="151" font-size="8" font-weight="800" fill="#dc2626">Eksp 3.1C: Wajib rehat 5 minit!</text>
    <rect x="232" y="36" width="220" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="342" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Kesan Umur &amp; Kecergasan</text>
    ${rows}
  </svg>`;
}

function s4B03TekananDarah() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pengukuran tekanan darah menggunakan sfigmomanometer dalam unit mmHg serta perbandingan sistolik dan diastolik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Sfigmomanometer (mmHg): Sistolik vs Diastolik</text>
    <rect x="18" y="38" width="134" height="120" rx="9" fill="#f1f5f9" stroke="#64748b"/>
    <text x="85" y="57" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Contoh Bacaan</text>
    <text x="85" y="92" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">120</text>
    <line x1="48" y1="100" x2="122" y2="100" stroke="#0f172a" stroke-width="2.5"/>
    <text x="85" y="125" text-anchor="middle" font-size="22" font-weight="800" fill="#2563eb">80</text>
    <text x="85" y="146" text-anchor="middle" font-size="9.5" font-weight="800" fill="#475569">unit: mmHg</text>
    <rect x="166" y="38" width="286" height="56" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="178" y="57" font-size="10" font-weight="800" fill="#991b1b">Nombor Atas: TEKANAN SISTOLIK</text>
    <text x="178" y="74" font-size="8.4" fill="#0f172a">Tekanan darah pada dinding salur darah</text>
    <text x="178" y="87" font-size="8.4" font-weight="700" fill="#991b1b">semasa OTOT JANTUNG MENGECUT.</text>
    <rect x="166" y="102" width="286" height="56" rx="8" fill="#eff6ff" stroke="#2563eb"/>
    <text x="178" y="121" font-size="10" font-weight="800" fill="#1e3a8a">Nombor Bawah: TEKANAN DIASTOLIK</text>
    <text x="178" y="138" font-size="8.4" fill="#0f172a">Tekanan darah apabila OTOT JANTUNG</text>
    <text x="178" y="151" font-size="8.4" font-weight="700" fill="#1e3a8a">BEREHAT antara denyutan jantung.</text>
  </svg>`;
}

function s4B03Cpg2018() {
  const rows = [
    ["Optimum", "< 120", "< 80", "#dcfce7", "#166534"],
    ["Normal", "120 - 129", "80 - 84", "#ecfdf5", "#047857"],
    ["Berisiko", "130 - 139", "85 - 89", "#fef9c3", "#854d0e"],
    ["Hipertensi Peringkat 1", "140 - 159", "90 - 99", "#ffedd5", "#9a3412"],
    ["Hipertensi Peringkat 2", "160 - 179", "100 - 109", "#fee2e2", "#b91c1c"],
    ["Hipertensi Peringkat 3", ">= 180", ">= 110", "#fecaca", "#7f1d1d"]
  ].map(([k, s, d, bg, fg], i) => {
    const y = 40 + i * 20;
    return `<rect x="16" y="${y}" width="438" height="17" rx="4" fill="${bg}"/>
      <text x="24" y="${y + 12}" font-size="8.5" font-weight="800" fill="${fg}">${k}</text>
      <text x="285" y="${y + 12}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">${s} mmHg</text>
      <text x="444" y="${y + 12}" text-anchor="end" font-size="8.5" font-weight="700" fill="#0f172a">${d} mmHg</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual 3.1 klasifikasi tekanan darah orang dewasa CPG 2018 dari Optimum hingga Peringkat 3">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Jadual 3.1: Klasifikasi Tekanan Darah Dewasa (CPG 2018)</text>
    <text x="24" y="36" font-size="8" font-weight="800" fill="#475569">Kategori</text>
    <text x="285" y="36" text-anchor="middle" font-size="8" font-weight="800" fill="#475569">Sistolik</text>
    <text x="444" y="36" text-anchor="end" font-size="8" font-weight="800" fill="#475569">Diastolik</text>
    ${rows}
  </svg>`;
}

function s4B03RumusBmi() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus Indeks Jisim Badan BMI dan contoh pengiraan menukar sentimeter kepada meter">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Rumus Indeks Jisim Badan (BMI) &amp; Penukaran Unit</text>
    <rect x="20" y="36" width="430" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">BMI (kg m^-2) = Jisim badan (kg) / [Ketinggian (m)]^2</text>
    <text x="235" y="71" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">AWAS: Sentiasa tukar ketinggian cm kepada meter (bahagi 100) dahulu!</text>
    <rect x="20" y="90" width="206" height="68" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="123" y="107" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Contoh Kiraan Tepat</text>
    <text x="30" y="123" font-size="8.4" fill="#0f172a">Jisim = 54 kg, Tinggi = 150 cm</text>
    <text x="30" y="137" font-size="8.4" fill="#0f172a">150 cm = 1.50 m -&gt; (1.50)^2 = 2.25</text>
    <text x="30" y="151" font-size="8.6" font-weight="800" fill="#047857">BMI = 54 / 2.25 = 24.0 kg m^-2</text>
    <rect x="244" y="90" width="206" height="68" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="347" y="107" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Kesilapan Lazim SPM</text>
    <text x="254" y="124" font-size="8.4" fill="#334155">1. Lupa tukar cm ke meter</text>
    <text x="254" y="139" font-size="8.4" fill="#334155">2. Lupa kuasa dua ketinggian</text>
    <text x="254" y="153" font-size="8.4" fill="#334155">3. Tertukar rumus (tinggi / jisim)</text>
  </svg>`;
}

function s4B03CartaBmi() {
  const cats = [
    ["< 18.5", "Kurang Jisim", "Anemia, letih, imuniti", "#e0f2fe", "#0369a1", 16],
    ["18.5 - 24.9", "Jisim Unggul", "Sasaran berat sihat", "#dcfce7", "#15803d", 128],
    ["25.0 - 29.9", "Berlebihan", "Awal risiko jantung", "#fef3c7", "#b45309", 240],
    [">= 30.0", "Obes", "Diabetes, strok, sendi", "#fee2e2", "#b91c1c", 352]
  ].map(([j, k, r, bg, fg, x]) =>
    `<rect x="${x}" y="38" width="102" height="118" rx="8" fill="${bg}" stroke="${fg}" stroke-width="1.5"/>
     <text x="${x + 51}" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="${fg}">${j}</text>
     <text x="${x + 51}" y="76" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">${k}</text>
     <line x1="${x + 8}" y1="86" x2="${x + 94}" y2="86" stroke="#cbd5e1"/>
     <text x="${x + 51}" y="106" text-anchor="middle" font-size="7.8" fill="#334155">${r.split(",")[0]}</text>
     <text x="${x + 51}" y="122" text-anchor="middle" font-size="7.8" fill="#334155">${r.split(",").slice(1).join(",")}</text>
     <text x="${x + 51}" y="144" text-anchor="middle" font-size="7.5" font-weight="700" fill="${fg}">kg m^-2</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual 3.2 empat kategori carta BMI dan risiko kesihatan setiap kategori">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Jadual 3.2: Carta 4 Kategori BMI &amp; Risiko Kesihatan</text>
    ${cats}
  </svg>`;
}

function s4B03PingganSihat() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pinggan Sihat Malaysia konsep suku-suku-separuh serta cara menurunkan dan menambah berat badan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Pinggan Sihat Malaysia (#SukuSukuSeparuh) &amp; Pengurusan Berat</text>
    <circle cx="96" cy="96" r="54" fill="#f8fafc" stroke="#475569" stroke-width="2.5"/>
    <path d="M96 42 A54 54 0 0 1 96 150 Z" fill="#bbf7d0" stroke="#16a34a"/>
    <path d="M96 96 L96 42 A54 54 0 0 0 42 96 Z" fill="#fef08a" stroke="#ca8a04"/>
    <path d="M96 96 L42 96 A54 54 0 0 0 96 150 Z" fill="#fecaca" stroke="#dc2626"/>
    <text x="122" y="94" text-anchor="middle" font-size="8.2" font-weight="800" fill="#166534">1/2 Sayur</text>
    <text x="122" y="106" text-anchor="middle" font-size="8.2" font-weight="800" fill="#166534">&amp; Buah</text>
    <text x="72" y="78" text-anchor="middle" font-size="7.5" font-weight="800" fill="#854d0e">1/4</text>
    <text x="72" y="88" text-anchor="middle" font-size="7.2" font-weight="700" fill="#854d0e">Karbo</text>
    <text x="72" y="114" text-anchor="middle" font-size="7.5" font-weight="800" fill="#991b1b">1/4</text>
    <text x="72" y="124" text-anchor="middle" font-size="7.2" font-weight="700" fill="#991b1b">Protein</text>
    <rect x="172" y="36" width="280" height="62" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="312" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Cara Menurunkan Jisim Badan (Sihat)</text>
    <text x="182" y="68" font-size="8" fill="#0f172a">Sasaran realistik 0.5 kg/minggu; rekod mingguan</text>
    <text x="182" y="82" font-size="8" fill="#0f172a">Senaman &gt;= 30 min, 3 hari/minggu; kurang gula/lemak</text>
    <text x="182" y="93" font-size="7.6" fill="#047857">Ubah cara masak (kukus/panggang) &amp; sokongan keluarga</text>
    <rect x="172" y="104" width="280" height="54" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="312" y="120" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Cara Menambah Jisim Badan (Sihat)</text>
    <text x="182" y="136" font-size="8" fill="#0f172a">Makan pada waktu tetap &amp; ikut Pinggan Sihat Malaysia</text>
    <text x="182" y="150" font-size="8" fill="#0f172a">Ambil snek padat nutrien &amp; makanan berkhasiat lebih kerap</text>
  </svg>`;
}

export const DIAGRAMS_S4_B03 = {
  "s4-b03-empat-termometer": s4B03Termometer,
  "s4-b03-pencerutan-suhu": s4B03Pencerutan,
  "s4-b03-titik-nadi": s4B03TitikNadi,
  "s4-b03-tekanan-darah": s4B03TekananDarah,
  "s4-b03-cpg-2018": s4B03Cpg2018,
  "s4-b03-rumus-bmi": s4B03RumusBmi,
  "s4-b03-carta-bmi": s4B03CartaBmi,
  "s4-b03-pinggan-sihat": s4B03PingganSihat
};
