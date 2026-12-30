function k4B07UkurPerubahan() {
  const rows = [
    ["1. Mendakan (AgCl / S)", "Masa tanda 'X' hilang", "#eff6ff", 16, 36],
    ["2. Jisim CaCO3 + asid", "Penimbang elektronik (berkurang)", "#ecfdf5", 16, 76],
    ["3. Isi padu gas H2 / CO2", "Buret terbalik / picagari gas", "#fef3c7", 16, 116],
    ["4. Tekanan gas tertutup", "Tolok tekanan (2SO2+O2-&gt;2SO3)", "#f3e8ff", 242, 36],
    ["5. Kekonduksian elektrik", "Ammeter (kepekatan ion)", "#fee2e2", 242, 76],
    ["6. Nilai pH larutan", "Meter pH (H+ + OH- -&gt; H2O)", "#e0f2fe", 242, 116]
  ].map(([t, d, bg, x, y]) =>
    `<rect x="${x}" y="${y}" width="212" height="32" rx="6" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 10}" y="${y + 13}" font-size="8.4" font-weight="800" fill="#1e3a8a">${t}</text>
     <text x="${x + 10}" y="${y + 26}" font-size="7.7" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Enam perubahan kuantiti bahan atau hasil yang boleh diukur untuk menentukan kadar tindak balas">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">6 Perubahan Boleh Diukur (Aktiviti 7.1 &amp; Lensa Kimia)</text>
    ${rows}
    <text x="235" y="162" text-anchor="middle" font-size="7.9" font-weight="700" fill="#991b1b">Kadar = Perubahan kuantiti / Masa | Unit: g s^-1, cm^3 s^-1, mol dm^-3 s^-1 (atau min^-1)</text>
  </svg>`;
}

function k4B07KadarPurata() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus pengiraan kadar purata keseluruhan, dalam masa awal dan dalam sesuatu selang masa">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">3 Jenis Pengiraan Kadar Purata Tindak Balas</text>
    <rect x="16" y="34" width="212" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="49" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">1. Kadar Purata Keseluruhan</text>
    <text x="24" y="65" font-size="8" fill="#0f172a">= V_maksimum / masa mula mendatar</text>
    <text x="24" y="80" font-size="7.7" fill="#1d4ed8">Cth: 70.0 cm^3 / 7.0 min = 10.00 cm^3/min</text>
    <rect x="242" y="34" width="212" height="58" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="348" y="49" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">2. Dalam t1 Minit Pertama</text>
    <text x="250" y="65" font-size="8" fill="#0f172a">= V pada t1 / t1</text>
    <text x="250" y="80" font-size="7.7" fill="#047857">Baca isi padu terkumpul dr 0 hingga t1</text>
    <rect x="16" y="100" width="438" height="60" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="235" y="116" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">3. Dalam Selang Masa t1 hingga t2 (cth. Dalam Minit Kelima = 4.0 ke 5.0 min)</text>
    <text x="235" y="132" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0f172a">Kadar = (V2 - V1) / (t2 - t1)  =  (63.0 - 58.0) / (5.0 - 4.0)  =  5.00 cm^3 min^-1</text>
    <text x="235" y="149" text-anchor="middle" font-size="7.8" fill="#991b1b">Perangkap SPM: Ambil masa henti pada titik PERTAMA lengkung mendatar (bukan masa terakhir jadual)</text>
  </svg>`;
}

function k4B07KecerunanTangen() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf isi padu gas melawan masa menunjukkan tangen dan segi tiga besar untuk kadar pada masa tertentu">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Kadar pada Masa t: Kaedah Kecerunan Tangen (Rajah 7.9)</text>
    <line x1="42" y1="36" x2="42" y2="146" stroke="#334155" stroke-width="1.5"/>
    <line x1="42" y1="146" x2="230" y2="146" stroke="#334155" stroke-width="1.5"/>
    <path d="M 42,146 Q 76,54 166,48 L 222,48" fill="none" stroke="#2563eb" stroke-width="2.4"/>
    <line x1="56" y1="126" x2="174" y2="42" stroke="#dc2626" stroke-width="1.8"/>
    <polygon points="74,113 158,113 158,53" fill="#fee2e2" fill-opacity="0.65" stroke="#dc2626" stroke-dasharray="3 2"/>
    <circle cx="96" cy="98" r="3.5" fill="#0f172a"/>
    <text x="24" y="44" font-size="7.5" font-weight="700" fill="#334155">V</text>
    <text x="226" y="158" font-size="7.5" font-weight="700" fill="#334155">Masa (t)</text>
    <text x="120" y="125" font-size="7.5" font-weight="700" fill="#991b1b">dV / dt</text>
    <rect x="244" y="34" width="210" height="126" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="349" y="51" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">3 Langkah Wajib Graf Tangen</text>
    <text x="254" y="69" font-size="7.9" fill="#0f172a">1. Lukis tangen menyentuh 1 titik</text>
    <text x="262" y="81" font-size="7.6" fill="#475569">lengkung tepat pada masa t</text>
    <text x="254" y="99" font-size="7.9" fill="#0f172a">2. Bina segi tiga bersudut tegak</text>
    <text x="262" y="111" font-size="7.6" fill="#475569">BESAR supaya ralat bacaan minimum</text>
    <text x="254" y="129" font-size="7.9" fill="#0f172a">3. Kira kecerunan dV / dt</text>
    <text x="254" y="148" font-size="7.6" font-weight="700" fill="#b91c1c">t = 0 paling curam -&gt; berkurang hingga 0</text>
  </svg>`;
}

