function k4B05AsasIon() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pembentukan kation dan anion serta daya tarikan elektrostatik dalam ikatan ion">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Pembentukan Ikatan Ion: Pemindahan Elektron Valens</text>
    <rect x="16" y="34" width="210" height="62" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="121" y="49" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">Kation (+) : Logam Derma e-</text>
    <text x="24" y="65" font-size="8.2" fill="#0f172a">Na (2.8.1) -&gt; Na+ (2.8) + e-</text>
    <text x="24" y="79" font-size="8.2" fill="#0f172a">Mg (2.8.2) -&gt; Mg2+ (2.8) + 2e-</text>
    <text x="24" y="91" font-size="7.6" fill="#1d4ed8">11 proton, 10 elektron -&gt; cas +1</text>
    <rect x="244" y="34" width="210" height="62" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="349" y="49" text-anchor="middle" font-size="9.2" font-weight="800" fill="#991b1b">Anion (-) : Bukan Logam Terima e-</text>
    <text x="252" y="65" font-size="8.2" fill="#0f172a">F (2.7) + e- -&gt; F- (2.8)</text>
    <text x="252" y="79" font-size="8.2" fill="#0f172a">O (2.6) + 2e- -&gt; O2- (2.8)</text>
    <text x="252" y="91" font-size="7.6" fill="#b91c1c">9 proton, 10 elektron -&gt; cas -1</text>
    <rect x="16" y="104" width="438" height="56" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="121" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">Daya Tarikan Elektrostatik Kuat Antara Ion Berlainan Cas</text>
    <text x="235" y="137" text-anchor="middle" font-size="8.2" fill="#0f172a">Nisbah 1:1 = NaF, NaCl, KCl, MgO | Nisbah 2:1 / 1:2 / 1:3 = Na2O, MgCl2, AlF3</text>
    <text x="235" y="151" text-anchor="middle" font-size="7.8" fill="#047857">Lukisan SPM: Semua petala terisi + titik/silang + kurung siku [ ] + cas luar</text>
  </svg>`;
}

function k4B05KovalenTunggalGanda() {
  const cards = [
    ["Ikatan Tunggal", "1 pasang (2e-)", "Cl-Cl, H-H, H-Cl", "H2O (2), CH4 (4)", "#eff6ff", "#1e3a8a", 16],
    ["Ikatan Ganda Dua", "2 pasang (4e-)", "O=O (O2)", "O=C=O (CO2)", "#fef3c7", "#92400e", 164],
    ["Ikatan Ganda Tiga", "3 pasang (6e-)", "N≡N (N2)", "1 pasang bebas/N", "#f3e8ff", "#6b21a8", 312]
  ].map(([t, p, c1, c2, bg, fg, x]) =>
    `<rect x="${x}" y="34" width="142" height="82" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 71}" y="51" text-anchor="middle" font-size="9.2" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 71}" y="66" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0f172a">${p}</text>
     <line x1="${x + 10}" y1="74" x2="${x + 132}" y2="74" stroke="#cbd5e1"/>
     <text x="${x + 71}" y="90" text-anchor="middle" font-size="8.2" fill="#334155">${c1}</text>
     <text x="${x + 71}" y="105" text-anchor="middle" font-size="8" fill="#475569">${c2}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jenis ikatan kovalen tunggal, ganda dua dan ganda tiga serta struktur Lewis">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Ikatan Kovalen: Perkongsian Elektron Bukan Logam</text>
    ${cards}
    <rect x="16" y="124" width="438" height="36" rx="7" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="235" y="139" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e3a8a">Struktur Lewis &amp; Lukisan Pertindihan Petala</text>
    <text x="235" y="152" text-anchor="middle" font-size="7.9" fill="#334155">Elektron kongsi tepat di kawasan bertindih; struktur Lewis tunjuk elektron valens sahaja</text>
  </svg>`;
}

function k4B05IonVsKovalen() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan persamaan dan perbezaan antara ikatan ion dengan ikatan kovalen dalam Rajah 5.11">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Perbandingan Ikatan Ion vs Ikatan Kovalen (Rajah 5.11)</text>
    <rect x="16" y="32" width="438" height="34" rx="7" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="46" text-anchor="middle" font-size="8.6" font-weight="800" fill="#065f46">2 PERSAMAAN UTAMA</text>
    <text x="235" y="59" text-anchor="middle" font-size="8" fill="#0f172a">1. Melibatkan elektron valens sahaja   |   2. Mencapai susunan elektron duplet atau oktet stabil</text>
    <rect x="16" y="74" width="212" height="86" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="91" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">IKATAN ION</text>
    <text x="26" y="108" font-size="8.1" fill="#0f172a">Cara: Pemindahan elektron valens</text>
    <text x="26" y="124" font-size="8.1" fill="#0f172a">Unsur: Logam + Bukan logam</text>
    <text x="26" y="140" font-size="8.1" fill="#0f172a">Zarah: Kation (+) &amp; Anion (-)</text>
    <text x="26" y="153" font-size="7.6" font-weight="700" fill="#1d4ed8">Contoh: NaCl, MgO, Na2O, AlF3</text>
    <rect x="242" y="74" width="212" height="86" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="348" y="91" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">IKATAN KOVALEN</text>
    <text x="252" y="108" font-size="8.1" fill="#0f172a">Cara: Perkongsian elektron valens</text>
    <text x="252" y="124" font-size="8.1" fill="#0f172a">Unsur: Bukan logam + Bukan logam</text>
    <text x="252" y="140" font-size="8.1" fill="#0f172a">Zarah: Molekul neutral</text>
    <text x="252" y="153" font-size="7.6" font-weight="700" fill="#b45309">Contoh: H2O, CH4, CO2, N2</text>
  </svg>`;
}

