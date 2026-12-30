const FRAME = `<rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>`;

function svgWrap(label, title, body) {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="${label}">
    ${FRAME}
    <text x="235" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">${title}</text>
    ${body}
  </svg>`;
}

function s2B09SuhuVsHaba() {
  return svgWrap(
    "Perbandingan antara konsep haba dengan suhu",
    "Perbezaan Antara Haba dengan Suhu",
    `<rect x="18" y="36" width="208" height="122" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="122" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">HABA</text>
    <text x="122" y="75" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">Satu bentuk tenaga</text>
    <text x="122" y="94" text-anchor="middle" font-size="8.8" fill="#334155">Unit SI: joule (J)</text>
    <text x="122" y="114" text-anchor="middle" font-size="8.5" fill="#334155">Bergantung pada jenis bahan,</text>
    <text x="122" y="128" text-anchor="middle" font-size="8.5" fill="#334155">jisim objek dan suhu</text>
    <text x="122" y="148" text-anchor="middle" font-size="8.5" font-weight="700" fill="#be123c">1 L air 80 C lebih banyak haba</text>
    <rect x="244" y="36" width="208" height="122" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="348" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">SUHU</text>
    <text x="348" y="75" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">Darjah kepanasan/kesejukan</text>
    <text x="348" y="94" text-anchor="middle" font-size="8.8" fill="#334155">Unit: darjah Celsius / Kelvin (K)</text>
    <text x="348" y="114" text-anchor="middle" font-size="8.5" fill="#334155">Bergantung pada tenaga kinetik</text>
    <text x="348" y="128" text-anchor="middle" font-size="8.5" fill="#334155">purata zarah-zarah bahan</text>
    <text x="348" y="148" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">Diukur guna termometer</text>`
  );
}

function s2B09KeseimbanganTerma() {
  return svgWrap(
    "Pengaliran haba dari objek panas ke objek sejuk sehingga keseimbangan terma",
    "Keseimbangan Terma: Haba Mengalir dari Panas ke Sejuk",
    `<rect x="26" y="48" width="84" height="58" rx="6" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
    <text x="68" y="73" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Panas</text>
    <text x="68" y="90" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">80 C</text>
    <rect x="112" y="48" width="84" height="58" rx="6" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
    <text x="154" y="73" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e40af">Sejuk</text>
    <text x="154" y="90" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">20 C</text>
    <path d="M90 77h42m-6-5l6 5-6 5" stroke="#b91c1c" stroke-width="2.5" fill="none"/>
    <text x="111" y="124" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b91c1c">Haba mengalir ke sejuk</text>
    <path d="M214 77h30m-5-4l5 4-5 4" stroke="#059669" stroke-width="2.4" fill="none"/>
    <rect x="256" y="48" width="96" height="58" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
    <text x="304" y="73" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Blok A</text>
    <text x="304" y="90" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">50 C</text>
    <rect x="354" y="48" width="96" height="58" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
    <text x="402" y="73" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Blok B</text>
    <text x="402" y="90" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">50 C</text>
    <text x="353" y="124" text-anchor="middle" font-size="8.8" font-weight="800" fill="#047857">Suhu Sama = Keseimbangan Terma</text>
    <text x="235" y="152" text-anchor="middle" font-size="8.5" fill="#334155">Pada keseimbangan terma, kadar pemindahan haba bersih adalah sifar</text>`
  );
}