function k4B07SaizKepekatanSuhu() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Eksperimen 7.1 saiz pepejal, Eksperimen 7.2 kepekatan, Eksperimen 7.3 suhu dan faktor tekanan gas">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Faktor Saiz, Kepekatan, Suhu &amp; Tekanan (Eksp. 7.1-7.3)</text>
    <rect x="16" y="34" width="212" height="62" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="49" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e3a8a">Eksp. 7.1: Saiz Pepejal (CaCO3 + HCl)</text>
    <text x="24" y="64" font-size="7.7" fill="#0f172a">Ketulan kecil -&gt; jumlah luas permukaan besar</text>
    <text x="24" y="77" font-size="7.7" fill="#0f172a">Lengkung lebih curam &amp; tamat lebih awal</text>
    <text x="24" y="90" font-size="7.6" font-weight="700" fill="#1d4ed8">Isi padu maksimum CO2 SAMA (mol tetap)</text>
    <rect x="242" y="34" width="212" height="62" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="348" y="49" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">Eksp. 7.2 &amp; 7.3: Na2S2O3 + H2SO4</text>
    <text x="250" y="64" font-size="7.7" fill="#0f172a">Mendakan kuning SULFUR (S) kabur tanda 'X'</text>
    <text x="250" y="77" font-size="7.7" fill="#0f172a">Kepekatan naik (M1V1=M2V2) / Suhu naik</text>
    <text x="250" y="90" font-size="7.6" font-weight="700" fill="#b45309">Graf 1/masa (kadar) menaik curam</text>
    <rect x="16" y="104" width="438" height="56" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="120" text-anchor="middle" font-size="8.8" font-weight="800" fill="#065f46">Faktor Tekanan Gas &amp; Tip Pembolehubah SPM</text>
    <text x="235" y="135" text-anchor="middle" font-size="7.8" fill="#0f172a">Tekanan tinggi memampat gas -&gt; kepekatan gas naik (TIDAK kesan pepejal/cecair)</text>
    <text x="235" y="149" text-anchor="middle" font-size="7.8" font-weight="700" fill="#991b1b">Wajib lihat tanda 'X' tegak dari atas kelalang kon &amp; dimalarkan saiz kelalang</text>
  </svg>`;
}

function k4B07MangkinPembolehubah() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Eksperimen 7.4 kesan mangkin MnO2 pada penguraian H2O2 dan kawalan isi padu asid berlebihan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Mangkin (Eksp. 7.4: 2H2O2 -&gt; 2H2O + O2) &amp; Kawalan Asid</text>
    <rect x="16" y="34" width="214" height="72" rx="8" fill="#f3e8ff" stroke="#8b5cf6"/>
    <text x="123" y="50" text-anchor="middle" font-size="8.8" font-weight="800" fill="#5b21b6">3 Sifat Mutlak Mangkin (MnO2)</text>
    <text x="24" y="66" font-size="7.8" fill="#0f172a">1. Mempercepat kadar tindak balas</text>
    <text x="24" y="80" font-size="7.8" fill="#0f172a">2. Jisim &amp; sifat kimia KEKAL SAMA</text>
    <text x="24" y="94" font-size="7.8" fill="#0f172a">3. Jumlah hasil maksimum TIDAK ubah</text>
    <rect x="240" y="34" width="214" height="72" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="347" y="50" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e3a8a">Aktiviti 7.4 (Keberkesanan Mangkin)</text>
    <text x="248" y="66" font-size="7.8" fill="#0f172a">MnO2: 100 cm^3 O2 dalam 40 s (terpantas)</text>
    <text x="248" y="80" font-size="7.8" fill="#0f172a">Serbuk Fe: 60 cm^3 | CuO: 31 cm^3 (60 s)</text>
    <text x="248" y="94" font-size="7.8" fill="#1d4ed8">CuSO4 memangkinkan Zn + H2SO4</text>
    <rect x="16" y="114" width="438" height="46" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="235" y="131" text-anchor="middle" font-size="8.6" font-weight="800" fill="#991b1b">Perangkap Isi Padu Asid Berlebihan (Contoh 2 &amp; 3)</text>
    <text x="235" y="147" text-anchor="middle" font-size="7.9" fill="#0f172a">Ganda isi padu asid berlebihan (50 -&gt; 100 cm^3) pada M &amp; suhu sama TIDAK ubah kadar awal!</text>
  </svg>`;
}

