function s3b05EksperimenSuhu() {
  const cols = [
    ["Eksotermik (Haba Keluar)", "#fff1f2", "#e11d48", "#9f1239", "#ef4444", 54, "Suhu NAIK", "Bekas terasa PANAS", "Cth: NaOH + air, peneutralan"],
    ["Endotermik (Haba Masuk)", "#eff6ff", "#2563eb", "#1e3a8a", "#3b82f6", 88, "Suhu TURUN", "Bekas terasa SEJUK", "Cth: NH4Cl + air, fotosintesis"]
  ];
  const cards = cols.map((c, i) => {
    const x = 18 + i * 222;
    return `<rect x="${x}" y="36" width="212" height="123" rx="9" fill="${c[1]}" stroke="${c[2]}" stroke-width="1.5"/>
      <text x="${x + 106}" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="${c[3]}">${c[0]}</text>
      <rect x="${x + 22}" y="66" width="44" height="58" rx="4" fill="#fff" stroke="#475569" stroke-width="1.5"/>
      <rect x="${x + 24}" y="94" width="40" height="28" rx="2" fill="#cbd5e1"/>
      <rect x="${x + 41}" y="60" width="6" height="48" rx="3" fill="#e2e8f0" stroke="#475569"/>
      <rect x="${x + 42}" y="${c[5] + 18}" width="4" height="${106 - (c[5] + 18)}" fill="${c[4]}"/>
      <circle cx="${x + 44}" cy="110" r="5" fill="${c[4]}"/>
      <text x="${x + 136}" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="${c[3]}">${c[6]}</text>
      <text x="${x + 136}" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">${c[7]}</text>
      <text x="${x + 106}" y="145" text-anchor="middle" font-size="9" fill="#334155">${c[8]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan bacaan termometer bagi tindak balas eksotermik dan endotermik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Eksotermik vs Endotermik: Perubahan Suhu Persekitaran</text>
    ${cards}
  </svg>`;
}

function s3b05ArasTenaga() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Gambar rajah aras tenaga bagi tindak balas eksotermik dan endotermik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Gambar Rajah Aras Tenaga</text>
    <rect x="18" y="34" width="212" height="126" rx="9" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/>
    <text x="124" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Eksotermik (Haba Dibebaskan)</text>
    <line x1="42" y1="60" x2="42" y2="146" stroke="#475569" stroke-width="1.5"/>
    <line x1="42" y1="146" x2="210" y2="146" stroke="#475569" stroke-width="1.5"/>
    <line x1="56" y1="76" x2="118" y2="76" stroke="#0f172a" stroke-width="2.4"/>
    <line x1="138" y1="126" x2="200" y2="126" stroke="#0f172a" stroke-width="2.4"/>
    <line x1="128" y1="78" x2="128" y2="122" stroke="#e11d48" stroke-width="2.2"/>
    <polygon points="123,117 133,117 128,125" fill="#e11d48"/>
    <text x="87" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Bahan Tindak Balas</text>
    <text x="169" y="139" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Hasil Tindak Balas</text>
    <text x="172" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9f1239">Haba keluar</text>
    <rect x="240" y="34" width="212" height="126" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
    <text x="346" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Endotermik (Haba Diserap)</text>
    <line x1="264" y1="60" x2="264" y2="146" stroke="#475569" stroke-width="1.5"/>
    <line x1="264" y1="146" x2="432" y2="146" stroke="#475569" stroke-width="1.5"/>
    <line x1="278" y1="126" x2="340" y2="126" stroke="#0f172a" stroke-width="2.4"/>
    <line x1="360" y1="76" x2="422" y2="76" stroke="#0f172a" stroke-width="2.4"/>
    <line x1="350" y1="124" x2="350" y2="80" stroke="#2563eb" stroke-width="2.2"/>
    <polygon points="345,85 355,85 350,77" fill="#2563eb"/>
    <text x="309" y="139" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Bahan Tindak Balas</text>
    <text x="391" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Hasil Tindak Balas</text>
    <text x="302" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e3a8a">Haba masuk</text>
  </svg>`;
}

function s3b05PekPanasSejuk() {
  const packs = [
    ["Pek Panas Segera (Eksotermik)", "#fff7ed", "#ea580c", "#9a3412", ["Bahan: Kalsium klorida kontang", "atau serbuk besi + oksigen", "Tindak balas bebas haba keluar", "Guna: Kekejangan otot / cuaca sejuk"]],
    ["Pek Sejuk Segera (Endotermik)", "#f0f9ff", "#0284c7", "#075985", ["Bahan: Ammonium nitrat + beg air", "Picit beg air untuk melarutkan garam", "Tindak balas serap haba dari kulit", "Guna: Demam tinggi / bengkak sukan"]]
  ];
  const cards = packs.map((p, i) => {
    const x = 18 + i * 222;
    const lines = p[4].map((t, j) => `<text x="${x + 106}" y="${76 + j * 19}" text-anchor="middle" font-size="9.5" fill="#1e293b">${t}</text>`).join("");
    return `<rect x="${x}" y="38" width="212" height="118" rx="9" fill="${p[1]}" stroke="${p[2]}" stroke-width="1.6"/>
      <text x="${x + 106}" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="${p[3]}">${p[0]}</text>${lines}`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Mekanisme pek panas eksotermik dan pek sejuk endotermik dalam kecemasan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Aplikasi Kecemasan: Pek Panas vs Pek Sejuk Segera</text>
    ${cards}
  </svg>`;
}

function s3b05AplikasiHarian() {
  const items = [
    ["Tin Pemanas Kendiri (Ekso)", "CaO + air membebas haba memanaskan sup", "#fff1f2", "#e11d48", "#9f1239"],
    ["Penyejuk Minuman (Endo)", "Pelarutan garam menyerap haba minuman", "#eff6ff", "#2563eb", "#1e3a8a"],
    ["Respirasi &amp; Pembakaran (Ekso)", "Membekal haba badan dan tenaga enjin", "#fffbeb", "#d97706", "#92400e"],
    ["Fotosintesis &amp; Memasak (Endo)", "Menyerap tenaga cahaya atau haba dapur", "#ecfdf5", "#059669", "#065f46"]
  ];
  const cards = items.map((b, i) => {
    const x = 18 + (i % 2) * 222;
    const y = i < 2 ? 38 : 101;
    return `<rect x="${x}" y="${y}" width="212" height="56" rx="9" fill="${b[2]}" stroke="${b[3]}" stroke-width="1.4"/>
      <text x="${x + 106}" y="${y + 21}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${b[4]}">${b[0]}</text>
      <text x="${x + 106}" y="${y + 40}" text-anchor="middle" font-size="9" fill="#334155">${b[1]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aplikasi tindak balas eksotermik dan endotermik dalam kehidupan dan teknologi makanan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">Aplikasi Termokimia Dalam Kehidupan Harian</text>
    ${cards}
  </svg>`;
}

export const DIAGRAMS_S3_B05 = {
  "s3-b05-eksperimen-suhu": s3b05EksperimenSuhu,
  "s3-b05-aras-tenaga": s3b05ArasTenaga,
  "s3-b05-pek-panas-sejuk": s3b05PekPanasSejuk,
  "s3-b05-aplikasi-harian": s3b05AplikasiHarian
};
