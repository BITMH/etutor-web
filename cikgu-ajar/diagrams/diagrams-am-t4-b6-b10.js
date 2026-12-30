function amLinearBestfit() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Garis penyuaian terbaik dan pintasan Y = mX + c">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="48" y1="142" x2="236" y2="142" stroke="#475569" stroke-width="1.4"/><line x1="48" y1="24" x2="48" y2="145" stroke="#475569" stroke-width="1.4"/>
    <line x1="48" y1="126" x2="220" y2="38" stroke="#2563eb" stroke-width="2.6"/>
    <circle cx="72" cy="110" r="3.5" fill="#dc2626"/><circle cx="110" cy="96" r="3.5" fill="#dc2626"/>
    <circle cx="148" cy="72" r="3.5" fill="#dc2626"/><circle cx="192" cy="54" r="3.5" fill="#dc2626"/>
    <rect x="252" y="30" width="200" height="118" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="352" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Garis Penyuaian Terbaik</text>
    <text x="352" y="78" text-anchor="middle" font-size="10" fill="#0f172a">Seimbang titik atas &amp; bawah</text>
    <text x="352" y="100" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">Y = mX + c</text>
    <text x="352" y="122" text-anchor="middle" font-size="9.5" fill="#334155">m = Kecerunan | c = Pintasan-Y</text>
  </svg>`;
}

function amLinearConvert() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Menukar persamaan tak linear kepada bentuk linear Y = mX + c">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">Penukaran Tak Linear kepada Bentuk Linear Y = mX + c</text>
    <rect x="24" y="46" width="200" height="106" rx="10" fill="#f0fdfa" stroke="#5eead4"/>
    <text x="124" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">Kuasa / Pecahan</text>
    <text x="124" y="92" text-anchor="middle" font-size="10" fill="#0f172a">y = ax^2 + bx =&gt; bahagi x</text>
    <text x="124" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">(y/x) = a(x) + b</text>
    <text x="124" y="136" text-anchor="middle" font-size="9.5" fill="#334155">Y = y/x, X = x, m = a, c = b</text>
    <rect x="244" y="46" width="202" height="106" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="345" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Bentuk Eksponen y = p q^x</text>
    <text x="345" y="92" text-anchor="middle" font-size="10" fill="#0f172a">Ambil log_10 kedua belah:</text>
    <text x="345" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706">log y = (log q)x + log p</text>
    <text x="345" y="136" text-anchor="middle" font-size="9.5" fill="#334155">m = log q  |  c = log p</text>
  </svg>`;
}

function amLinearApps() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Menentusah data eksperimen dan interpolasi hukum linear">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Langkah Eksperimen Hukum Linear</text>
    <rect x="22" y="48" width="132" height="58" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="88" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">1. Bina Jadual X, Y</text>
    <text x="88" y="90" text-anchor="middle" font-size="9.5" fill="#0f172a">Ikut skala kertas graf</text>
    <rect x="169" y="48" width="132" height="58" rx="9" fill="#fffbeb" stroke="#d97706"/>
    <text x="235" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">2. Garis Lurus Terbaik</text>
    <text x="235" y="90" text-anchor="middle" font-size="9.5" fill="#0f172a">Baca c &amp; kira m dr graf</text>
    <rect x="316" y="48" width="132" height="58" rx="9" fill="#ecfdf5" stroke="#059669"/>
    <text x="382" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">3. Cari Pemalar</text>
    <text x="382" y="90" text-anchor="middle" font-size="9.5" fill="#0f172a">Bandingkan dgn m &amp; c</text>
    <text x="235" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#e11d48">Tip: Ambil dua titik jauh di atas garis penyuaian terbaik untuk mengira kecerunan m</text>
  </svg>`;
}

function amLineDivisor() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus pembahagi tembereng garis nisbah m kepada n">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="56" y1="88" x2="232" y2="50" stroke="#2563eb" stroke-width="2.8"/>
    <circle cx="56" cy="88" r="4.5" fill="#1e3a8a"/><circle cx="160" cy="65.5" r="5" fill="#dc2626"/><circle cx="232" cy="50" r="4.5" fill="#059669"/>
    <text x="42" y="108" font-size="10" font-weight="800" fill="#1e3a8a">A(x1,y1)</text>
    <text x="150" y="52" font-size="10" font-weight="800" fill="#dc2626">P(x,y)</text>
    <text x="206" y="70" font-size="10" font-weight="800" fill="#059669">B(x2,y2)</text>
    <text x="108" y="96" font-size="10" font-weight="800" fill="#d97706">m</text><text x="196" y="76" font-size="10" font-weight="800" fill="#d97706">n</text>
    <rect x="256" y="34" width="194" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="353" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Pembahagi Tembereng</text>
    <text x="353" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">x = (nx1 + mx2)/(m + n)</text>
    <text x="353" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">y = (ny1 + my2)/(m + n)</text>
    <text x="353" y="128" text-anchor="middle" font-size="9.5" fill="#e11d48">Awas: darab silang m &amp; n!</text>
  </svg>`;
}