function s2B09TenagaKinetikZarah() {
  return svgWrap(
    "Perbezaan getaran zarah pada suhu rendah berbanding suhu tinggi",
    "Zarah Bahan pada Suhu Rendah vs Suhu Tinggi",
    `<rect x="20" y="38" width="204" height="120" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e40af">Suhu Rendah (Sejuk)</text>
    <circle cx="80" cy="90" r="9" fill="#60a5fa"/><circle cx="122" cy="90" r="9" fill="#60a5fa"/><circle cx="164" cy="90" r="9" fill="#60a5fa"/>
    <circle cx="80" cy="120" r="9" fill="#60a5fa"/><circle cx="122" cy="120" r="9" fill="#60a5fa"/><circle cx="164" cy="120" r="9" fill="#60a5fa"/>
    <text x="122" y="147" text-anchor="middle" font-size="8.3" fill="#334155">Zarah bergetar perlahan, tenaga kinetik rendah</text>
    <rect x="246" y="38" width="204" height="120" rx="8" fill="#fff1f2" stroke="#ef4444"/>
    <text x="348" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Suhu Tinggi (Panas)</text>
    <circle cx="298" cy="88" r="9" fill="#ef4444"/><circle cx="348" cy="86" r="9" fill="#ef4444"/><circle cx="398" cy="90" r="9" fill="#ef4444"/>
    <circle cx="300" cy="122" r="9" fill="#ef4444"/><circle cx="348" cy="124" r="9" fill="#ef4444"/><circle cx="396" cy="120" r="9" fill="#ef4444"/>
    <path d="M282 88h6M314 88h6M332 86h6M364 86h6" stroke="#dc2626" stroke-width="1.6"/>
    <text x="348" y="147" text-anchor="middle" font-size="8.3" fill="#334155">Zarah bergetar laju, tenaga kinetik tinggi</text>`
  );
}

function s2B09KonduksiPerolakanSinaran() {
  const cols = [
    ["1. Konduksi", "Melalui Pepejal", "Zarah bergetar &amp; langgar", "Contoh: Sudu logam panas", 18, "#eff6ff", "#2563eb", "#1e3a8a"],
    ["2. Perolakan", "Cecair &amp; Gas", "Bendalir panas naik ke atas", "Contoh: Mendidih air", 166, "#ecfdf5", "#10b981", "#065f46"],
    ["3. Sinaran", "Tanpa Medium (Vakum)", "Gelombang elektromagnet", "Contoh: Haba Matahari", 314, "#fffbeb", "#f59e0b", "#92400e"]
  ];
  return svgWrap(
    "Tiga kaedah pengaliran haba iaitu konduksi perolakan dan sinaran",
    "Tiga Kaedah Pengaliran Haba",
    cols.map(([t, m, d, ex, x, bg, st, tc]) =>
      `<rect x="${x}" y="38" width="138" height="120" rx="9" fill="${bg}" stroke="${st}"/>
       <text x="${x + 69}" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="${tc}">${t}</text>
       <text x="${x + 69}" y="80" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">${m}</text>
       <text x="${x + 69}" y="104" text-anchor="middle" font-size="8.2" fill="#334155">${d}</text>
       <rect x="${x + 10}" y="122" width="118" height="24" rx="5" fill="#fff" stroke="${st}"/>
       <text x="${x + 69}" y="138" text-anchor="middle" font-size="8" font-weight="700" fill="${tc}">${ex}</text>`
    ).join("")
  );
}

function s2B09BayuLautDarat() {
  return svgWrap(
    "Fenomena bayu laut pada waktu siang dan bayu darat pada waktu malam",
    "Arus Perolakan Semula Jadi: Bayu Laut &amp; Bayu Darat",
    `<rect x="18" y="38" width="208" height="120" rx="8" fill="#fef9c3" stroke="#eab308"/>
    <text x="122" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#854d0e">Siang: Bayu Laut (Laut ke Darat)</text>
    <rect x="28" y="118" width="94" height="28" fill="#d97706"/><text x="75" y="136" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Darat Panas</text>
    <rect x="122" y="118" width="94" height="28" fill="#0284c7"/><text x="169" y="136" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Laut Sejuk</text>
    <path d="M75 112V74h94v36M160 98H88" fill="none" stroke="#b45309" stroke-width="2"/>
    <polygon points="86,98 94,94 94,102" fill="#b45309"/>
    <rect x="244" y="38" width="208" height="120" rx="8" fill="#e2e8f0" stroke="#475569"/>
    <text x="348" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b">Malam: Bayu Darat (Darat ke Laut)</text>
    <rect x="254" y="118" width="94" height="28" fill="#64748b"/><text x="301" y="136" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Darat Sejuk</text>
    <rect x="348" y="118" width="94" height="28" fill="#0369a1"/><text x="395" y="136" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Laut Panas</text>
    <path d="M395 112V74h-94v36M310 98h72" fill="none" stroke="#1e293b" stroke-width="2"/>
    <polygon points="384,98 376,94 376,102" fill="#1e293b"/>`
  );
}

