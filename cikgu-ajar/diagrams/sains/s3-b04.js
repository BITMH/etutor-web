function s3b04JenisMineral() {
  const cols = [
    ["Unsur Semula Jadi", "#fffbeb", "#d97706", "#92400e", ["Tidak bergabung unsur lain", "Emas (Au), Perak (Ag)", "Platinum (Pt), Berlian (C)", "Sifat: Tidak reaktif / lengai"]],
    ["Sebatian Semula Jadi", "#eff6ff", "#2563eb", "#1e3a8a", ["Gabungan beberapa unsur", "Oksida: Bauksit, Hematit", "Karbonat: Batu kapur (CaCO3)", "Sulfida: Galena | Silikat: Kuarza"]]
  ];
  const cards = cols.map((c, i) => {
    const x = 18 + i * 222;
    const lines = c[4].map((t, j) => `<text x="${x + 106}" y="${74 + j * 19}" text-anchor="middle" font-size="10" fill="#1e293b">${t}</text>`).join("");
    return `<rect x="${x}" y="38" width="212" height="118" rx="9" fill="${c[1]}" stroke="${c[2]}" stroke-width="1.6"/>
      <text x="${x + 106}" y="55" text-anchor="middle" font-size="11" font-weight="800" fill="${c[3]}">${c[0]}</text>${lines}`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pengelasan mineral kerak bumi kepada unsur semula jadi dan sebatian semula jadi">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Mineral Kerak Bumi: Unsur vs Sebatian Semula Jadi</text>
    ${cards}
  </svg>`;
}

function s3b04UjianMineral() {
  const rows = [
    ["1. Karbonat + Asid HCl", "Membebaskan gas CO2 + garam + air", "Air kapur menjadi KERUH", "#eff6ff", "#2563eb", "#1e3a8a"],
    ["2. Pemanasan Karbonat", "CaCO3 -> CaO + CO2 (terurai oleh haba)", "Air kapur menjadi KERUH", "#ecfdf5", "#059669", "#065f46"],
    ["3. Silikat (Kuarza)", "Sebatian sangat stabil (SiO2)", "TIADA kesan haba atau asid", "#fff1f2", "#e11d48", "#9f1239"]
  ];
  const cards = rows.map((r, i) => {
    const y = 37 + i * 43;
    return `<rect x="18" y="${y}" width="434" height="36" rx="8" fill="${r[3]}" stroke="${r[4]}" stroke-width="1.4"/>
      <text x="28" y="${y + 15}" font-size="10.5" font-weight="800" fill="${r[5]}">${r[0]}</text>
      <text x="28" y="${y + 29}" font-size="9.5" fill="#334155">${r[1]}</text>
      <text x="442" y="${y + 22}" text-anchor="end" font-size="9.5" font-weight="700" fill="${r[5]}">${r[2]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Ujian asid dan haba ke atas mineral karbonat dan silikat">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Ujian Sifat Kimia Mineral: Karbonat vs Silikat</text>
    ${cards}
  </svg>`;
}

function s3b04RadasOksigen() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Susunan radas tindak balas logam dengan oksigen menggunakan kalium manganat tujuh">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">Radas Tindak Balas Logam Dengan Oksigen</text>
    <rect x="34" y="54" width="286" height="44" rx="18" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <ellipse cx="78" cy="84" rx="22" ry="7" fill="#7e22ce"/>
    <rect x="134" y="57" width="22" height="38" fill="#cbd5e1" stroke="#64748b" stroke-dasharray="3 2"/>
    <ellipse cx="222" cy="84" rx="26" ry="7" fill="#64748b"/>
    <polygon points="72,118 78,100 84,118" fill="#f97316"/>
    <polygon points="214,118 222,96 230,118" fill="#ef4444"/>
    <text x="78" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6b21a8">KMnO4 (Bekal O2)</text>
    <text x="145" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Wul kaca</text>
    <text x="224" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">Serbuk Logam</text>
    <text x="78" y="132" text-anchor="middle" font-size="9" fill="#ea580c">Panaskan</text>
    <text x="222" y="132" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Panaskan dulu</text>
    <rect x="334" y="42" width="120" height="114" rx="9" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
    <text x="394" y="59" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Peranan Bahan</text>
    <text x="342" y="77" font-size="9" fill="#334155">1. KMnO4: Bebas gas O2</text>
    <text x="342" y="95" font-size="9" fill="#334155">2. Wul kaca: Elak KMnO4</text>
    <text x="342" y="109" font-size="9" fill="#334155">   bercampur dgn logam</text>
    <text x="342" y="128" font-size="9" fill="#334155">3. Panaskan logam dulu,</text>
    <text x="342" y="142" font-size="9" fill="#334155">   baru panaskan KMnO4</text>
    <text x="176" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Nyalaan lebih terang dan cergas = Logam lebih reaktif</text>
  </svg>`;
}

function s3b04SiriKereaktifan() {
  const metals = [
    ["K", "#dc2626"], ["Na", "#dc2626"], ["Ca", "#ea580c"], ["Mg", "#d97706"], ["Al", "#ca8a04"],
    ["[C]", "#0f172a"], ["Zn", "#059669"], ["[H]", "#2563eb"], ["Fe", "#0284c7"],
    ["Sn", "#4f46e5"], ["Pb", "#6366f1"], ["Cu", "#7c3aed"], ["Hg", "#9333ea"], ["Ag", "#64748b"], ["Au", "#475569"]
  ];
  const pills = metals.map((m, i) => {
    const x = 18 + i * 29;
    const isRef = m[0].startsWith("[");
    return `<rect x="${x}" y="52" width="26" height="34" rx="5" fill="${isRef ? m[1] : "#f8fafc"}" stroke="${m[1]}" stroke-width="1.6"/>
      <text x="${x + 13}" y="73" text-anchor="middle" font-size="10" font-weight="800" fill="${isRef ? "#fff" : m[1]}">${m[0]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Siri Kereaktifan Logam bersama kedudukan Karbon dan Hidrogen">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Siri Kereaktifan Logam (Sangat Reaktif -&gt; Kurang Reaktif)</text>
    <line x1="22" y1="41" x2="446" y2="41" stroke="#dc2626" stroke-width="2"/>
    <text x="22" y="36" font-size="9" font-weight="700" fill="#dc2626">PALING REAKTIF</text>
    <text x="448" y="36" text-anchor="end" font-size="9" font-weight="700" fill="#475569">PALING KURANG REAKTIF</text>
    ${pills}
    <rect x="18" y="98" width="212" height="58" rx="8" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.4"/>
    <text x="124" y="115" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">Kedudukan Karbon [C]</text>
    <text x="124" y="131" text-anchor="middle" font-size="9.5" fill="#334155">Antara Aluminium (Al) &amp; Zink (Zn)</text>
    <text x="124" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">C dapat ekstrak oksida Zn ke bawah</text>
    <rect x="240" y="98" width="212" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
    <text x="346" y="115" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Kedudukan Hidrogen [H]</text>
    <text x="346" y="131" text-anchor="middle" font-size="9.5" fill="#334155">Antara Zink (Zn) &amp; Ferum (Fe)</text>
    <text x="346" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">H dapat ekstrak oksida Fe ke bawah</text>
  </svg>`;
}

function s3b04RelauBagas() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Keratan rentas relau bagas bagi pengekstrakan bijih besi menggunakan kok dan batu kapur">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">Relau Bagas: Pengekstrakan Bijih Besi (Hematit)</text>
    <polygon points="105,36 175,36 196,125 182,158 98,158 84,125" fill="#fff7ed" stroke="#9a3412" stroke-width="2"/>
    <rect x="99" y="128" width="82" height="12" fill="#cbd5e1"/>
    <rect x="99" y="140" width="82" height="17" fill="#dc2626"/>
    <text x="140" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#7c2d12">Bijih + Kok + Batu kapur</text>
    <line x1="140" y1="25" x2="140" y2="41" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="60" y1="115" x2="94" y2="115" stroke="#ea580c" stroke-width="2.2"/>
    <text x="48" y="111" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ea580c">Udara panas</text>
    <line x1="186" y1="115" x2="218" y2="115" stroke="#ea580c" stroke-width="2.2"/>
    <text x="140" y="137" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">Sanga (atas)</text>
    <text x="140" y="152" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Besi lebur</text>
    <rect x="234" y="34" width="220" height="126" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="244" y="52" font-size="10" font-weight="800" fill="#1e3a8a">Tindak Balas Utama Dalam Relau:</text>
    <text x="244" y="70" font-size="9.5" fill="#0f172a">1. Kok (C) + O2 -&gt; CO2 / CO (haba)</text>
    <text x="244" y="88" font-size="9.5" fill="#0f172a">2. Oksida besi + C -&gt; Besi + CO2</text>
    <text x="244" y="106" font-size="9.5" fill="#0f172a">3. Batu kapur (CaCO3) -&gt; CaO + CO2</text>
    <text x="244" y="124" font-size="9.5" fill="#0f172a">4. CaO + SiO2 (pasir) -&gt; Sanga (CaSiO3)</text>
    <text x="244" y="146" font-size="9" font-weight="700" fill="#dc2626">Sanga kurang tumpat, terapung atas besi</text>
  </svg>`;
}

function s3b04KaedahEkstrak() {
  const boxes = [
    ["Atas Karbon (K, Na, Ca, Mg, Al)", "Elektrolisis Sebatian Lebur", "Ikatan oksida sangat kuat; karbon gagal", "#fff1f2", "#e11d48", "#9f1239"],
    ["Bawah Karbon (Zn, Fe, Sn, Pb, Cu)", "Penurunan Oleh Karbon (Relau)", "Karbon lebih reaktif menyingkir oksigen", "#ecfdf5", "#059669", "#065f46"],
    ["Kesan Perlombongan Tidak Terancang", "Hakisan, Banjir Kilat &amp; Pencemaran", "Pemuliharaan: tanam semula &amp; kawal sisa", "#fffbeb", "#d97706", "#92400e"]
  ];
  const cards = boxes.map((b, i) => {
    const y = 37 + i * 43;
    return `<rect x="18" y="${y}" width="434" height="36" rx="8" fill="${b[3]}" stroke="${b[4]}" stroke-width="1.4"/>
      <text x="28" y="${y + 15}" font-size="10.5" font-weight="800" fill="${b[5]}">${b[0]}</text>
      <text x="28" y="${y + 29}" font-size="9.5" fill="#334155">${b[2]}</text>
      <text x="442" y="${y + 22}" text-anchor="end" font-size="9.5" font-weight="800" fill="${b[5]}">${b[1]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kaedah pengekstrakan logam mengikut Siri Kereaktifan dan kesan perlombongan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Pemetaan Kaedah Pengekstrakan &amp; Kesan Perlombongan</text>
    ${cards}
  </svg>`;
}

export const DIAGRAMS_S3_B04 = {
  "s3-b04-jenis-mineral": s3b04JenisMineral,
  "s3-b04-ujian-mineral": s3b04UjianMineral,
  "s3-b04-radas-oksigen": s3b04RadasOksigen,
  "s3-b04-siri-kereaktifan": s3b04SiriKereaktifan,
  "s3-b04-relau-bagas": s3b04RelauBagas,
  "s3-b04-kaedah-ekstrak": s3b04KaedahEkstrak
};