function amParallelPerp() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Garis lurus selari m1 sama dengan m2 dan serenjang m1 m2 sama dengan negatif satu">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/><rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Garis Selari</text>
    <line x1="42" y1="126" x2="188" y2="54" stroke="#2563eb" stroke-width="2.6"/><line x1="42" y1="150" x2="188" y2="78" stroke="#2563eb" stroke-width="2.6"/>
    <text x="116" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">m1 = m2</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Garis Serenjang (90 deg)</text>
    <line x1="286" y1="138" x2="418" y2="50" stroke="#059669" stroke-width="2.6"/><line x1="306" y1="48" x2="404" y2="142" stroke="#e11d48" stroke-width="2.6"/>
    <text x="354" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">m1 x m2 = -1</text>
  </svg>`;
}

function amShoelaceArea() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kaedah tali kasut luas poligon koordinat">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <polygon points="46,132 82,48 186,62 156,142" fill="#93c5fd" fill-opacity="0.35" stroke="#2563eb" stroke-width="2.4"/>
    <text x="116" y="100" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Ikut Tertib</text>
    <text x="116" y="116" text-anchor="middle" font-size="9.5" fill="#1e3a8a">(Lawan Jam)</text>
    <rect x="220" y="26" width="232" height="126" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="336" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#0d9488">Rumus Tali Kasut (Luas)</text>
    <text x="336" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">L = 1/2 | x1  x2  x3  x1 |</text>
    <text x="336" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">        | y1  y2  y3  y1 |</text>
    <text x="336" y="118" text-anchor="middle" font-size="9.5" fill="#e11d48">Wajib tutup balik titik pertama</text>
    <text x="336" y="136" text-anchor="middle" font-size="9.5" fill="#059669">Luas = 0 bermaksud titik segaris</text>
  </svg>`;
}

function amLocusCoord() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Persamaan lokus titik bergerak pada satah Cartes">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <circle cx="116" cy="88" r="50" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="5 3"/>
    <circle cx="116" cy="88" r="4" fill="#dc2626"/><line x1="116" y1="88" x2="152" y2="54" stroke="#059669" stroke-width="2"/>
    <text x="108" y="102" font-size="9.5" font-weight="800" fill="#dc2626">A(a,b)</text><text x="155" y="52" font-size="9.5" font-weight="800" fill="#059669">P(x,y)</text>
    <rect x="220" y="28" width="232" height="122" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="336" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Dua Jenis Lokus Utama</text>
    <text x="336" y="76" text-anchor="middle" font-size="10" fill="#0f172a">1. PA = r  (Bulatan pusat A)</text>
    <text x="336" y="98" text-anchor="middle" font-size="10" fill="#0f172a">2. PA = PB  (Pembahagi 2 serenjang)</text>
    <text x="336" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#e11d48">3. PA : PB = m : n  (Kuasa dua kedua)</text>
  </svg>`;
}

function amVectorBasics() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Konsep vektor, magnitud, vektor negatif dan selari">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="44" y1="126" x2="188" y2="52" stroke="#2563eb" stroke-width="3.2"/>
    <polygon points="188,52 174,53 180,65" fill="#2563eb"/>
    <text x="116" y="76" font-size="11" font-weight="800" fill="#2563eb">Vektor AB = a</text>
    <line x1="68" y1="148" x2="212" y2="74" stroke="#059669" stroke-width="2.4" stroke-dasharray="5 3"/>
    <text x="154" y="126" font-size="10" font-weight="800" fill="#059669">Vektor Selari = k a</text>
    <rect x="234" y="28" width="218" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="343" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Sifat Asas Vektor</text>
    <text x="343" y="76" text-anchor="middle" font-size="10" fill="#0f172a">Ada MAGNITUD dan ARAH</text>
    <text x="343" y="98" text-anchor="middle" font-size="10" fill="#e11d48">Vektor BA = -AB</text>
    <text x="343" y="120" text-anchor="middle" font-size="10" fill="#059669">Segaris: AB = k BC (kongsi B)</text>
  </svg>`;
}