function s2B09KelalangTermos() {
  return svgWrap(
    "Struktur kelalang termos mencegah konduksi perolakan dan sinaran",
    "Kelalang Termos: Menghalang Tiga Jenis Pemindahan Haba",
    `<rect x="52" y="54" width="110" height="96" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <rect x="68" y="64" width="78" height="76" rx="6" fill="#fecaca" stroke="#94a3b8" stroke-width="2"/>
    <rect x="86" y="38" width="42" height="16" rx="3" fill="#92400e"/>
    <text x="107" y="106" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">Air Panas</text>
    <rect x="184" y="38" width="268" height="36" rx="7" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="318" y="53" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Penutup Plastik (Penebat)</text>
    <text x="318" y="66" text-anchor="middle" font-size="8" fill="#334155">Halang konduksi &amp; perolakan keluar ke udara</text>
    <rect x="184" y="80" width="268" height="36" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="318" y="95" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Ruang Vakum antara Dinding</text>
    <text x="318" y="108" text-anchor="middle" font-size="8" fill="#334155">Tiada zarah: halang konduksi dan perolakan</text>
    <rect x="184" y="122" width="268" height="36" rx="7" fill="#ecfdf5" stroke="#10b981"/>
    <text x="318" y="137" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Dinding Perak Berkilat</text>
    <text x="318" y="150" text-anchor="middle" font-size="8" fill="#334155">Memantulkan haba sinaran kembali ke dalam</text>`
  );
}

function s2B09PengembanganJirim() {
  return svgWrap(
    "Pengembangan jirim apabila dipanaskan dan pengecutan apabila disejukkan",
    "Pengembangan &amp; Pengecutan Jirim serta Jalur Dwilogam",
    `<rect x="18" y="38" width="208" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Disejukkan (Mengecut)</text>
    <text x="122" y="72" text-anchor="middle" font-size="8.3" fill="#334155">Zarah bergetar perlahan &amp; rapat</text>
    <text x="122" y="86" text-anchor="middle" font-size="8.3" font-weight="700" fill="#1d4ed8">Isi padu jirim berkurang</text>
    <rect x="18" y="102" width="208" height="58" rx="8" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="122" y="118" text-anchor="middle" font-size="9" font-weight="800" fill="#9f1239">Dipanaskan (Mengembang)</text>
    <text x="122" y="136" text-anchor="middle" font-size="8.3" fill="#334155">Zarah bergetar laju &amp; berjauhan</text>
    <text x="122" y="150" text-anchor="middle" font-size="8.3" font-weight="700" fill="#be123c">Gas &gt; Cecair &gt; Pepejal</text>
    <rect x="244" y="38" width="208" height="122" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="348" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Jalur Dwilogam (Loyang + Besi)</text>
    <path d="M276 88 C320 88, 360 105, 405 130" fill="none" stroke="#d97706" stroke-width="6"/>
    <path d="M276 94 C320 94, 360 111, 405 136" fill="none" stroke="#64748b" stroke-width="6"/>
    <text x="348" y="150" text-anchor="middle" font-size="8.2" font-weight="700" fill="#78350f">Melengkung bila panas (termostat)</text>`
  );
}

