function m3IndexNotation() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tatatanda indeks a kuasa n dan perbezaan tanda kurungan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Tatatanda Indeks: Pendaraban Berulang</text>
    <rect x="20" y="38" width="196" height="82" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <text x="88" y="96" text-anchor="middle" font-size="42" font-weight="800" fill="#1e3a8a">a</text>
    <text x="115" y="68" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">n</text>
    <line x1="72" y1="92" x2="42" y2="62" stroke="#2563eb" stroke-width="1.5"/>
    <text x="42" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Asas</text>
    <line x1="127" y1="60" x2="158" y2="54" stroke="#dc2626" stroke-width="1.5"/>
    <text x="174" y="57" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Indeks</text>
    <text x="118" y="112" text-anchor="middle" font-size="9.5" fill="#334155">a x a x ... x a (n kali)</text>
    <rect x="230" y="38" width="220" height="82" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
    <text x="340" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Awas Kurungan Asas Negatif!</text>
    <text x="340" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">(-2)^4 = (-2)(-2)(-2)(-2) = +16</text>
    <text x="340" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">-2^4 = -(2 x 2 x 2 x 2) = -16</text>
    <rect x="20" y="128" width="430" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Tukar ke bentuk indeks: bahagi berulang dgn asas (cth: 625 = 5^4)</text>
  </svg>`;
}

function m3IndexLaws() {
  const rows = [
    ["Pendaraban Asas Sama", "a^m x a^n = a^(m + n)", "Tambah indeks", "#eff6ff", "#2563eb", "#1e3a8a"],
    ["Pembahagian Asas Sama", "a^m / a^n = a^(m - n)", "Tolak indeks", "#ecfdf5", "#059669", "#065f46"],
    ["Kuasa Indeks", "(a^m)^n = a^(mn)  |  (a^m b^n)^p = a^(mp) b^(np)", "Darab semua indeks", "#fffbeb", "#d97706", "#92400e"]
  ];
  const cards = rows.map((r, i) => {
    const y = 38 + i * 42;
    return `<rect x="20" y="${y}" width="430" height="35" rx="8" fill="${r[3]}" stroke="${r[4]}" stroke-width="1.5"/>
      <text x="32" y="${y + 21}" font-size="10.5" font-weight="800" fill="${r[5]}">${r[0]}</text>
      <text x="248" y="${y + 21}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${r[1]}</text>
      <text x="438" y="${y + 21}" text-anchor="end" font-size="9.5" fill="#475569">${r[2]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga hukum asas indeks bagi pendaraban, pembahagian dan kuasa">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Hukum Indeks (Syarat: Asas Sama)</text>
    ${cards}
  </svg>`;
}

function m3IndexSpecial() {
  const boxes = [
    ["Indeks Sifar", "a^0 = 1", "(a != 0)", "#eff6ff", "#1e3a8a"],
    ["Indeks Negatif", "a^(-n) = 1 / a^n", "Tukar sisi pecahan", "#fff1f2", "#9f1239"],
    ["Indeks Pecahan", "a^(m/n) = (n-akar a)^m", "Bawah=punca, Atas=kuasa", "#ecfdf5", "#065f46"],
    ["Persamaan Indeks", "Jika a^x = a^y, maka x = y", "Samakan asas dahulu", "#f5f3ff", "#5b21b6"]
  ];
  const cards = boxes.map((b, i) => {
    const x = 20 + (i % 2) * 218;
    const y = i < 2 ? 38 : 102;
    return `<rect x="${x}" y="${y}" width="212" height="56" rx="9" fill="${b[3]}" stroke="#cbd5e1"/>
      <text x="${x + 106}" y="${y + 18}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${b[4]}">${b[0]}</text>
      <text x="${x + 106}" y="${y + 35}" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${b[1]}</text>
      <text x="${x + 106}" y="${y + 49}" text-anchor="middle" font-size="9" fill="#475569">${b[2]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hukum indeks sifar, negatif, pecahan dan persamaan indeks">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">Indeks Sifar, Negatif, Pecahan &amp; Persamaan</text>
    ${cards}
  </svg>`;
}

function m3SigFigs() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Peraturan mengira angka bererti dan pembundaran integer">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">Peraturan Angka Bererti (a.b.) &amp; Pembundaran</text>
    <rect x="20" y="38" width="430" height="56" rx="9" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/>
    <text x="125" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#94a3b8">0.00</text>
    <text x="195" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#0f766e">4080</text>
    <text x="125" y="83" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Sifar depan: BUKAN a.b.</text>
    <text x="295" y="59" font-size="10" font-weight="700" fill="#065f46">Mula kira pd digit bukan sifar (4)</text>
    <text x="295" y="76" font-size="10" fill="#334155">Sifar antara &amp; hujung perpuluhan = 4 a.b.</text>
    <rect x="20" y="104" width="208" height="54" rx="9" fill="#eff6ff" stroke="#cbd5e1"/>
    <text x="124" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Perpuluhan (2 a.b.)</text>
    <text x="124" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">0.07854 -&gt; 0.079</text>
    <rect x="242" y="104" width="208" height="54" rx="9" fill="#fffbeb" stroke="#cbd5e1"/>
    <text x="346" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Integer: Ganti Sifar!</text>
    <text x="346" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">64 780 (2 a.b.) -&gt; 65 000</text>
  </svg>`;
}

function m3StandardForm() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Bentuk piawai A darab 10 kuasa n serta peraturan operasi">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Bentuk Piawai: A x 10^n  (Syarat: 1 &lt;= A &lt; 10)</text>
    <rect x="20" y="38" width="208" height="62" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="124" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Nombor Besar (&gt;= 10)</text>
    <text x="124" y="75" text-anchor="middle" font-size="10" fill="#0f172a">Titik gerak ke KIRI -&gt; n POSITIF</text>
    <text x="124" y="91" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">320 000 = 3.2 x 10^5</text>
    <rect x="242" y="38" width="208" height="62" rx="9" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
    <text x="346" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Nombor Kecil (&lt; 1)</text>
    <text x="346" y="75" text-anchor="middle" font-size="10" fill="#0f172a">Titik gerak ke KANAN -&gt; n NEGATIF</text>
    <text x="346" y="91" text-anchor="middle" font-size="10" font-weight="700" fill="#e11d48">0.000725 = 7.25 x 10^(-4)</text>
    <rect x="20" y="109" width="430" height="50" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
    <text x="235" y="129" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Operasi: (+) &amp; (-) samakan kuasa 10  |  (x) &amp; (/) guna hukum indeks</text>
    <text x="235" y="147" text-anchor="middle" font-size="10" fill="#334155">Sentiasa laras jawapan akhir supaya 1 &lt;= A &lt; 10 (cth: 32 x 10^-7 -&gt; 3.2 x 10^-6)</text>
  </svg>`;
}

function m3InterestCompare() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan pertumbuhan faedah mudah dengan faedah kompaun">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">Simpanan: Faedah Mudah vs Faedah Kompaun</text>
    <line x1="40" y1="145" x2="210" y2="145" stroke="#475569" stroke-width="1.8"/>
    <line x1="40" y1="44" x2="40" y2="145" stroke="#475569" stroke-width="1.8"/>
    <path d="M40 130 L195 92" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <path d="M40 130 Q125 112 195 52" fill="none" stroke="#059669" stroke-width="2.8"/>
    <text x="198" y="96" font-size="9.5" font-weight="700" fill="#2563eb">Mudah</text>
    <text x="198" y="55" font-size="9.5" font-weight="800" fill="#059669">Kompaun</text>
    <text x="120" y="160" text-anchor="middle" font-size="9.5" fill="#475569">Tempoh masa (t tahun)</text>
    <rect x="252" y="40" width="198" height="54" rx="9" fill="#eff6ff" stroke="#2563eb"/>
    <text x="351" y="59" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Faedah Mudah: I = Prt</text>
    <text x="351" y="79" text-anchor="middle" font-size="9.5" fill="#334155">Dikira atas prinsipal asal sahaja</text>
    <rect x="252" y="102" width="198" height="56" rx="9" fill="#ecfdf5" stroke="#059669"/>
    <text x="351" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Kompaun: MV = P(1 + r/n)^(nt)</text>
    <text x="351" y="142" text-anchor="middle" font-size="9.5" fill="#334155">Faedah menjana faedah berganda</text>
  </svg>`;
}

