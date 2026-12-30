function s1SuapBalik() {
  const boxes = [
    ["1. Rangsangan", "Perubahan persekitaran", "#fef2f2", "#991b1b", 18, 44],
    ["2. Reseptor", "Kesan perubahan", "#fffbeb", "#92400e", 128, 44],
    ["3. Pusat Kawalan", "Otak proses isyarat", "#eff6ff", "#1e3a8a", 238, 44],
    ["4. Efektor", "Laksana gerak balas", "#ecfdf5", "#065f46", 348, 44]
  ];
  const cards = boxes.map(([t, d, bg, fg, x, y], i) =>
    `<rect x="${x}" y="${y}" width="102" height="58" rx="9" fill="${bg}" stroke="${fg}" stroke-width="1.6"/>
     <text x="${x + 51}" y="${y + 24}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 51}" y="${y + 42}" text-anchor="middle" font-size="8.2" fill="#334155">${d}</text>
     ${i < 3 ? `<path d="M${x + 102} 73 L${x + 110} 73" stroke="#475569" stroke-width="2"/>` : ""}`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Mekanisme suap balik negatif dalam kawal atur homeostasis">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Mekanisme Suap Balik Negatif Homeostasis</text>
    ${cards}
    <rect x="92" y="120" width="286" height="36" rx="9" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
    <text x="235" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">5. Persekitaran dalam kembali kepada julat normal (37 C)</text>
    <path d="M399 102 L399 138 L378 138 M92 138 L69 138 L69 102" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4 3"/>
  </svg>`;
}

function s1KawalSuhu() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kawal atur suhu badan manusia ketika cuaca panas dan cuaca sejuk">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Kawal Atur Suhu Badan (Julat Normal: 37 darjah C)</text>
    <rect x="18" y="38" width="210" height="120" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
    <text x="123" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">Cuaca Panas (Suhu Naik)</text>
    <text x="28" y="80" font-size="9.2" fill="#0f172a">1. Salur darah mengembang (vasodilasi)</text>
    <text x="28" y="99" font-size="9.2" fill="#0f172a">2. Kelenjar peluh aktif berpeluh</text>
    <text x="28" y="118" font-size="9.2" fill="#0f172a">3. Bulu roma condong ke kulit</text>
    <text x="28" y="137" font-size="9.2" font-weight="700" fill="#dc2626">4. Haba dibebas; kadar metabolisme turun</text>
    <rect x="242" y="38" width="210" height="120" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="347" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Cuaca Sejuk (Suhu Turun)</text>
    <text x="252" y="80" font-size="9.2" fill="#0f172a">1. Salur darah mengecut (vasokonstriksi)</text>
    <text x="252" y="99" font-size="9.2" fill="#0f172a">2. Otot rangka menggigil jana haba</text>
    <text x="252" y="118" font-size="9.2" fill="#0f172a">3. Bulu roma menegak perangkap udara</text>
    <text x="252" y="137" font-size="9.2" font-weight="700" fill="#2563eb">4. Kurang peluh; metabolisme meningkat</text>
  </svg>`;
}

function s1KawalAir() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kawal atur kandungan air oleh otak dan ginjal">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">Kawal Atur Kandungan Air Badan (Otak &amp; Ginjal)</text>
    <rect x="18" y="38" width="210" height="120" rx="10" fill="#ecfeff" stroke="#06b6d4" stroke-width="1.8"/>
    <text x="123" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#155e75">Air Berlebihan (Minum Banyak)</text>
    <text x="28" y="80" font-size="9.2" fill="#0f172a">1. Otak mengesan darah cair</text>
    <text x="28" y="100" font-size="9.2" fill="#0f172a">2. Ginjal kurang serap semula air</text>
    <text x="28" y="120" font-size="9.2" font-weight="700" fill="#0284c7">3. Air kencing: Banyak &amp; Cair</text>
    <text x="28" y="140" font-size="9.2" fill="#334155">4. Kandungan air kembali normal</text>
    <rect x="242" y="38" width="210" height="120" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
    <text x="347" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Kurang Air (Berpeluh / Puasa)</text>
    <text x="252" y="80" font-size="9.2" fill="#0f172a">1. Otak kesan darah pekat (rasa dahaga)</text>
    <text x="252" y="100" font-size="9.2" fill="#0f172a">2. Ginjal serap semula lebih air</text>
    <text x="252" y="120" font-size="9.2" font-weight="700" fill="#b45309">3. Air kencing: Sedikit &amp; Pekat</text>
    <text x="252" y="140" font-size="9.2" fill="#334155">4. Kandungan air kembali normal</text>
  </svg>`;
}

function s1StomaTumbuhan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Bukaan dan penutupan stoma oleh sel pengawal pada waktu siang dan panas terik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Peranan Sel Pengawal Mengawal Stoma Daun</text>
    <rect x="18" y="38" width="210" height="120" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
    <text x="123" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Stoma Terbuka (Siang / Cukup Air)</text>
    <path d="M112 68 Q92 92 112 116 Q102 92 112 68 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
    <path d="M134 68 Q154 92 134 116 Q144 92 134 68 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
    <text x="123" y="134" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">Sel pengawal segah &amp; melengkung</text>
    <text x="123" y="148" text-anchor="middle" font-size="8.5" fill="#334155">Wap air &amp; gas meresap keluar masuk</text>
    <rect x="242" y="38" width="210" height="120" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.8"/>
    <text x="347" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Stoma Tertutup (Panas Terik)</text>
    <ellipse cx="341" cy="92" rx="6" ry="22" fill="#bef264" stroke="#65a30d" stroke-width="2"/>
    <ellipse cx="353" cy="92" rx="6" ry="22" fill="#bef264" stroke="#65a30d" stroke-width="2"/>
    <text x="347" y="134" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Sel pengawal flasid (lurus)</text>
    <text x="347" y="148" text-anchor="middle" font-size="8.5" fill="#334155">Elak kehilangan air berlebihan &amp; layu</text>
  </svg>`;
}

