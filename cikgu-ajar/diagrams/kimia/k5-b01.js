function k5B01TakrifanRedoks() {
  const rows = [
    ["O", "Oksigen", "Terima O (2Mg + O2 -> 2MgO)", "Hilang O (CuO + H2 -> Cu + H2O)", "#eff6ff", "#1e3a8a"],
    ["H", "Hidrogen", "Hilang H (H2S -> S + 2H+ + 2e-)", "Terima H (Cl2 + H2S -> 2HCl + S)", "#ecfdf5", "#065f46"],
    ["E", "Elektron", "Hilang e- (Fe2+ -> Fe3+ + e-)", "Terima e- (MnO4- + 8H+ + 5e-)", "#fffbeb", "#92400e"],
    ["N", "Nombor Pengoksidaan", "Naik (cth: 0 kepada +2)", "Turun (cth: +7 kepada +2)", "#faf5ff", "#5b21b6"]
  ].map(([k, n, ox, rd, bg, fg], i) => {
    const y = 38 + i * 31;
    return `<rect x="14" y="${y}" width="442" height="27" rx="6" fill="${bg}" stroke="#cbd5e1"/>
      <circle cx="30" cy="${y + 13.5}" r="9" fill="${fg}"/>
      <text x="30" y="${y + 17}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">${k}</text>
      <text x="46" y="${y + 16.5}" font-size="8.5" font-weight="800" fill="${fg}">${n}</text>
      <text x="150" y="${y + 16.5}" font-size="7.8" fill="#0f172a">${ox}</text>
      <text x="308" y="${y + 16.5}" font-size="7.8" fill="#334155">${rd}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat takrifan tindak balas redoks menggunakan akronim O-H-E-N">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">4 Takrifan Redoks (Akronim O-H-E-N): Pengoksidaan vs Penurunan</text>
    <text x="215" y="34" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1d4ed8">PENGOKSIDAAN (Agen Penurunan)</text>
    <text x="380" y="34" text-anchor="middle" font-size="7.5" font-weight="800" fill="#b91c1c">PENURUNAN (Agen Pengoksidaan)</text>
    ${rows}
  </svg>`;
}

function k5B01TiubURedoks() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Susunan radas Tiub-U bagi pemindahan elektron pada suatu jarak">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Pemindahan Elektron Tiub-U (Aktiviti Makmal 1A)</text>
    <path d="M115 44 L115 128 Q115 154 148 154 L322 154 Q355 154 355 128 L355 44" fill="none" stroke="#64748b" stroke-width="2.5"/>
    <path d="M127 72 L127 125 Q127 142 150 142 L320 142 Q343 142 343 125 L343 72" fill="#fef9c3" opacity="0.55"/>
    <rect x="117" y="72" width="38" height="46" rx="4" fill="#dcfce7" opacity="0.85"/>
    <rect x="315" y="72" width="38" height="46" rx="4" fill="#f3e8ff" opacity="0.85"/>
    <rect x="132" y="48" width="8" height="58" rx="2" fill="#1e293b"/>
    <rect x="330" y="48" width="8" height="58" rx="2" fill="#1e293b"/>
    <polyline points="136,48 136,34 218,34" fill="none" stroke="#2563eb" stroke-width="2"/>
    <polyline points="252,34 334,34 334,48" fill="none" stroke="#2563eb" stroke-width="2"/>
    <circle cx="235" cy="34" r="14" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
    <text x="235" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">G</text>
    <polygon points="182,30 192,34 182,38" fill="#dc2626"/>
    <polygon points="282,30 292,34 282,38" fill="#dc2626"/>
    <text x="235" y="59" text-anchor="middle" font-size="8.2" font-weight="800" fill="#dc2626">Aliran elektron (wayar luar: X -&gt; Y)</text>
    <text x="16" y="70" font-size="8.5" font-weight="800" fill="#065f46">Lengan X (Terminal -)</text>
    <text x="16" y="83" font-size="7.8" fill="#334155">Agen penurunan (Fe2+ / I-)</text>
    <text x="16" y="96" font-size="7.8" fill="#334155">Bebas e- (Pengoksidaan)</text>
    <text x="16" y="109" font-size="7.6" font-weight="700" fill="#065f46">Hijau -&gt; Perang / Tak warna -&gt; Perang</text>
    <text x="366" y="70" font-size="8.5" font-weight="800" fill="#6b21a8">Lengan Y (Terminal +)</text>
    <text x="366" y="83" font-size="7.8" fill="#334155">Agen pengoksidaan</text>
    <text x="366" y="96" font-size="7.8" fill="#334155">Terima e- (Penurunan)</text>
    <text x="366" y="109" font-size="7.6" font-weight="700" fill="#6b21a8">MnO4- ungu -&gt; tak warna</text>
    <text x="235" y="151" text-anchor="middle" font-size="8" font-weight="700" fill="#92400e">H2SO4(ak) cair: benarkan pengaliran ion lengkapkan litar</text>
  </svg>`;
}

function k5B01SiriE0She() {
  const rows = [
    ["Mg2+ + 2e- &lt;=&gt; Mg", "-2.38 V", "Kuat bebas e- (Anod)", "#dcfce7", "#166534", 36],
    ["Zn2+ + 2e- &lt;=&gt; Zn", "-0.76 V", "Agen penurunan baik", "#ecfdf5", "#065f46", 62],
    ["2H+ + 2e- &lt;=&gt; H2 (SHE)", "0.00 V", "Rujukan piawai (1M, 298K, 1atm)", "#f1f5f9", "#0f172a", 88],
    ["Cu2+ + 2e- &lt;=&gt; Cu", "+0.34 V", "Terima e- daripada Zn/Mg", "#eff6ff", "#1e3a8a", 114],
    ["MnO4- + 8H+ + 5e- &lt;=&gt; Mn2+", "+1.52 V", "Agen pengoksidaan amat kuat", "#fee2e2", "#991b1b", 140]
  ].map(([eq, v, d, bg, fg, y]) =>
    `<rect x="18" y="${y}" width="320" height="22" rx="5" fill="${bg}" stroke="#cbd5e1"/>
     <text x="26" y="${y + 14}" font-size="8.2" font-weight="700" fill="#0f172a">${eq}</text>
     <text x="198" y="${y + 14}" text-anchor="middle" font-size="8.5" font-weight="800" fill="${fg}">${v}</text>
     <text x="330" y="${y + 14}" text-anchor="end" font-size="7.6" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Siri keupayaan elektrod piawai E0 dan kekuatan agen penurunan berbanding agen pengoksidaan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Siri Keupayaan Elektrod Piawai (E0) &amp; Kekuatan Agen</text>
    ${rows}
    <rect x="348" y="36" width="108" height="58" rx="7" fill="#f0fdf4" stroke="#22c55e"/>
    <text x="402" y="53" text-anchor="middle" font-size="8.2" font-weight="800" fill="#166534">E0 Lebih Negatif</text>
    <text x="402" y="67" text-anchor="middle" font-size="7.5" fill="#334155">Sebelah KANAN:</text>
    <text x="402" y="80" text-anchor="middle" font-size="7.5" font-weight="700" fill="#166534">Agen penurunan kuat</text>
    <rect x="348" y="102" width="108" height="60" rx="7" fill="#fef2f2" stroke="#ef4444"/>
    <text x="402" y="119" text-anchor="middle" font-size="8.2" font-weight="800" fill="#991b1b">E0 Lebih Positif</text>
    <text x="402" y="133" text-anchor="middle" font-size="7.5" fill="#334155">Sebelah KIRI:</text>
    <text x="402" y="146" text-anchor="middle" font-size="7.5" font-weight="700" fill="#991b1b">Agen pengoksidaan kuat</text>
  </svg>`;
}

function k5B01SelDaniell() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sel kimia Daniell zink dan kuprum lengkap dengan titian garam dan notasi sel">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Sel Kimia Daniell, Notasi Sel &amp; Pengiraan E0_sel</text>
    <rect x="28" y="68" width="96" height="72" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <rect x="30" y="90" width="92" height="48" rx="4" fill="#e2e8f0"/>
    <rect x="52" y="54" width="14" height="66" rx="2" fill="#94a3b8" stroke="#334155"/>
    <text x="76" y="152" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">Anod (-): Zn (-0.76 V)</text>
    <rect x="196" y="68" width="96" height="72" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <rect x="198" y="90" width="92" height="48" rx="4" fill="#bfdbfe"/>
    <rect x="254" y="54" width="14" height="66" rx="2" fill="#d97706" stroke="#78350f"/>
    <text x="244" y="152" text-anchor="middle" font-size="8.2" font-weight="800" fill="#991b1b">Katod (+): Cu (+0.34 V)</text>
    <path d="M98 104 L98 62 L222 62 L222 104" fill="none" stroke="#f59e0b" stroke-width="8"/>
    <text x="160" y="65" text-anchor="middle" font-size="7.5" font-weight="800" fill="#78350f">Titian Garam (KNO3)</text>
    <polyline points="59,54 59,36 146,36" fill="none" stroke="#2563eb" stroke-width="2"/>
    <polyline points="174,36 261,36 261,54" fill="none" stroke="#2563eb" stroke-width="2"/>
    <circle cx="160" cy="36" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="160" y="40" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">V</text>
    <polygon points="116,32 126,36 116,40" fill="#dc2626"/>
    <text x="90" y="32" font-size="7.6" font-weight="800" fill="#dc2626">e- mengalir</text>
    <rect x="306" y="38" width="148" height="118" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="380" y="56" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">Notasi Sel Piawai</text>
    <text x="380" y="74" text-anchor="middle" font-size="8" font-weight="700" fill="#1d4ed8">Zn(p) | Zn2+(ak) || Cu2+(ak) | Cu(p)</text>
    <line x1="316" y1="84" x2="444" y2="84" stroke="#cbd5e1"/>
    <text x="380" y="100" text-anchor="middle" font-size="8" font-weight="800" fill="#065f46">E0_sel = E0_katod - E0_anod</text>
    <text x="380" y="116" text-anchor="middle" font-size="8.2" fill="#0f172a">= (+0.34) - (-0.76)</text>
    <text x="380" y="134" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">= +1.10 V</text>
    <text x="380" y="148" text-anchor="middle" font-size="7.3" fill="#475569">Kiri: Anod | Kanan: Katod</text>
  </svg>`;
}

function k5B01FaktorElektrolisis() {
  const cols = [
    ["Faktor 1: Nilai E0", "Elektrod lengai (C / Pt)", "Larutan cair (0.0001 M)", "Katod: E0 lebih positif", "Anod: E0 kurang positif (OH- -> O2)", "#eff6ff", "#1e3a8a", 16],
    ["Faktor 2: Kepekatan", "Ion halida pekat (>=1 M)", "Cl-, Br-, I- di anod", "Atasi nilai E0 lalai!", "Hasilkan Cl2, Br2 atau I2", "#fef3c7", "#92400e", 166],
    ["Faktor 3: Elektrod Aktif", "Anod Cu atau Ag", "Anod mengion melarut", "Cu -> Cu2+ + 2e-", "Warna biru CuSO4 kekal malar", "#ecfdf5", "#065f46", 316]
  ].map(([t, s1, s2, s3, s4, bg, fg, x]) =>
    `<rect x="${x}" y="36" width="138" height="124" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 69}" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="${fg}">${t}</text>
     <line x1="${x + 10}" y1="62" x2="${x + 128}" y2="62" stroke="#cbd5e1"/>
     <text x="${x + 69}" y="80" text-anchor="middle" font-size="8" font-weight="700" fill="#0f172a">${s1}</text>
     <text x="${x + 69}" y="98" text-anchor="middle" font-size="7.8" fill="#334155">${s2}</text>
     <rect x="${x + 8}" y="110" width="122" height="40" rx="5" fill="#fff"/>
     <text x="${x + 69}" y="126" text-anchor="middle" font-size="7.8" font-weight="800" fill="${fg}">${s3}</text>
     <text x="${x + 69}" y="141" text-anchor="middle" font-size="7.5" fill="#334155">${s4}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga faktor pemilihan ion dalam elektrolisis larutan akueus">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">3 Faktor Pemilihan Ion dalam Elektrolisis Larutan Akueus</text>
    ${cols}
  </svg>`;
}

function k5B01KimiaVsElektrolisis() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan sel kimia dan sel elektrolisis serta prinsip penyaduran logam">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Sel Kimia vs Sel Elektrolisis &amp; Penyaduran Logam</text>
    <rect x="16" y="34" width="212" height="72" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="50" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">Sel Kimia (Voltan)</text>
    <text x="26" y="66" font-size="7.8" fill="#0f172a">- Tenaga kimia -&gt; tenaga elektrik</text>
    <text x="26" y="80" font-size="7.8" fill="#0f172a">- Anod = Terminal NEGATIF (-)</text>
    <text x="26" y="94" font-size="7.8" fill="#0f172a">- Katod = Terminal POSITIF (+)</text>
    <rect x="242" y="34" width="212" height="72" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="348" y="50" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">Sel Elektrolisis (Penyaduran)</text>
    <text x="252" y="66" font-size="7.8" fill="#0f172a">- Tenaga elektrik -&gt; tenaga kimia</text>
    <text x="252" y="80" font-size="7.8" fill="#0f172a">- Anod (+) = Logam penyadur (Ag/Cu)</text>
    <text x="252" y="94" font-size="7.8" fill="#0f172a">- Katod (-) = Objek disadur (kunci besi)</text>
    <rect x="16" y="114" width="438" height="46" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="132" text-anchor="middle" font-size="8.8" font-weight="800" fill="#065f46">PERSAMAAN MUTLAK KEDUA-DUA SEL:</text>
    <text x="235" y="148" text-anchor="middle" font-size="8" fill="#0f172a">Anod = Pengoksidaan | Katod = Penurunan | Elektron sentiasa mengalir dari ANOD ke KATOD</text>
  </svg>`;
}

function k5B01SiriKereaktifan() {
  const tiers = [
    ["K, Na, Ca, Mg, Al", "Lebih reaktif daripada C", "Elektrolisis Leburan (Bauksit Al2O3 + Kriolit)", "#fee2e2", "#991b1b", 36],
    ["Zn, Fe, Sn, Pb, Cu", "Kurang reaktif daripada C", "Penurunan Oksida oleh Karbon / CO (Relau Bagas)", "#fef3c7", "#92400e", 80],
    ["Ag, Au", "Sangat tidak reaktif", "Wujud sebagai Unsur Bebas di alam semula jadi", "#dcfce7", "#166534", 124]
  ].map(([m, c, k, bg, fg, y]) =>
    `<rect x="18" y="${y}" width="434" height="36" rx="7" fill="${bg}" stroke="#cbd5e1"/>
     <text x="28" y="${y + 15}" font-size="9.5" font-weight="800" fill="${fg}">${m}</text>
     <text x="28" y="${y + 28}" font-size="7.6" fill="#334155">${c}</text>
     <text x="442" y="${y + 21}" text-anchor="end" font-size="8.2" font-weight="700" fill="#0f172a">${k}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Siri kereaktifan logam dan tiga kaedah pengekstrakan logam daripada bijihnya">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Siri Kereaktifan Logam &amp; Kaedah Pengekstrakan (Rajah 1.39)</text>
    ${tiers}
  </svg>`;
}

function k5B01RelauBagas() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga zon suhu dan tindak balas kimia dalam relau bagas pengekstrakan besi">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Relau Bagas 3 Zon: Hematit (Fe2O3) + Kok (C) + CaCO3</text>
    <polygon points="88,36 142,36 164,148 66,148" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
    <text x="115" y="54" text-anchor="middle" font-size="8" font-weight="800" fill="#9a3412">Zon 3 (600 C)</text>
    <text x="115" y="92" text-anchor="middle" font-size="8" font-weight="800" fill="#c2410c">Zon 2 (1200 C)</text>
    <text x="115" y="132" text-anchor="middle" font-size="8" font-weight="800" fill="#991b1b">Zon 1 (1600 C)</text>
    <text x="115" y="162" text-anchor="middle" font-size="7.6" font-weight="700" fill="#334155">Bawah: Leburan Fe &amp; Sanga</text>
    <rect x="180" y="34" width="274" height="36" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="190" y="49" font-size="8.2" font-weight="800" fill="#991b1b">Zon 1 (Bawah - Eksotermik): C + O2 -&gt; CO2</text>
    <text x="190" y="63" font-size="7.6" fill="#334155">Udara panas membakar kok hingga 1600 C</text>
    <rect x="180" y="75" width="274" height="36" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="190" y="90" font-size="8.2" font-weight="800" fill="#92400e">Zon 2 (Tengah - Endotermik): C + CO2 -&gt; 2CO</text>
    <text x="190" y="104" font-size="7.6" fill="#334155">Menjana agen penurunan karbon monoksida</text>
    <rect x="180" y="116" width="274" height="44" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="190" y="131" font-size="8.2" font-weight="800" fill="#065f46">Zon 3 &amp; Sanga: Fe2O3 + 3CO -&gt; 2Fe + 3CO2</text>
    <text x="190" y="145" font-size="7.6" fill="#334155">CaCO3 -&gt; CaO + CO2; CaO + SiO2 -&gt; CaSiO3 (sanga)</text>
  </svg>`;
}

function k5B01PengaratanBesi() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Mekanisme pengaratan besi pada titisan air serta perbandingan zink dan timah">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Mekanisme Pengaratan Besi &amp; Pencegahan (Eksperimen 1E)</text>
    <rect x="20" y="118" width="214" height="24" rx="3" fill="#94a3b8" stroke="#334155"/>
    <path d="M55 118 Q127 52 199 118 Z" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="127" y="133" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">Permukaan Besi (Fe)</text>
    <text x="127" y="106" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1e3a8a">Anod: Fe -&gt; Fe2+ + 2e-</text>
    <text x="127" y="48" text-anchor="middle" font-size="7.8" font-weight="800" fill="#b91c1c">Katod (O2 tinggi): O2 + 2H2O + 4e- -&gt; 4OH-</text>
    <text x="127" y="156" text-anchor="middle" font-size="7.6" font-weight="700" fill="#7c2d12">Fe2+ + 2OH- -&gt; Fe(OH)2 -&gt; Karat Fe2O3.xH2O</text>
    <rect x="248" y="36" width="206" height="58" rx="7" fill="#dcfce7" stroke="#16a34a"/>
    <text x="351" y="52" text-anchor="middle" font-size="8.6" font-weight="800" fill="#166534">Lilit Mg / Galvanis Zn (Lebih Elektropositif)</text>
    <text x="256" y="68" font-size="7.6" fill="#334155">Mg/Zn mengorbankan e-; besi DILINDUNGI</text>
    <text x="256" y="82" font-size="7.6" font-weight="700" fill="#15803d">Fenolftalein -&gt; MERAH JAMBU (tiada biru)</text>
    <rect x="248" y="102" width="206" height="58" rx="7" fill="#fee2e2" stroke="#dc2626"/>
    <text x="351" y="118" text-anchor="middle" font-size="8.6" font-weight="800" fill="#991b1b">Lilit Cu / Sadur Sn Kemik (Kurang Elektropositif)</text>
    <text x="256" y="134" font-size="7.6" fill="#334155">Besi terdedah mengion PANTAS jadi Fe2+</text>
    <text x="256" y="148" font-size="7.6" font-weight="700" fill="#b91c1c">K3Fe(CN)6 -&gt; Tompok BIRU TUA pekat!</text>
  </svg>`;
}

export const DIAGRAMS_K5_B01 = {
  "k5-b01-takrifan-redoks": k5B01TakrifanRedoks,
  "k5-b01-tiub-u-redoks": k5B01TiubURedoks,
  "k5-b01-siri-e0-she": k5B01SiriE0She,
  "k5-b01-sel-daniell": k5B01SelDaniell,
  "k5-b01-faktor-elektrolisis": k5B01FaktorElektrolisis,
  "k5-b01-kimia-vs-elektrolisis": k5B01KimiaVsElektrolisis,
  "k5-b01-siri-kereaktifan": k5B01SiriKereaktifan,
  "k5-b01-relau-bagas": k5B01RelauBagas,
  "k5-b01-pengaratan-besi": k5B01PengaratanBesi
};