function k4B07AplikasiIndustri() {
  const proc = [
    ["Proses Haber (NH3)", "N2 + 3H2 &lt;=&gt; 2NH3", "Mangkin: Serbuk Fe", "450-550 C | 200 atm", "#eff6ff", "#1e3a8a", 16],
    ["Proses Ostwald (HNO3)", "4NH3 + 5O2 -&gt; 4NO...", "Mangkin: Platinum (Pt)", "850 C | 5 atm", "#ecfdf5", "#065f46", 164],
    ["Proses Sentuh (H2SO4)", "2SO2 + O2 &lt;=&gt; 2SO3", "Mangkin: V2O5", "450 C | 1 atm", "#fef3c7", "#92400e", 312]
  ].map(([t, eq, m, c, bg, fg, x]) =>
    `<rect x="${x}" y="34" width="142" height="74" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 71}" y="50" text-anchor="middle" font-size="8.6" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 71}" y="66" text-anchor="middle" font-size="7.7" font-weight="700" fill="#0f172a">${eq}</text>
     <text x="${x + 71}" y="82" text-anchor="middle" font-size="7.7" fill="#334155">${m}</text>
     <text x="${x + 71}" y="98" text-anchor="middle" font-size="7.6" font-weight="700" fill="${fg}">${c}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga proses industri kimia Haber, Ostwald dan Sentuh serta aplikasi faktor kadar harian">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">3 Proses Industri Utama &amp; Aplikasi Kadar Harian</text>
    ${proc}
    <rect x="16" y="116" width="438" height="44" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="235" y="132" text-anchor="middle" font-size="8.3" font-weight="800" fill="#1e3a8a">Aplikasi Harian 4 Faktor</text>
    <text x="235" y="147" text-anchor="middle" font-size="7.7" fill="#334155">Kunyah antasid (saiz) | Peti sejuk &amp; periuk tekanan (suhu) | Penukar bermangkin &amp; enzim 37 C</text>
  </svg>`;
}

function k4B07PerlanggaranProfil() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Gambar rajah profil tenaga eksotermik dan endotermik menunjukkan tenaga pengaktifan Ea tanpa mangkin dan Ea prime dengan mangkin">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Teori Perlanggaran &amp; Profil Tenaga (Ea vs Ea' Mangkin)</text>
    <line x1="36" y1="36" x2="36" y2="148" stroke="#334155" stroke-width="1.5"/>
    <line x1="36" y1="148" x2="224" y2="148" stroke="#334155" stroke-width="1.5"/>
    <line x1="42" y1="84" x2="78" y2="84" stroke="#1e3a8a" stroke-width="2"/>
    <line x1="168" y1="126" x2="214" y2="126" stroke="#1e3a8a" stroke-width="2"/>
    <path d="M 78,84 Q 120,24 168,126" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <path d="M 78,84 Q 120,52 168,126" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="58" y="78" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e3a8a">Bahan</text>
    <text x="191" y="120" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e3a8a">Hasil</text>
    <text x="122" y="42" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">Ea (Asal)</text>
    <text x="122" y="68" text-anchor="middle" font-size="7.8" font-weight="800" fill="#16a34a">Ea' (Mangkin)</text>
    <text x="190" y="102" text-anchor="middle" font-size="7.5" font-weight="700" fill="#7c2d12">dH &lt; 0 (Ekso)</text>
    <rect x="238" y="34" width="216" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="346" y="51" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">2 Syarat Perlanggaran Berkesan</text>
    <text x="248" y="69" font-size="7.9" fill="#0f172a">1. Tenaga &gt;= Tenaga Pengaktifan (Ea)</text>
    <text x="248" y="84" font-size="7.9" fill="#0f172a">2. Orientasi perlanggaran yang betul</text>
    <line x1="248" y1="94" x2="444" y2="94" stroke="#93c5fd"/>
    <text x="248" y="110" font-size="7.8" font-weight="700" fill="#065f46">Kesan Mangkin (Rajah 7.26):</text>
    <text x="248" y="124" font-size="7.7" fill="#334155">Sedia lintasan alternatif dgn Ea' &lt; Ea.</text>
    <text x="248" y="138" font-size="7.7" fill="#991b1b">Paras bahan, hasil &amp; dH TIDAK berubah!</text>
  </svg>`;
}

function k4B07Skema4Langkah() {
  const steps = [
    ["Poin 1: Sebab Khusus", "Kepekatan/Tekanan: zarah/unit isi padu naik | Saiz kecil: luas permukaan naik | Suhu: tenaga kinetik naik | Mangkin: Ea' turun", "#eff6ff", "#1e3a8a", 34],
    ["Poin 2: Peluang Berlanggar", "Frekuensi perlanggaran antara zarah bertambah (atau lebih banyak zarah capai >= Ea / Ea')", "#ecfdf5", "#065f46", 68],
    ["Poin 3: Perlanggaran Berkesan", "Frekuensi perlanggaran BERKESAN antara zarah bertambah", "#fef3c7", "#92400e", 102],
    ["Poin 4: Kesimpulan Kadar", "Kadar tindak balas bertambah", "#f3e8ff", "#6b21a8", 136]
  ].map(([t, d, bg, fg, y]) =>
    `<rect x="16" y="${y}" width="438" height="28" rx="6" fill="${bg}" stroke="#cbd5e1"/>
     <text x="24" y="${y + 12}" font-size="8.2" font-weight="800" fill="${fg}">${t}</text>
     <text x="24" y="${y + 23}" font-size="7.3" fill="#0f172a">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Skema jawapan empat langkah Kertas 2 SPM teori perlanggaran bagi kesemua lima faktor">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Skema Jawapan 4-Langkah Kertas 2 SPM (Teori Perlanggaran)</text>
    ${steps}
  </svg>`;
}

export const DIAGRAMS_K4_B07 = {
  "k4-b07-ukur-perubahan": k4B07UkurPerubahan,
  "k4-b07-kadar-purata": k4B07KadarPurata,
  "k4-b07-kecerunan-tangen": k4B07KecerunanTangen,
  "k4-b07-saiz-kepekatan-suhu": k4B07SaizKepekatanSuhu,
  "k4-b07-mangkin-pembolehubah": k4B07MangkinPembolehubah,
  "k4-b07-aplikasi-industri": k4B07AplikasiIndustri,
  "k4-b07-perlanggaran-profil": k4B07PerlanggaranProfil,
  "k4-b07-skema-4langkah": k4B07Skema4Langkah
};