function amVectorAdd() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hukum segi tiga penambahan vektor AB + BC = AC">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="56" y1="132" x2="178" y2="132" stroke="#2563eb" stroke-width="2.8"/>
    <line x1="178" y1="132" x2="196" y2="48" stroke="#0d9488" stroke-width="2.8"/>
    <line x1="56" y1="132" x2="196" y2="48" stroke="#e11d48" stroke-width="3"/>
    <text x="44" y="144" font-size="10" font-weight="800" fill="#0f172a">A</text><text x="182" y="144" font-size="10" font-weight="800" fill="#0f172a">B</text><text x="198" y="44" font-size="10" font-weight="800" fill="#0f172a">C</text>
    <text x="112" y="148" font-size="10" font-weight="800" fill="#2563eb">a</text><text x="194" y="94" font-size="10" font-weight="800" fill="#0d9488">b</text><text x="108" y="80" font-size="10.5" font-weight="800" fill="#e11d48">a + b</text>
    <rect x="234" y="28" width="218" height="122" rx="10" fill="#fff1f2" stroke="#fda4af"/>
    <text x="343" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Hukum Segi Tiga</text>
    <text x="343" y="78" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">AB + BC = AC</text>
    <text x="343" y="104" text-anchor="middle" font-size="10" fill="#1e3a8a">Titik sama bersebelahan bergabung</text>
    <text x="343" y="126" text-anchor="middle" font-size="10" fill="#059669">AB = OB - OA (akhir - awal)</text>
  </svg>`;
}

function amVectorCartes() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Vektor dalam satah Cartes magnitud dan vektor unit">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="48" y1="138" x2="212" y2="138" stroke="#475569" stroke-width="1.3"/><line x1="48" y1="26" x2="48" y2="142" stroke="#475569" stroke-width="1.3"/>
    <line x1="48" y1="138" x2="176" y2="54" stroke="#2563eb" stroke-width="3"/><line x1="48" y1="138" x2="176" y2="138" stroke="#059669" stroke-dasharray="4 3"/><line x1="176" y1="138" x2="176" y2="54" stroke="#d97706" stroke-dasharray="4 3"/>
    <text x="112" y="154" font-size="10" font-weight="800" fill="#059669">x i</text><text x="182" y="98" font-size="10" font-weight="800" fill="#d97706">y j</text>
    <rect x="228" y="28" width="224" height="122" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="340" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Satah Cartes (x i + y j)</text>
    <text x="340" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Magnitud |r| = punca(x^2 + y^2)</text>
    <text x="340" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Vektor Unit r^ = (x i + y j) / |r|</text>
    <text x="340" y="126" text-anchor="middle" font-size="9.5" fill="#475569">Panjang vektor unit = 1</text>
  </svg>`;
}

function amSineRule() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Petua Sinus dan kes berambiguiti">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <polygon points="46,138 194,138 144,44" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
    <line x1="144" y1="44" x2="96" y2="138" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="36" y="142" font-size="10" font-weight="800" fill="#0f172a">A</text><text x="198" y="142" font-size="10" font-weight="800" fill="#0f172a">B</text><text x="142" y="38" font-size="10" font-weight="800" fill="#0f172a">C</text>
    <rect x="228" y="28" width="224" height="122" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="340" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Petua Sinus &amp; Kes Ambiguiti</text>
    <text x="340" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">a / sin A = b / sin B = c / sin C</text>
    <text x="340" y="102" text-anchor="middle" font-size="10" fill="#e11d48">Kes Ambiguiti (2 segi tiga):</text>
    <text x="340" y="122" text-anchor="middle" font-size="10" fill="#0f172a">Sudut C_cakah = 180 - C_tirus</text>
  </svg>`;
}

function amCosineRule() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Petua Kosinus sisi dan sudut">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <polygon points="46,138 196,138 92,48" fill="#ecfdf5" stroke="#059669" stroke-width="2.4"/>
    <text x="116" y="152" font-size="10" font-weight="800" fill="#059669">c</text><text x="58" y="92" font-size="10" font-weight="800" fill="#059669">b</text><text x="150" y="90" font-size="10" font-weight="800" fill="#e11d48">a</text>
    <rect x="224" y="28" width="228" height="122" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="338" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Petua Kosinus</text>
    <text x="338" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">a^2 = b^2 + c^2 - 2bc kos A</text>
    <text x="338" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">kos A = (b^2 + c^2 - a^2)/(2bc)</text>
    <text x="338" y="128" text-anchor="middle" font-size="9.5" fill="#334155">Guna bila diberi SAS atau SSS</text>
  </svg>`;
}