function k4B05IkatanHidrogen() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Syarat pembentukan ikatan hidrogen melibatkan atom F, O atau N dan kesannya pada air, rambut, kertas serta etanol">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Ikatan Hidrogen: Syarat FON (F, O, N) &amp; Kesan Harian</text>
    <rect x="16" y="34" width="214" height="66" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="123" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Syarat Antara Molekul</text>
    <text x="24" y="66" font-size="8" fill="#0f172a">Atom H terikat pada N, O atau F</text>
    <text x="24" y="80" font-size="8" fill="#0f172a">tertarik pada N, O atau F jiran</text>
    <text x="24" y="93" font-size="7.6" font-weight="700" fill="#b91c1c">Ada: H2O, HF, NH3 | Tiada: HCl, CH4</text>
    <rect x="240" y="34" width="214" height="66" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="347" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Fenomena Harian</text>
    <text x="248" y="66" font-size="8" fill="#0f172a">- Ais ruang terbuka -&gt; kurang tumpat</text>
    <text x="248" y="80" font-size="8" fill="#0f172a">- Rambut basah melekat (ikatan protein)</text>
    <text x="248" y="93" font-size="8" fill="#0f172a">- Jari basah selak kertas (selulosa -OH)</text>
    <rect x="16" y="108" width="438" height="52" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="235" y="124" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Kesan Sifat Fizik Etanol (C2H5OH), HF &amp; NH3</text>
    <text x="235" y="139" text-anchor="middle" font-size="8" fill="#0f172a">Takat didih tinggi: Perlu haba lebih untuk atasi daya van der Waals DAN putus ikatan hidrogen</text>
    <text x="235" y="152" text-anchor="middle" font-size="7.8" fill="#78350f">Etanol larut dalam air kerana kumpulan -OH membentuk ikatan hidrogen dengan molekul H2O</text>
  </svg>`;
}

function k4B05IkatanDatif() {
  const ex = [
    ["Ion Hidroksonium, H3O+", "H2O + H+ -> H3O+", "Atom O derma 1 pasang e- bebas", "H+ capai duplet; O kekal oktet", "#eff6ff", "#1e3a8a", 16],
    ["Ion Ammonium, NH4+", "NH3 + H+ -> NH4+", "Atom N derma 1 pasang e- bebas", "Wasap putih NH4Cl (NH3 + HCl)", "#ecfdf5", "#065f46", 164],
    ["Aduk NH3.BF3", "NH3 + BF3 -> NH3.BF3", "Atom N derma pasangan e- bebas", "Atom B (6e-) capai oktet stabil", "#f3e8ff", "#6b21a8", 312]
  ].map(([t, eq, d, r, bg, fg, x]) =>
    `<rect x="${x}" y="36" width="142" height="84" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 71}" y="52" text-anchor="middle" font-size="8.6" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 71}" y="68" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0f172a">${eq}</text>
     <line x1="${x + 10}" y1="76" x2="${x + 132}" y2="76" stroke="#cbd5e1"/>
     <text x="${x + 71}" y="92" text-anchor="middle" font-size="7.4" fill="#334155">${d}</text>
     <text x="${x + 71}" y="107" text-anchor="middle" font-size="7.4" fill="#475569">${r}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pembentukan ikatan datif atau koordinat bagi ion hidroksonium, ion ammonium dan NH3.BF3">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Ikatan Datif (Koordinat): Pasangan e- Bebas dari Satu Atom</text>
    ${ex}
    <rect x="16" y="128" width="438" height="32" rx="7" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="235" y="148" text-anchor="middle" font-size="8.1" font-weight="700" fill="#991b1b">Kata Kunci SPM: Pasangan elektron dikongsi berasal daripada SATU atom penderma sahaja (anak panah -&gt;)</text>
  </svg>`;
}

function k4B05IkatanLogam() {
  const ions = [54, 96, 138, 180].flatMap((cx) =>
    [60, 102].map((cy) => `<circle cx="${cx}" cy="${cy}" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">+</text>`)
  ).join("");
  const es = [[75, 48], [117, 78], [159, 48], [198, 82], [44, 82], [117, 122], [168, 122]].map(([ex, ey]) =>
    `<circle cx="${ex}" cy="${ey}" r="4.5" fill="#dc2626"/><text x="${ex}" y="${ey + 2.5}" text-anchor="middle" font-size="6.5" font-weight="800" fill="#fff">-</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Struktur lautan elektron dinyahsetempatkan dan ion logam positif dalam ikatan logam">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Ikatan Logam: Lautan Elektron Dinyahsetempatkan (Rajah 5.19)</text>
    <rect x="18" y="34" width="198" height="106" rx="9" fill="#f8fafc" stroke="#94a3b8"/>
    ${ions}${es}
    <text x="117" y="154" text-anchor="middle" font-size="8" font-weight="700" fill="#1e3a8a">Kation logam teratur + e- bebas bergerak</text>
    <rect x="228" y="34" width="226" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="341" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Kekonduksian Elektrik (Al, Cu)</text>
    <text x="238" y="66" font-size="7.9" fill="#0f172a">Elektron dinyahsetempatkan bergerak bebas</text>
    <text x="238" y="80" font-size="7.9" fill="#0f172a">membawa cas dari terminal (-) ke terminal (+)</text>
    <rect x="228" y="100" width="226" height="60" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="341" y="116" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Ketertempaan &amp; Kemuluran</text>
    <text x="238" y="132" font-size="7.9" fill="#0f172a">Lapisan kation logam boleh menggelongsor</text>
    <text x="238" y="146" font-size="7.9" fill="#0f172a">apabila ditempa sambil diikat lautan elektron</text>
  </svg>`;
}

