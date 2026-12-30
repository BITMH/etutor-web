function s4B01Ppe() {
  const m = [
    ["Gogal", "Mata: asid & bromin", 18, 44],
    ["Topeng Muka", "Elak wap meruap", 18, 68],
    ["Sarung Tangan", "Lindung tangan", 18, 92],
    ["Baju Makmal", "Mudah ditanggal", 18, 116],
    ["Kasut Bertutup", "Elak kaca & kimia", 18, 140]
  ].map(([t, d, x, y]) =>
    `<rect x="${x}" y="${y}" width="204" height="20" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
     <text x="${x + 8}" y="${y + 13}" font-size="9" font-weight="800" fill="#1e3a8a">${t}</text>
     <text x="${x + 196}" y="${y + 13}" text-anchor="end" font-size="8" fill="#334155">${d}</text>`
  ).join("");
  const lab = [
    ["Kebuk Wasap", "Gas toksik & meruap", 244, 46, "#fef3c7", "#b45309"],
    ["Kabinet Laminar", "Steril mikrobiologi", 244, 76, "#ecfdf5", "#065f46"],
    ["Pembilas Mata", "Cuci percikan mata", 244, 106, "#fee2e2", "#991b1b"],
    ["Penyiram Kecemasan", "Bilas badan segera", 244, 136, "#f3e8ff", "#6b21a8"]
  ].map(([t, d, x, y, bg, fg]) =>
    `<rect x="${x}" y="${y}" width="208" height="24" rx="5" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 8}" y="${y + 15}" font-size="9" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 200}" y="${y + 15}" text-anchor="end" font-size="8" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima peralatan perlindungan diri murid dan empat kelengkapan keselamatan tetap di makmal">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="120" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">5 PPE Wajib Pada Murid</text>
    <text x="348" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">4 Peralatan Tetap Makmal</text>
    <line x1="233" y1="16" x2="233" y2="162" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    ${m}${lab}
  </svg>`;
}

function s4B01SingkiPh() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Skala pH 1 hingga 14 menunjukkan julat selamat singki pH 5 hingga 9 berbanding bahan terlarang">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Syarat Pembuangan Bahan Sisa ke dalam Singki (pH 5 - 9)</text>
    <rect x="20" y="40" width="125" height="32" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="82" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">DILARANG (pH &lt; 5)</text>
    <text x="82" y="66" text-anchor="middle" font-size="8" fill="#7f1d1d">Asid pekat, mengakis</text>
    <rect x="151" y="36" width="168" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="235" y="53" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">SELAMAT SINGKI (pH 5 - 9)</text>
    <text x="235" y="68" text-anchor="middle" font-size="8" fill="#14532d">Neutral, asid/alkali lemah cair</text>
    <rect x="325" y="40" width="125" height="32" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="387" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">DILARANG (pH &gt; 9)</text>
    <text x="387" y="66" text-anchor="middle" font-size="8" fill="#4c1d95">Alkali pekat, NaOH</text>
    <rect x="20" y="88" width="430" height="70" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="235" y="105" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">Bahan Lain DILARANG ke dalam Singki:</text>
    <text x="34" y="124" font-size="8.8" fill="#334155">1. Sisa pepejal (kaca, kertas)</text>
    <text x="34" y="142" font-size="8.8" fill="#334155">2. Pelarut organik (aseton, alkohol)</text>
    <text x="245" y="124" font-size="8.8" fill="#334155">3. Gris, minyak, cat &amp; H2O2</text>
    <text x="245" y="142" font-size="8.8" fill="#334155">4. Logam berat, toksik, mikrob &amp; radioaktif</text>
  </svg>`;
}

function s4B01PosBiologi() {
  const cats = [
    ["Kategori A", "Peralatan Tajam", "Picagari, jarum, skalpel", "Bekas khas (TIDAK autoklaf)", "#fee2e2", "#991b1b", 16],
    ["Kategori B", "Pepejal Tak Tajam", "Sarung tangan, tisu, kultur", "Autoklaf 121C 15psi 20m", "#fef3c7", "#92400e", 128],
    ["Kategori C", "Bangkai & Organ", "Haiwan makmal & uji kaji", "Balut penyerap, sejuk beku", "#e0f2fe", "#075985", 240],
    ["Kategori D", "Cecair Biologi", "Darah, serum, kultur cair", "Autoklaf lalu ke kumbahan", "#dcfce7", "#166534", 352]
  ].map(([k, j, c, p, bg, fg, x]) =>
    `<rect x="${x}" y="38" width="102" height="118" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 51}" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="${fg}">${k}</text>
     <text x="${x + 51}" y="72" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">${j}</text>
     <line x1="${x + 8}" y1="80" x2="${x + 94}" y2="80" stroke="#cbd5e1"/>
     <text x="${x + 51}" y="96" text-anchor="middle" font-size="7.8" fill="#334155">${c}</text>
     <rect x="${x + 5}" y="110" width="92" height="38" rx="5" fill="#fff"/>
     <text x="${x + 51}" y="126" text-anchor="middle" font-size="7.6" font-weight="700" fill="${fg}">${p.split(" ").slice(0, 2).join(" ")}</text>
     <text x="${x + 51}" y="139" text-anchor="middle" font-size="7.4" fill="#334155">${p.split(" ").slice(2).join(" ")}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual 1.1 Prosedur Operasi Standard pelupusan bahan sisa biologi Kategori A hingga D">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">POS Pengurusan Sisa Biologi (Jadual 1.1: Kategori A - D)</text>
    ${cats}
  </svg>`;
}

function s4B01SopTumpahan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan langkah mengurus tumpahan bahan kimia biasa dengan tumpahan merkuri">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">SOP Kemalangan Makmal: Kimia Biasa vs Merkuri</text>
    <rect x="16" y="36" width="212" height="122" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Tumpahan Bahan Kimia Biasa</text>
    <text x="26" y="73" font-size="8.5" fill="#0f172a">1. Beritahu guru / pembantu makmal</text>
    <text x="26" y="90" font-size="8.5" fill="#0f172a">2. Jadikan kawasan larangan</text>
    <text x="26" y="107" font-size="8.5" font-weight="800" fill="#1d4ed8">3. Sekat sebaran dengan PASIR</text>
    <text x="26" y="124" font-size="8.5" fill="#0f172a">4. Kaut menggunakan penyodok</text>
    <text x="26" y="141" font-size="8.5" fill="#0f172a">5. Buang bahan dengan selamat</text>
    <rect x="242" y="36" width="212" height="122" rx="9" fill="#fef2f2" stroke="#dc2626"/>
    <text x="348" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">Tumpahan Merkuri (Termometer)</text>
    <text x="252" y="73" font-size="8.5" fill="#0f172a">1. Beritahu guru / pembantu makmal</text>
    <text x="252" y="90" font-size="8.5" fill="#0f172a">2. Jadikan kawasan larangan</text>
    <text x="252" y="107" font-size="8.5" font-weight="800" fill="#b91c1c">3. Tabur SERBUK SULFUR</text>
    <text x="252" y="124" font-size="8.5" font-weight="800" fill="#b91c1c">4. Hubungi JABATAN BOMBA</text>
    <text x="252" y="143" font-size="8" fill="#7f1d1d">Awas: Serang saraf, cerna, biak, ginjal!</text>
  </svg>`;
}