function amTriangleArea() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Luas segi tiga satu per dua ab sin C dan Rumus Heron">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Dua Rumus Luas Segi Tiga</text>
    <rect x="24" y="44" width="202" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="125" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Diberi 2 Sisi &amp; 1 Sudut (SAS)</text>
    <text x="125" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Luas = 1/2 a b sin C</text>
    <text x="125" y="128" text-anchor="middle" font-size="9.5" fill="#334155">C ialah sudut di antara sisi a dan b</text>
    <rect x="244" y="44" width="202" height="110" rx="10" fill="#f5f3ff" stroke="#c4b5fd"/>
    <text x="345" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">Rumus Heron (Diberi 3 Sisi)</text>
    <text x="345" y="94" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">s = (a + b + c) / 2</text>
    <text x="345" y="120" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7c3aed">L = punca(s(s-a)(s-b)(s-c))</text>
  </svg>`;
}

function amTriangle3d() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aplikasi segi tiga tiga dimensi dan sudut dongak">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <polygon points="46,138 192,138 158,96" fill="#bfdbfe" fill-opacity="0.45" stroke="#2563eb" stroke-width="2"/>
    <polygon points="158,96 158,34 46,138" fill="#fde68a" fill-opacity="0.45" stroke="#d97706" stroke-width="2"/>
    <text x="164" y="38" font-size="10" font-weight="800" fill="#92400e">Puncak T</text>
    <rect x="224" y="28" width="228" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="338" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Strategi Masalah 3D</text>
    <text x="338" y="74" text-anchor="middle" font-size="10" fill="#0f172a">1. Cari panjang di satah tapak dahulu</text>
    <text x="338" y="96" text-anchor="middle" font-size="10" fill="#0f172a">2. Guna garis sepunya ke segi tiga tegak</text>
    <text x="338" y="118" text-anchor="middle" font-size="10" fill="#e11d48">3. Sudut terbesar bertentangan sisi terpanjang</text>
  </svg>`;
}

function amIndexNumber() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Nombor indeks dan petua rantaian indeks">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Nombor Indeks I = (Q_1 / Q_0) x 100</text>
    <rect x="24" y="44" width="200" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="124" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Tafsiran Nilai I</text>
    <text x="124" y="94" text-anchor="middle" font-size="10.5" fill="#059669">I = 125 =&gt; Naik 25%</text>
    <text x="124" y="116" text-anchor="middle" font-size="10.5" fill="#e11d48">I = 88 =&gt; Turun 12%</text>
    <text x="124" y="138" text-anchor="middle" font-size="9.5" fill="#334155">Tahun asas sentiasa bernilai 100</text>
    <rect x="244" y="44" width="202" height="110" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="345" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Petua Rantaian (3 Tahun)</text>
    <text x="345" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">I_(C/A) = (I_(C/B) x I_(B/A)) / 100</text>
    <text x="345" y="128" text-anchor="middle" font-size="9.5" fill="#047857">Darab kedua indeks, bahagi 100</text>
  </svg>`;
}

function amCompositeIndex() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus indeks gubahan dan pemberat">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">Indeks Gubahan I_bar &amp; Kiraan Kos Keseluruhan</text>
    <rect x="28" y="44" width="414" height="44" rx="9" fill="#fffbeb" stroke="#fbbf24"/>
    <text x="235" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">I_bar = Jumlah (I_i x w_i) / Jumlah w_i</text>
    <rect x="28" y="98" width="200" height="56" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="128" y="120" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Pemberat w boleh berupa:</text>
    <text x="128" y="138" text-anchor="middle" font-size="9.5" fill="#0f172a">Nisbah, %, sudut carta pai, bil. unit</text>
    <rect x="242" y="98" width="200" height="56" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="342" y="120" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Kiraan Kos Gubahan:</text>
    <text x="342" y="138" text-anchor="middle" font-size="9.5" fill="#0f172a">Kos Tahun Baru = (I_bar / 100) x Kos Asal</text>
  </svg>`;
}

export const DIAGRAMS_AM_T4_B6_B10 = {
  "am-linear-bestfit": amLinearBestfit,
  "am-linear-convert": amLinearConvert,
  "am-linear-apps": amLinearApps,
  "am-line-divisor": amLineDivisor,
  "am-parallel-perp": amParallelPerp,
  "am-shoelace-area": amShoelaceArea,
  "am-locus-coord": amLocusCoord,
  "am-vector-basics": amVectorBasics,
  "am-vector-add": amVectorAdd,
  "am-vector-cartes": amVectorCartes,
  "am-sine-rule": amSineRule,
  "am-cosine-rule": amCosineRule,
  "am-triangle-area": amTriangleArea,
  "am-triangle-3d": amTriangle3d,
  "am-index-number": amIndexNumber,
  "am-composite-index": amCompositeIndex
};