function s1TranspirasiTumbuhan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Laluan air dari akar ke daun dan penyejatan melalui transpirasi">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">Transpirasi: Kawal Atur Air &amp; Suhu Tumbuhan</text>
    <rect x="18" y="128" width="164" height="28" rx="6" fill="#fef3c7" stroke="#b45309"/>
    <text x="100" y="146" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">Akar serap air &amp; mineral</text>
    <rect x="94" y="56" width="12" height="72" fill="#86efac" stroke="#15803d" stroke-width="1.5"/>
    <ellipse cx="132" cy="70" rx="28" ry="12" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
    <ellipse cx="68" cy="82" rx="26" ry="11" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
    <path d="M100 124 L100 66" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 2"/>
    <path d="M138 56 L152 40 M154 64 L172 48" stroke="#0ea5e9" stroke-width="2"/>
    <text x="164" y="42" font-size="9" font-weight="800" fill="#0369a1">Wap air tersejat</text>
    <rect x="206" y="40" width="246" height="116" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="329" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Fungsi Transpirasi Pada Tumbuhan</text>
    <text x="218" y="82" font-size="9.2" fill="#065f46">1. Menyejukkan daun ketika panas terik</text>
    <text x="218" y="102" font-size="9.2" fill="#1e3a8a">2. Menarik air &amp; garam mineral dari akar</text>
    <text x="218" y="122" font-size="9.2" fill="#92400e">3. Menyingkirkan air berlebihan</text>
    <text x="218" y="142" font-size="9.2" font-weight="700" fill="#dc2626">4. Stoma tutup bila air kurang</text>
  </svg>`;
}

function s1KepentinganHomeostasis() {
  const cols = [
    ["Suhu Optimum Enzim", "Enzim aktif pada 37 C", "#fef2f2", "#991b1b", 18],
    ["Keseimbangan Air", "Elak sel pecah/kecut", "#ecfeff", "#155e75", 168],
    ["Kelangsungan Hidup", "Tahan cuaca berubah", "#ecfdf5", "#065f46", 318]
  ];
  const cards = cols.map(([t, d, bg, fg, x]) =>
    `<rect x="${x}" y="42" width="134" height="72" rx="9" fill="${bg}" stroke="${fg}" stroke-width="1.6"/>
     <text x="${x + 67}" y="72" text-anchor="middle" font-size="10" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 67}" y="94" text-anchor="middle" font-size="9" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kepentingan homeostasis kepada manusia dan organisma hidup">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Mengapa Homeostasis Wajib Untuk Semua Hidupan?</text>
    ${cards}
    <rect x="24" y="126" width="422" height="32" rx="8" fill="#fffbeb" stroke="#d97706"/>
    <text x="235" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Jika gagal: Strok haba (terlalu panas) atau Hipotermia (terlalu sejuk) boleh membawa maut</text>
  </svg>`;
}

export const DIAGRAMS_S1_B03 = {
  "s1-b03-suap-balik": s1SuapBalik,
  "s1-b03-kawal-suhu": s1KawalSuhu,
  "s1-b03-kawal-air": s1KawalAir,
  "s1-b03-stoma-tumbuhan": s1StomaTumbuhan,
  "s1-b03-transpirasi-tumbuhan": s1TranspirasiTumbuhan,
  "s1-b03-kepentingan-homeostasis": s1KepentinganHomeostasis
};