function m3RoiCostAvg() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus nilai pulangan pelaburan dan pemurataan kos seunit">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Pelaburan: Nilai Pulangan (ROI) &amp; Pemurataan Kos</text>
    <rect x="20" y="40" width="210" height="72" rx="9" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
    <text x="125" y="59" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Nilai Pulangan Pelaburan</text>
    <text x="125" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">ROI = (Jumlah Pulangan / Modal) x 100%</text>
    <text x="125" y="99" text-anchor="middle" font-size="9" fill="#475569">Pulangan = Dividen + Untung Modal</text>
    <rect x="242" y="40" width="208" height="72" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
    <text x="346" y="59" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Pemurataan Kos Seunit</text>
    <text x="346" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Kos Purata = Jumlah RM / Jumlah Unit</text>
    <text x="346" y="99" text-anchor="middle" font-size="9" fill="#475569">Beli konsisten setiap bulan kurangkan risiko</text>
    <rect x="20" y="122" width="430" height="36" rx="8" fill="#fffbeb" stroke="#d97706"/>
    <text x="235" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Risiko Tinggi -&gt; Potensi Pulangan Tinggi (Saham) | Risiko Rendah (Simpanan / ASB)</text>
  </svg>`;
}

function m3CreditLoan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pengurusan kad kredit dan pengiraan pinjaman kadar rata">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">Pengurusan Kredit, Kad Kredit &amp; Pinjaman</text>
    <rect x="20" y="40" width="208" height="114" rx="9" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/>
    <text x="124" y="61" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Kad Kredit (Kredit Pusingan)</text>
    <text x="124" y="83" text-anchor="middle" font-size="9.8" font-weight="700" fill="#059669">Bayar Penuh = 0% Caj Faedah</text>
    <text x="124" y="105" text-anchor="middle" font-size="9.5" fill="#0f172a">Bayaran Min = 5% baki atau RM50</text>
    <text x="124" y="125" text-anchor="middle" font-size="9.5" fill="#dc2626">Baki tertunggak kena caj 15%-18%</text>
    <text x="124" y="143" text-anchor="middle" font-size="9" fill="#475569">Lewat bayar: + caj 1% (min RM10)</text>
    <rect x="242" y="40" width="208" height="114" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
    <text x="346" y="61" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Pinjaman Kadar Rata (Kereta)</text>
    <text x="346" y="85" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">A = P + Prt</text>
    <text x="346" y="107" text-anchor="middle" font-size="9.5" fill="#334155">P = Harga - Pendahuluan</text>
    <text x="346" y="127" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">Ansuran Bulanan = A / (12t)</text>
    <text x="346" y="145" text-anchor="middle" font-size="9" fill="#475569">t dalam tahun, kadar r perpuluhan</text>
  </svg>`;
}

export const DIAGRAMS_M3_B1_B3 = {
  "m3-index-notation": m3IndexNotation,
  "m3-index-laws": m3IndexLaws,
  "m3-index-special": m3IndexSpecial,
  "m3-sig-figs": m3SigFigs,
  "m3-standard-form": m3StandardForm,
  "m3-interest-compare": m3InterestCompare,
  "m3-roi-cost-avg": m3RoiCostAvg,
  "m3-credit-loan": m3CreditLoan
};
