function k5B02KelasKarbon() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Carta pengelasan sebatian karbon kepada organik dan tak organik serta hidrokarbon tepu dan tak tepu">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Pengelasan Sebatian Karbon (Organik vs Tak Organik)</text>
    <rect x="165" y="32" width="140" height="22" rx="6" fill="#0f172a"/>
    <text x="235" y="46" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">SEBATIAN KARBON</text>
    <line x1="165" y1="43" x2="115" y2="68" stroke="#64748b" stroke-width="1.5"/>
    <line x1="305" y1="43" x2="380" y2="68" stroke="#64748b" stroke-width="1.5"/>
    <rect x="16" y="68" width="276" height="24" rx="6" fill="#dbeafe" stroke="#2563eb"/>
    <text x="154" y="83" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e3a8a">Sebatian Organik (Sumber Benda Hidup)</text>
    <rect x="306" y="68" width="148" height="90" rx="8" fill="#fee2e2" stroke="#dc2626"/>
    <text x="380" y="86" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">Tak Organik (Bukan Hidup)</text>
    <text x="380" y="106" text-anchor="middle" font-size="8" fill="#334155">Oksida karbon: CO, CO2</text>
    <text x="380" y="122" text-anchor="middle" font-size="8" fill="#334155">Garam karbonat: CaCO3,</text>
    <text x="380" y="135" text-anchor="middle" font-size="8" fill="#334155">PbCO3, Na2CO3</text>
    <text x="380" y="150" text-anchor="middle" font-size="7.5" font-weight="700" fill="#b91c1c">Bukan hidrokarbon!</text>
    <rect x="16" y="102" width="134" height="56" rx="7" fill="#dcfce7" stroke="#16a34a"/>
    <text x="83" y="118" text-anchor="middle" font-size="8.5" font-weight="800" fill="#166534">Hidrokarbon (C &amp; H)</text>
    <text x="83" y="134" text-anchor="middle" font-size="7.6" fill="#0f172a">Tepu: C-C (Alkana)</text>
    <text x="83" y="149" text-anchor="middle" font-size="7.6" fill="#0f172a">Tak tepu: C=C / C=-C</text>
    <rect x="158" y="102" width="134" height="56" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="225" y="118" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">Bukan Hidrokarbon</text>
    <text x="225" y="134" text-anchor="middle" font-size="7.6" fill="#0f172a">Ada C, H + O / N / P / Hal</text>
    <text x="225" y="149" text-anchor="middle" font-size="7.6" fill="#0f172a">Alkohol, Asid, Ester</text>
  </svg>`;
}

function k5B02MenaraPetroleum() {
  const tiers = [
    ["Gas Petroleum (C1-C4)", "&lt; 40 C", "Gas memasak LPG", "#e0f2fe", 34],
    ["Petrol (C5-C9)", "40 - 75 C", "Bahan api kereta", "#dcfce7", 54],
    ["Nafta &amp; Kerosin", "75 - 250 C", "Plastik &amp; bahan api jet", "#fef9c3", 74],
    ["Diesel &amp; Pelincir", "250 - 350 C", "Lori, bas &amp; enjin", "#fed7aa", 94],
    ["Bitumen (&gt; C70)", "&gt; 500 C", "Menurap jalan raya", "#e2e8f0", 114]
  ].map(([n, t, u, bg, y]) =>
    `<rect x="18" y="${y}" width="268" height="18" rx="4" fill="${bg}" stroke="#cbd5e1"/>
     <text x="25" y="${y + 12}" font-size="8" font-weight="800" fill="#0f172a">${n}</text>
     <text x="156" y="${y + 12}" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1d4ed8">${t}</text>
     <text x="280" y="${y + 12}" text-anchor="end" font-size="7.5" fill="#334155">${u}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Menara penyulingan berperingkat petroleum dan proses peretakan bermangkin Al2O3 dan SiO2">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Penyulingan Berperingkat Petroleum &amp; Peretakan</text>
    ${tiers}
    <text x="152" y="148" text-anchor="middle" font-size="7.6" font-weight="700" fill="#991b1b">Ke bawah: Saiz molekul naik, van der Waals kuat, lebih likat &amp; berjelaga</text>
    <rect x="296" y="34" width="158" height="124" rx="8" fill="#faf5ff" stroke="#8b5cf6"/>
    <text x="375" y="52" text-anchor="middle" font-size="9" font-weight="800" fill="#5b21b6">Proses Peretakan</text>
    <text x="375" y="70" text-anchor="middle" font-size="7.8" fill="#0f172a">Pecahkan rantai panjang</text>
    <text x="375" y="83" text-anchor="middle" font-size="7.8" fill="#0f172a">-&gt; Alkana + Alkena pendek</text>
    <rect x="306" y="94" width="138" height="32" rx="5" fill="#fff" stroke="#ddd6fe"/>
    <text x="375" y="108" text-anchor="middle" font-size="7.8" font-weight="800" fill="#6d28d9">Mangkin: Al2O3 &amp; SiO2</text>
    <text x="375" y="120" text-anchor="middle" font-size="7.4" fill="#334155">Suhu tinggi (~600 C)</text>
    <text x="375" y="146" text-anchor="middle" font-size="7.4" font-weight="700" fill="#5b21b6">Atasi bekalan petrol &amp; etena</text>
  </svg>`;
}

function k5B02EnamSiriHomolog() {
  const rows = [
    ["Alkana", "CnH2n+2 (n>=1)", "Ikatan tunggal C-C", "Tepu", "#eff6ff"],
    ["Alkena", "CnH2n (n>=2)", "Ikatan ganda dua C=C", "Tak tepu", "#ecfdf5"],
    ["Alkuna", "CnH2n-2 (n>=2)", "Ikatan ganda tiga C=-C", "Tak tepu", "#f0fdf4"],
    ["Alkohol", "CnH2n+1OH (n>=1)", "Hidroksil (-OH)", "Neutral", "#fef3c7"],
    ["Asid Karboksilik", "CnH2n+1COOH (n>=0)", "Karboksil (-COOH)", "Asid lemah", "#fee2e2"],
    ["Ester", "CmH2m+1COOCnH2n+1", "Karboksilat (-COO-)", "Bau buah", "#faf5ff"]
  ].map(([s, f, k, c, bg], i) => {
    const y = 36 + i * 21;
    return `<rect x="14" y="${y}" width="442" height="18" rx="4" fill="${bg}"/>
      <text x="22" y="${y + 12}" font-size="8.2" font-weight="800" fill="#1e3a8a">${s}</text>
      <text x="130" y="${y + 12}" font-size="8" font-weight="700" fill="#0f172a">${f}</text>
      <text x="275" y="${y + 12}" font-size="8" fill="#334155">${k}</text>
      <text x="448" y="${y + 12}" text-anchor="end" font-size="7.8" font-weight="700" fill="#991b1b">${c}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual enam siri homolog bersama formula am dan kumpulan berfungsi masing-masing">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">6 Siri Homolog KSSM (Beza -CH2-, JMR = 14 setiap langkah)</text>
    ${rows}
  </svg>`;
}

function k5B02HeksanaVsHeksena() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan ujian kimia membezakan heksana dengan heksena">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Eksperimen Wajib: Heksana (C6H14) vs Heksena (C6H12)</text>
    <rect x="16" y="34" width="212" height="126" rx="8" fill="#f1f5f9" stroke="#64748b"/>
    <text x="122" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">Heksana, C6H14 (Alkana Tepu)</text>
    <text x="26" y="72" font-size="8" fill="#0f172a">1. % Karbon = (72/86)x100 = 83.72%</text>
    <text x="26" y="88" font-size="8" fill="#0f172a">   Nyalaan kurang jelaga</text>
    <text x="26" y="108" font-size="8" font-weight="700" fill="#991b1b">2. Air bromin: TIADA PERUBAHAN</text>
    <text x="26" y="124" font-size="8" font-weight="700" fill="#991b1b">3. KMnO4 berasid: KEKAL UNGU</text>
    <text x="26" y="144" font-size="7.8" fill="#475569">4. Hanya bertindak balas dgn Cl2 + UV</text>
    <rect x="242" y="34" width="212" height="126" rx="8" fill="#ecfdf5" stroke="#16a34a"/>
    <text x="348" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">Heksena, C6H12 (Alkena Tak Tepu)</text>
    <text x="252" y="72" font-size="8" fill="#0f172a">1. % Karbon = (72/84)x100 = 85.71%</text>
    <text x="252" y="88" font-size="8" font-weight="700" fill="#065f46">   Nyalaan SANGAT BERJELAGA</text>
    <text x="252" y="108" font-size="8" font-weight="800" fill="#15803d">2. Air bromin: Perang -&gt; TANPA WARNA</text>
    <text x="252" y="124" font-size="8" font-weight="800" fill="#15803d">3. KMnO4 berasid: Ungu -&gt; TANPA WARNA</text>
    <text x="252" y="144" font-size="7.8" fill="#065f46">4. Penambahan berlaku pada ikatan C=C</text>
  </svg>`;
}