function s4B01PemadamWarna() {
  const items = [
    ["Air", "Label Merah", "Pepejal (kayu, kertas)", "#fee2e2", "#dc2626", 16],
    ["Buih", "Label Krim", "Pepejal & cecair petrol", "#fef3c7", "#d97706", 128],
    ["Karbon Dioksida", "Label Hitam", "Elektrik, gas & wap", "#e2e8f0", "#1e293b", 240],
    ["Serbuk Kering", "Label Biru", "Semua kelas (A - F)", "#dbeafe", "#2563eb", 352]
  ].map(([n, w, k, bg, bd, x]) =>
    `<rect x="${x}" y="38" width="102" height="118" rx="9" fill="${bg}" stroke="${bd}" stroke-width="1.8"/>
     <rect x="${x + 36}" y="48" width="30" height="44" rx="6" fill="${bd}"/>
     <rect x="${x + 44}" y="42" width="14" height="8" rx="2" fill="#334155"/>
     <text x="${x + 51}" y="108" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">${n}</text>
     <text x="${x + 51}" y="123" text-anchor="middle" font-size="8.5" font-weight="700" fill="${bd}">${w}</text>
     <text x="${x + 51}" y="140" text-anchor="middle" font-size="7.6" fill="#334155">${k}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat jenis alat pemadam kebakaran dan kod warna label mengikut Rajah 1.2">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">4 Jenis Alat Pemadam Kebakaran &amp; Kod Warna (Rajah 1.2)</text>
    ${items}
  </svg>`;
}

function s4B01KelasApi() {
  const rows = [
    ["Kelas A", "Pepejal (kayu, kertas, kain)", "Air, Buih, Serbuk Kering", "#eff6ff"],
    ["Kelas B", "Cecair (petrol, diesel, cat)", "Buih, CO2, Serbuk Kering", "#fffbeb"],
    ["Kelas C", "Gas (LPG, LNG, oksigen)", "CO2, Serbuk Kering", "#f0fdf4"],
    ["Kelas D", "Logam (Mg, Al, Na, K)", "Serbuk Kering SAHAJA", "#fef2f2"],
    ["Kelas E", "Peralatan elektrik", "CO2, Serbuk Kering (No Air!)", "#faf5ff"],
    ["Kelas F", "Lemak & minyak masak", "CO2, Serbuk Kering / Selimut", "#ecfeff"]
  ].map(([k, b, p, bg], i) => {
    const y = 38 + i * 21;
    return `<rect x="16" y="${y}" width="438" height="18" rx="4" fill="${bg}"/>
      <text x="24" y="${y + 12}" font-size="8.5" font-weight="800" fill="#1e3a8a">${k}</text>
      <text x="86" y="${y + 12}" font-size="8.3" fill="#0f172a">${b}</text>
      <text x="446" y="${y + 12}" text-anchor="end" font-size="8.3" font-weight="700" fill="#991b1b">${p}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual 1.2 enam kelas kebakaran A hingga F serta pemadam yang sesuai">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Jadual 1.2: Kelas Kebakaran A - F &amp; Agen Pemadam Tepat</text>
    ${rows}
  </svg>`;
}

function s4B01SegitigaPass() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Segi tiga kebakaran dan empat langkah teknik semburan PASS pada jarak 2.0 hingga 2.5 meter">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="115" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">Segi Tiga Kebakaran</text>
    <polygon points="115,40 42,146 188,146" fill="#fef2f2" stroke="#dc2626" stroke-width="2.2"/>
    <text x="115" y="36" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">HABA</text>
    <text x="42" y="160" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">BAHAN API</text>
    <text x="188" y="160" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">OKSIGEN</text>
    <text x="115" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">API</text>
    <line x1="215" y1="16" x2="215" y2="160" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="342" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">4 Langkah Teknik PASS</text>
    <rect x="230" y="36" width="224" height="26" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="240" y="52" font-size="8.8" font-weight="700" fill="#0f172a">1. Tanggalkan pin &amp; tegakkan alat</text>
    <rect x="230" y="68" width="224" height="26" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="240" y="84" font-size="8.8" font-weight="700" fill="#065f46">2. Halakan ke PANGKAL api (2.0-2.5 m)</text>
    <rect x="230" y="100" width="224" height="26" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="240" y="116" font-size="8.8" font-weight="700" fill="#92400e">3. Tekan pemicit atas alat pemadam</text>
    <rect x="230" y="132" width="224" height="26" rx="6" fill="#f5f3ff" stroke="#c4b5fd"/>
    <text x="240" y="148" font-size="8.8" font-weight="700" fill="#5b21b6">4. Ratakan semburan sisi ke sisi</text>
  </svg>`;
}

function s4B01AuditSekolah() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima perkara audit alat pemadam kebakaran sekolah serta fungsi selimut kebakaran dan pemadam ABC">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Audit Alat Pemadam Sekolah (Aktiviti 1.4) &amp; Keselamatan</text>
    <rect x="16" y="36" width="224" height="122" rx="9" fill="#f0fdf4" stroke="#22c55e"/>
    <text x="128" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">5 Perkara Audit Wajib Sekolah</text>
    <text x="26" y="74" font-size="8.6" fill="#0f172a">(a) Jenis alat pemadam kebakaran</text>
    <text x="26" y="92" font-size="8.6" fill="#0f172a">(b) Tarikh luput silinder</text>
    <text x="26" y="110" font-size="8.6" fill="#0f172a">(c) Bacaan tolok tekanan</text>
    <text x="26" y="128" font-size="8.6" fill="#0f172a">(d) Bilangan mengikut jenis</text>
    <text x="26" y="146" font-size="8.6" fill="#0f172a">(e) Lokasi pada pelan kecemasan</text>
    <rect x="252" y="36" width="202" height="58" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="353" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Pemadam Api ABC</text>
    <text x="262" y="69" font-size="8" fill="#334155">Semua api KECUALI logam &amp; gas ledak</text>
    <text x="262" y="83" font-size="8" fill="#334155">Diselenggara min. 1 kali setahun</text>
    <rect x="252" y="100" width="202" height="58" rx="9" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="353" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Selimut Kebakaran</text>
    <text x="262" y="133" font-size="8" fill="#334155">2 lapisan gentian kaca sekat oksigen</text>
    <text x="262" y="147" font-size="8" fill="#334155">Padam api kecil minyak/badan mangsa</text>
  </svg>`;
}

export const DIAGRAMS_S4_B01 = {
  "s4-b01-ppe-murid-makmal": s4B01Ppe,
  "s4-b01-singki-ph": s4B01SingkiPh,
  "s4-b01-pos-biologi": s4B01PosBiologi,
  "s4-b01-sop-tumpahan": s4B01SopTumpahan,
  "s4-b01-pemadam-warna": s4B01PemadamWarna,
  "s4-b01-kelas-api": s4B01KelasApi,
  "s4-b01-segitiga-pass": s4B01SegitigaPass,
  "s4-b01-audit-sekolah": s4B01AuditSekolah
};