function k4B05Eksperimen51() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Keputusan Eksperimen 5.1 kekonduksian elektrik dan keterlarutan sebatian ion berbanding sebatian kovalen">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Eksperimen 5.1: Kekonduksian Elektrik &amp; Keterlarutan</text>
    <rect x="16" y="34" width="212" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="50" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">5.1A: Kekonduksian (PbBr2 vs C10H8)</text>
    <text x="24" y="68" font-size="8" font-weight="700" fill="#991b1b">Pepejal PbBr2: TIDAK konduksi</text>
    <text x="24" y="81" font-size="7.7" fill="#334155">Ion terikat kuat dalam kekisi</text>
    <text x="24" y="99" font-size="8" font-weight="700" fill="#065f46">Leburan / Akueus: KONDUKSI</text>
    <text x="24" y="112" font-size="7.7" fill="#334155">Ion-ion bebas bergerak bawa cas</text>
    <text x="24" y="130" font-size="8" font-weight="700" fill="#475569">Naftalena (C10H8): TIDAK konduksi</text>
    <text x="24" y="143" font-size="7.7" fill="#334155">Molekul neutral (tiada ion bebas)</text>
    <rect x="242" y="34" width="212" height="126" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="348" y="50" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">5.1B: Keterlarutan (MgCl2 vs C10H8)</text>
    <text x="250" y="68" font-size="8" font-weight="700" fill="#065f46">MgCl2 (Ion): Larut dalam AIR</text>
    <text x="250" y="81" font-size="7.7" fill="#334155">O(d-) tarik Mg2+; H(d+) tarik Cl-</text>
    <text x="250" y="99" font-size="8" font-weight="700" fill="#991b1b">MgCl2: TAK larut sikloheksana</text>
    <text x="250" y="117" font-size="8" font-weight="700" fill="#1e3a8a">Naftalena (Kovalen): Larut</text>
    <text x="250" y="130" font-size="7.7" fill="#334155">dalam pelarut organik sikloheksana</text>
    <text x="250" y="147" font-size="7.5" font-weight="800" fill="#b91c1c">Awas: Sebatian ion = ION bebas (bukan e-)</text>
  </svg>`;
}

function k4B05MolekulGergasiSektor() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan takat lebur molekul ringkas dengan molekul gergasi SiO2 serta kegunaan sebatian dalam 4 sektor">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Takat Lebur Molekul Ringkas vs Gergasi (SiO2) &amp; 4 Sektor</text>
    <rect x="16" y="34" width="212" height="60" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="122" y="49" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">Molekul Ringkas (CH4, CO2)</text>
    <text x="24" y="64" font-size="7.8" fill="#0f172a">Daya van der Waals LEMAH antara molekul</text>
    <text x="24" y="78" font-size="7.8" fill="#0f172a">Sedikit haba diperlukan -&gt; takat lebur rendah</text>
    <rect x="242" y="34" width="212" height="60" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="348" y="49" text-anchor="middle" font-size="8.8" font-weight="800" fill="#065f46">Molekul Gergasi (Berlian &amp; SiO2)</text>
    <text x="250" y="64" font-size="7.8" fill="#0f172a">Ikatan kovalen KUAT rangkaian (tiada vdW)</text>
    <text x="250" y="78" font-size="7.8" fill="#0f172a">Banyak haba putus ikatan -&gt; amat tinggi</text>
    <rect x="16" y="102" width="438" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="118" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e3a8a">Kegunaan 4 Sektor (Rajah 5.28): Ion vs Kovalen</text>
    <text x="26" y="134" font-size="7.8" fill="#0f172a">Industri: LiI (bateri) | Turpentin (cat)      Pertanian: NH4NO3, KCl | Bromoetana</text>
    <text x="26" y="149" font-size="7.8" fill="#0f172a">Perubatan: NaHCO3, Mg(OH)2 | Parasetamol    Rumah: NaClO3 (detergen) | Gliserol</text>
  </svg>`;
}

export const DIAGRAMS_K4_B05 = {
  "k4-b05-asas-ion": k4B05AsasIon,
  "k4-b05-kovalen-tunggal-ganda": k4B05KovalenTunggalGanda,
  "k4-b05-ion-vs-kovalen": k4B05IonVsKovalen,
  "k4-b05-ikatan-hidrogen": k4B05IkatanHidrogen,
  "k4-b05-ikatan-datif": k4B05IkatanDatif,
  "k4-b05-ikatan-logam": k4B05IkatanLogam,
  "k4-b05-eksperimen-5-1": k4B05Eksperimen51,
  "k4-b05-molekul-gergasi-sektor": k4B05MolekulGergasiSektor
};