function k5B02TindakBalasAlkena() {
  const rx = [
    ["+ H2 (Penghidrogenan)", "Ni / Pt, 180 C -> Alkana (Marjerin)", "#eff6ff", "#1e3a8a", 36],
    ["+ H2O stim (Penghidratan)", "H3PO4, 300 C, 60 atm -> Alkohol", "#ecfdf5", "#065f46", 62],
    ["+ Br2 (Penghalogenan)", "Keadaan bilik -> 1,2-dibromoalkana", "#fffbeb", "#92400e", 88],
    ["+ KMnO4/H+ (Pengoksidaan)", "Keadaan bilik -> Diol (dua -OH)", "#faf5ff", "#5b21b6", 114],
    ["Pempolimeran Penambahan", "200 C, 1200 atm -> Politena", "#fee2e2", "#991b1b", 140]
  ].map(([l, r, bg, fg, y]) =>
    `<rect x="16" y="${y}" width="438" height="22" rx="5" fill="${bg}" stroke="#cbd5e1"/>
     <text x="26" y="${y + 14}" font-size="8.3" font-weight="800" fill="${fg}">${l}</text>
     <text x="444" y="${y + 14}" text-anchor="end" font-size="8" font-weight="700" fill="#0f172a">${r}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima tindak balas penambahan alkena serta syarat mangkin dan suhu">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">5 Tindak Balas Penambahan Alkena (&gt;C=C&lt;) &amp; Pempolimeran</text>
    ${rx}
  </svg>`;
}

function k5B02SalingPertukaran() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Peta aliran saling pertukaran antara glukosa, alkena, alkohol, asid karboksilik dan ester">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Peta Aliran Saling Pertukaran Sebatian Karbon</text>
    <rect x="16" y="40" width="90" height="36" rx="7" fill="#fef3c7" stroke="#d97706"/>
    <text x="61" y="56" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">Glukosa</text>
    <text x="61" y="69" text-anchor="middle" font-size="7.3" fill="#334155">Penapaian yis 78 C</text>
    <rect x="16" y="114" width="90" height="36" rx="7" fill="#ecfdf5" stroke="#16a34a"/>
    <text x="61" y="130" text-anchor="middle" font-size="8.5" font-weight="800" fill="#166534">Etena (C2H4)</text>
    <text x="61" y="143" text-anchor="middle" font-size="7.3" fill="#334155">Alkena tak tepu</text>
    <rect x="150" y="72" width="106" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
    <text x="203" y="91" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Etanol (C2H5OH)</text>
    <text x="203" y="106" text-anchor="middle" font-size="7.3" fill="#334155">Penghidratan / Suling</text>
    <rect x="302" y="40" width="150" height="40" rx="8" fill="#fee2e2" stroke="#dc2626"/>
    <text x="377" y="57" text-anchor="middle" font-size="8.5" font-weight="800" fill="#991b1b">Asid Etanoik (CH3COOH)</text>
    <text x="377" y="71" text-anchor="middle" font-size="7.3" fill="#334155">Pengoksidaan K2Cr2O7 refluks</text>
    <rect x="302" y="112" width="150" height="42" rx="8" fill="#faf5ff" stroke="#7c3aed"/>
    <text x="377" y="129" text-anchor="middle" font-size="8.5" font-weight="800" fill="#5b21b6">Etil Etanoat (Ester)</text>
    <text x="377" y="143" text-anchor="middle" font-size="7.3" fill="#334155">+ Etanol + H2SO4 pekat</text>
    <line x1="106" y1="62" x2="150" y2="84" stroke="#475569" stroke-width="1.8"/>
    <line x1="106" y1="128" x2="150" y2="104" stroke="#16a34a" stroke-width="1.8"/>
    <line x1="256" y1="84" x2="302" y2="62" stroke="#dc2626" stroke-width="1.8"/>
    <line x1="256" y1="104" x2="302" y2="128" stroke="#7c3aed" stroke-width="1.8"/>
    <line x1="377" y1="80" x2="377" y2="112" stroke="#7c3aed" stroke-width="1.8"/>
    <text x="118" y="127" font-size="7" font-weight="700" fill="#065f46">Porselin</text>
  </svg>`;
}

function k5B02JenisIsomer() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Keisomeran rantai dan keisomeran kedudukan serta kesan percabangan terhadap takat didih">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Keisomeran Struktur: Formula Molekul Sama, Struktur Berbeza</text>
    <rect x="16" y="34" width="212" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="52" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">1. Keisomeran Rantai</text>
    <text x="26" y="70" font-size="7.8" fill="#0f172a">Ubah rantai lurus -&gt; rantai bercabang</text>
    <text x="26" y="88" font-size="8" font-weight="700" fill="#1d4ed8">Contoh Pentana (C5H12 = 3 isomer):</text>
    <text x="26" y="105" font-size="7.7" fill="#334155">- Pentana (lurus): t.d. 36.1 C</text>
    <text x="26" y="120" font-size="7.7" fill="#334155">- 2-metilbutana: t.d. 27.8 C</text>
    <text x="26" y="135" font-size="7.7" font-weight="700" fill="#b91c1c">- 2,2-dimetilpropana: t.d. 9.5 C</text>
    <text x="26" y="150" font-size="7.4" fill="#475569">Cabang naik -&gt; luas sentuh &amp; t.d. TURUN</text>
    <rect x="242" y="34" width="212" height="126" rx="8" fill="#ecfdf5" stroke="#16a34a"/>
    <text x="348" y="52" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">2. Keisomeran Kedudukan</text>
    <text x="252" y="70" font-size="7.8" fill="#0f172a">Ubah kedudukan C=C, C=-C atau -OH</text>
    <text x="252" y="88" font-size="8" font-weight="700" fill="#065f46">Bilangan Isomer Wajib Hafal SPM:</text>
    <text x="252" y="106" font-size="7.8" fill="#334155">Butana (C4H10): 2 | Butena (C4H8): 3</text>
    <text x="252" y="122" font-size="7.8" fill="#334155">Pentana (C5H12): 3 | Pentena: 5</text>
    <text x="252" y="138" font-size="7.8" fill="#334155">Propanol (C3H7OH): 2 | Butanol: 4</text>
    <text x="252" y="152" font-size="7.4" font-weight="700" fill="#065f46">Sifat kimia SAMA, sifat fizik BERBEZA</text>
  </svg>`;
}