function s2B09AplikasiPengembangan() {
  return svgWrap(
    "Aplikasi prinsip pengembangan dan pengecutan dalam kejuruteraan harian",
    "Aplikasi Pengembangan &amp; Pengecutan Jirim",
    `<rect x="18" y="40" width="138" height="116" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="87" y="58" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">Landasan Kereta Api</text>
    <rect x="30" y="78" width="48" height="14" fill="#475569"/>
    <rect x="94" y="78" width="48" height="14" fill="#475569"/>
    <text x="86" y="72" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">Celah</text>
    <text x="87" y="114" text-anchor="middle" font-size="8" fill="#334155">Elak rel melengkung</text>
    <text x="87" y="128" text-anchor="middle" font-size="8" fill="#334155">pada hari panas</text>
    <rect x="166" y="40" width="138" height="116" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="58" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Kabel Elektrik Kendur</text>
    <path d="M180 78 Q235 104 290 78" fill="none" stroke="#1e293b" stroke-width="2.5"/>
    <text x="235" y="114" text-anchor="middle" font-size="8" fill="#334155">Elak kabel putus apabila</text>
    <text x="235" y="128" text-anchor="middle" font-size="8" fill="#334155">mengecut waktu malam</text>
    <rect x="314" y="40" width="138" height="116" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="383" y="58" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Penggelek Jambatan</text>
    <rect x="330" y="74" width="106" height="14" fill="#64748b"/>
    <circle cx="348" cy="95" r="6" fill="#0f172a"/><circle cx="418" cy="95" r="6" fill="#0f172a"/>
    <text x="383" y="118" text-anchor="middle" font-size="8" fill="#334155">Benarkan jambatan keluli</text>
    <text x="383" y="132" text-anchor="middle" font-size="8" fill="#334155">mengembang bebas</text>`
  );
}

function s2B09PenyerapPembebas() {
  return svgWrap(
    "Perbandingan permukaan gelap kusam dengan permukaan putih berkilat",
    "Penyerap &amp; Pembebas Haba vs Pemantul Haba",
    `<rect x="18" y="38" width="208" height="120" rx="9" fill="#1e293b" stroke="#0f172a"/>
    <text x="122" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#fde047">Permukaan Gelap &amp; Kusam</text>
    <text x="122" y="80" text-anchor="middle" font-size="8.8" fill="#fff">Penyerap haba yang BAIK</text>
    <text x="122" y="98" text-anchor="middle" font-size="8.8" fill="#fff">Pembebas haba yang BAIK</text>
    <text x="122" y="124" text-anchor="middle" font-size="8.2" fill="#cbd5e1">Contoh: Panel suria hitam,</text>
    <text x="122" y="138" text-anchor="middle" font-size="8.2" fill="#cbd5e1">sirip penyejuk enjin hitam</text>
    <rect x="244" y="38" width="208" height="120" rx="9" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="348" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Permukaan Putih &amp; Berkilat</text>
    <text x="348" y="80" text-anchor="middle" font-size="8.8" fill="#0f172a">Penyerap &amp; pembebas LEMAH</text>
    <text x="348" y="98" text-anchor="middle" font-size="8.8" font-weight="700" fill="#059669">Pemantul haba yang BAIK</text>
    <text x="348" y="124" text-anchor="middle" font-size="8.2" fill="#334155">Contoh: Baju putih, tangki lori</text>
    <text x="348" y="138" text-anchor="middle" font-size="8.2" fill="#334155">minyak perak, bangunan hijau</text>`
  );
}

export const DIAGRAMS_S2_B09 = {
  "s2-b09-suhu-vs-haba": s2B09SuhuVsHaba,
  "s2-b09-keseimbangan-terma": s2B09KeseimbanganTerma,
  "s2-b09-tenaga-kinetik-zarah": s2B09TenagaKinetikZarah,
  "s2-b09-konduksi-perolakan-sinaran": s2B09KonduksiPerolakanSinaran,
  "s2-b09-bayu-laut-darat": s2B09BayuLautDarat,
  "s2-b09-kelalang-termos": s2B09KelalangTermos,
  "s2-b09-pengembangan-jirim": s2B09PengembanganJirim,
  "s2-b09-aplikasi-pengembangan": s2B09AplikasiPengembangan,
  "s2-b09-penyerap-pembebas": s2B09PenyerapPembebas
};