function k5B02PenamaanIupac() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga bahagian penamaan IUPAC bagi isomer bercabang dan formula ester">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Sistem Penamaan IUPAC Isomer &amp; Ester</text>
    <rect x="18" y="36" width="136" height="62" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="86" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">1. IMBUHAN (Cabang)</text>
    <text x="86" y="70" text-anchor="middle" font-size="7.8" fill="#0f172a">Kumpulan alkil (CnH2n+1)</text>
    <text x="86" y="84" text-anchor="middle" font-size="7.8" font-weight="700" fill="#b45309">cth: 2-metil / 3-etil</text>
    <rect x="167" y="36" width="136" height="62" rx="8" fill="#dbeafe" stroke="#2563eb"/>
    <text x="235" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">2. NAMA INDUK</text>
    <text x="235" y="70" text-anchor="middle" font-size="7.8" fill="#0f172a">Rantai C terpanjang ada</text>
    <text x="235" y="84" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1d4ed8">kumpulan berfungsi (nombor min)</text>
    <rect x="316" y="36" width="136" height="62" rx="8" fill="#dcfce7" stroke="#16a34a"/>
    <text x="384" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">3. AKHIRAN</text>
    <text x="384" y="70" text-anchor="middle" font-size="7.8" fill="#0f172a">-ana, -ena, -una, -ol</text>
    <text x="384" y="84" text-anchor="middle" font-size="7.8" font-weight="700" fill="#15803d">cth: 2-metilpropan-2-ol</text>
    <rect x="18" y="108" width="434" height="52" rx="8" fill="#faf5ff" stroke="#8b5cf6"/>
    <text x="235" y="126" text-anchor="middle" font-size="9" font-weight="800" fill="#5b21b6">Formula &amp; Nama Ester: CH3COOC2H5 = Etil etanoat</text>
    <text x="235" y="144" text-anchor="middle" font-size="8" fill="#0f172a">Kanan (-C2H5 drpd etanol) -&gt; Nama pertama (Etil) | Kiri (CH3COO- drpd asid etanoik) -&gt; etanoat</text>
  </svg>`;
}

function k5B02KegunaanEster() {
  const cards = [
    ["Metil butanoat", "C3H7COOCH3", "Bau buah EPAL", "#dcfce7", "#166534", 16],
    ["Pentil etanoat", "CH3COOC5H11", "Bau buah PISANG", "#fef9c3", "#92400e", 166],
    ["Etil butanoat", "C3H7COOC2H5", "Bau buah NANAS", "#fee2e2", "#991b1b", 316]
  ].map(([n, f, p, bg, fg, x]) =>
    `<rect x="${x}" y="36" width="138" height="64" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 69}" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="${fg}">${n}</text>
     <text x="${x + 69}" y="70" text-anchor="middle" font-size="8" fill="#334155">${f}</text>
     <text x="${x + 69}" y="87" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f172a">${p}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga perisa ester wajib Jadual 2.18 dan kegunaan siri homolog serta kesan penyalahgunaan alkohol">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">3 Perisa Ester (Jadual 2.18) &amp; Kegunaan Siri Homolog</text>
    ${cards}
    <rect x="16" y="108" width="438" height="52" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="125" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e3a8a">Kegunaan Lain &amp; Keselamatan (Subtopik 2.4.3)</text>
    <text x="235" y="140" text-anchor="middle" font-size="7.8" fill="#0f172a">Asid metanoik: bekukan lateks | But-1,3-diena: getah sintetik | Etanol: pelarut &amp; bahan api bersih</text>
    <text x="235" y="153" text-anchor="middle" font-size="7.6" font-weight="700" fill="#b91c1c">Awas: Penyalahgunaan alkohol merosakkan otak, saraf, hati (sirosis) &amp; ketagihan</text>
  </svg>`;
}

export const DIAGRAMS_K5_B02 = {
  "k5-b02-kelas-karbon": k5B02KelasKarbon,
  "k5-b02-menara-petroleum": k5B02MenaraPetroleum,
  "k5-b02-enam-siri-homolog": k5B02EnamSiriHomolog,
  "k5-b02-heksana-vs-heksena": k5B02HeksanaVsHeksena,
  "k5-b02-tindak-balas-alkena": k5B02TindakBalasAlkena,
  "k5-b02-saling-pertukaran": k5B02SalingPertukaran,
  "k5-b02-jenis-isomer": k5B02JenisIsomer,
  "k5-b02-penamaan-iupac": k5B02PenamaanIupac,
  "k5-b02-kegunaan-ester": k5B02KegunaanEster
};
