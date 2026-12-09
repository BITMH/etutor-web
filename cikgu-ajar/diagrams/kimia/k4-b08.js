function k4B08AtomLogamAloi() {
  const pure = [42, 74, 106, 138, 170].flatMap((cx) =>
    [54, 82].map((cy) => `<circle cx="${cx}" cy="${cy}" r="13" fill="#dbeafe" stroke="#2563eb"/>`)
  ).join("");
  const alloy = [268, 302, 336, 370, 404].map((cx) =>
    `<circle cx="${cx}" cy="54" r="13" fill="#fef3c7" stroke="#d97706"/>`
  ).join("") + [264, 294, 366, 398].map((cx) =>
    `<circle cx="${cx}" cy="84" r="13" fill="#fef3c7" stroke="#d97706"/>`
  ).join("") + `<circle cx="330" cy="82" r="18" fill="#ef4444" stroke="#991b1b"/>`;
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Susunan atom logam tulen seragam yang mudah menggelongsor berbanding aloi dengan atom asing berlainan saiz">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Susunan Atom: Logam Tulen vs Aloi</text>
    <rect x="16" y="32" width="212" height="128" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    ${pure}
    <text x="122" y="114" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">LOGAM TULEN (1 jenis atom)</text>
    <text x="122" y="130" text-anchor="middle" font-size="7.8" fill="#0f172a">Saiz seragam, tersusun teratur berlapis</text>
    <text x="122" y="144" text-anchor="middle" font-size="7.8" fill="#1d4ed8">Lapisan mudah menggelongsor -&gt; mulur &amp; tempa</text>
    <rect x="242" y="32" width="212" height="128" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    ${alloy}
    <text x="348" y="114" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">ALOI (+ Atom Asing)</text>
    <text x="348" y="130" text-anchor="middle" font-size="7.8" fill="#0f172a">Atom asing saiz berbeza ganggu susunan</text>
    <text x="348" y="144" text-anchor="middle" font-size="7.8" fill="#b91c1c">Halang lapisan menggelongsor -&gt; lebih keras!</text>
  </svg>`;
}

function k4B08Eksperimen81() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Eksperimen 8.1 bahagian A ujian ketahanan kakisan dan bahagian B ujian kekerasan menggunakan pemberat 1 kg">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Eksperimen 8.1: Kakisan (8.1A) &amp; Kekerasan Bahan (8.1B)</text>
    <rect x="16" y="34" width="212" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">8.1A: Ketahanan Kakisan</text>
    <text x="24" y="68" font-size="7.8" fill="#0f172a">Keluli nirkarat vs Besi (gosok kertas pasir)</text>
    <text x="24" y="82" font-size="7.8" fill="#0f172a">Rendam 80.0 cm^3 air suling selama 1 minggu</text>
    <text x="24" y="100" font-size="7.8" font-weight="700" fill="#991b1b">Besi: Berkarat perang</text>
    <text x="24" y="115" font-size="7.8" font-weight="700" fill="#065f46">Keluli nirkarat: Tiada karat (tahan)</text>
    <text x="24" y="136" font-size="7.4" fill="#334155">Tujuan kertas pasir: Singkir lapisan oksida</text>
    <rect x="242" y="34" width="212" height="126" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="348" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">8.1B: Kekerasan Bola Keluli</text>
    <text x="250" y="68" font-size="7.8" fill="#0f172a">Pemberat 1 kg digantung 50.0 cm tinggi</text>
    <text x="250" y="82" font-size="7.8" fill="#0f172a">Jatuh atas bola keluli (blok gangsa vs Cu)</text>
    <text x="250" y="100" font-size="7.8" fill="#0f172a">Ulang 3 kali tempat berlainan (purata d)</text>
    <text x="250" y="118" font-size="7.8" font-weight="700" fill="#065f46">Gangsa: Diameter lekuk lebih KECIL</text>
    <text x="250" y="136" font-size="7.4" font-weight="800" fill="#b45309">Semakin kecil lekuk, semakin KERAS!</text>
  </svg>`;
}

function k4B08JadualAloi() {
  const rows = [
    ["Duralumin", "93% Al, 3% Cu, 3% Mg, 1% Mn", "Ringan, kuat: Kapal terbang, kabel", "#eff6ff", 34],
    ["Gangsa", "90% Cu, 10% Sn (Stanum)", "Tugu Negara, pingat, piala", "#fef3c7", 54],
    ["Loyang", "70% Cu, 30% Zn", "Berkilat: Alatan muzik, tombol", "#ecfdf5", 74],
    ["Keluli", "98% Fe, 0.2-2% C", "Bangunan, landasan, kereta", "#f8fafc", 94],
    ["Keluli nirkarat", "73% Fe, 18% Cr, 8% Ni, 1% C", "Kalis karat: Sudu, singki, bedah", "#f3e8ff", 114],
    ["Piuter", "95% Sn, 3.5% Sb, 1.5% Cu", "Perhiasan, piala, cenderamata", "#e0f2fe", 134]
  ].map(([n, c, u, bg, y]) =>
    `<rect x="16" y="${y}" width="438" height="17" rx="4" fill="${bg}"/>
     <text x="22" y="${y + 11.5}" font-size="7.8" font-weight="800" fill="#1e3a8a">${n}</text>
     <text x="108" y="${y + 11.5}" font-size="7.5" font-weight="700" fill="#0f172a">${c}</text>
     <text x="448" y="${y + 11.5}" text-anchor="end" font-size="7.4" fill="#334155">${u}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual 8.3 komposisi dan kegunaan enam aloi utama serta emas 18 K dan superkonduktor Maglev">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Jadual 8.3: 6 Aloi Utama, Maglev &amp; Emas 18 K</text>
    ${rows}
    <text x="235" y="162" text-anchor="middle" font-size="7.7" font-weight="700" fill="#991b1b">Emas 18 K = 75% Au + 25% Cu (keras) | Aloi superkonduktor = rintangan 0 Ohm (kereta api Maglev)</text>
  </svg>`;
}

function k4B08EmpatKaca() {
  const g = [
    ["1. Silika Terlakur", "SiO2 tulen (~1800 C)", "Tak kembang banyak: kanta teleskop", "#eff6ff", 16, 36],
    ["2. Soda Kapur", "SiO2 + Na2CO3 + CaCO3", "~1000 C, mudah bentuk, retak haba", "#fef3c7", 242, 36],
    ["3. Borosilikat", "+ B2O3 + Al2O3", "Tahan kejutan terma: bikar makmal", "#ecfdf5", 16, 86],
    ["4. Kaca Plumbum", "+ PbO (ganti Ca)", "Indeks biasan tinggi: prisma (TOKSK!)", "#fee2e2", 242, 86]
  ].map(([t, c, u, bg, x, y]) =>
    `<rect x="${x}" y="${y}" width="212" height="44" rx="7" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 10}" y="${y + 14}" font-size="8.6" font-weight="800" fill="#1e3a8a">${t}</text>
     <text x="${x + 10}" y="${y + 27}" font-size="7.6" font-weight="700" fill="#0f172a">${c}</text>
     <text x="${x + 10}" y="${y + 39}" font-size="7.4" fill="#334155">${u}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat jenis kaca industri berasaskan silika SiO2 serta lima sifat asas kaca">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Asas Silika (SiO2) &amp; 4 Jenis Kaca Industri</text>
    ${g}
    <rect x="16" y="136" width="438" height="24" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="235" y="151" text-anchor="middle" font-size="7.7" font-weight="700" fill="#0f172a">5 Sifat Asas Kaca (Rajah 8.8): Keras &amp; rapuh, lengai kimia, lut sinar, kalis air, penebat haba &amp; elektrik</text>
  </svg>`;
}

function k4B08IkatanSeramik() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga jenis sebatian pembentuk seramik serta hubungan ikatan ion dan kovalen kuat terhadap sifat seramik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Struktur Atom Seramik: Keras Tetapi Rapuh &amp; Penebat</text>
    <rect x="16" y="34" width="438" height="36" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="48" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">Definisi: Pepejal bukan organik &amp; bukan logam dikeraskan pada suhu tinggi</text>
    <text x="235" y="62" text-anchor="middle" font-size="7.8" fill="#0f172a">3 Sebatian: Logam (Al2O3)  |  Bukan logam (TiC)  |  Separa logam (SiC)</text>
    <rect x="16" y="78" width="212" height="82" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="122" y="94" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">Keras Tetapi Rapuh (Rajah 8.9)</text>
    <text x="24" y="111" font-size="7.8" fill="#0f172a">Ikatan ion &amp; kovalen KUAT antara atom</text>
    <text x="24" y="126" font-size="7.8" fill="#0f172a">-&gt; Takat lebur tinggi &amp; tahan mampatan</text>
    <text x="24" y="141" font-size="7.8" fill="#b91c1c">Bila dikenakan daya, atom GAGAL gelongsor</text>
    <text x="24" y="153" font-size="7.6" fill="#991b1b">-&gt; Ikatan putus &amp; pecah (rapuh!)</text>
    <rect x="242" y="78" width="212" height="82" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="348" y="94" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Penebat &amp; Lengai Kimia</text>
    <text x="250" y="114" font-size="7.8" fill="#0f172a">TIADA elektron bebas bergerak</text>
    <text x="250" y="129" font-size="7.8" fill="#0f172a">-&gt; Penebat haba &amp; elektrik cemerlang</text>
    <text x="250" y="146" font-size="7.8" fill="#047857">Tidak berkarat &amp; tahan asid/alkali</text>
  </svg>`;
}

function k4B08SeramikTradTermaju() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan seramik tradisional kaolin dengan seramik termaju dalam perubatan, brek dan elektrik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Seramik Tradisional (Kaolin) vs Seramik Termaju (Jadual 8.5)</text>
    <rect x="16" y="34" width="212" height="126" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="122" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Seramik Tradisional</text>
    <text x="24" y="68" font-size="7.8" font-weight="700" fill="#0f172a">Tanah liat Kaolin (Al2O3.2SiO2.2H2O)</text>
    <text x="24" y="83" font-size="7.8" fill="#334155">+ air jadi lembut -&gt; bentuk &amp; bakar</text>
    <text x="24" y="99" font-size="7.8" fill="#0f172a">2 oksida utama: Al2O3 &amp; SiO2</text>
    <text x="24" y="114" font-size="7.8" fill="#0f172a">Warna perang akibat ion Fe3+</text>
    <text x="24" y="134" font-size="7.8" font-weight="700" fill="#78350f">Produk: Batu-bata, tembikar, jubin</text>
    <rect x="242" y="34" width="212" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="348" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Seramik Termaju (Jadual 8.5)</text>
    <text x="250" y="68" font-size="7.7" fill="#0f172a">Zirkonia: Implan gigi | Alumina: Tulang lutut</text>
    <text x="250" y="83" font-size="7.7" fill="#0f172a">Silikon karbida (SiC): Cakera pemotong &amp; brek</text>
    <text x="250" y="98" font-size="7.7" fill="#0f172a">Tungsten karbida: Cincin tahan lelasan</text>
    <text x="250" y="113" font-size="7.7" fill="#0f172a">Superkonduktor seramik: Mesin MRI</text>
    <text x="250" y="134" font-size="7.7" font-weight="700" fill="#1d4ed8">Enjin jet &amp; penebat voltan tinggi</text>
  </svg>`;
}

function k4B08KompositAsas() {
  const c = [
    ["Konkrit Diperkukuhkan", "Matriks: Konkrit | Pengukuhan: Keluli", "Konkrit asal lemah regangan; tetulang keluli tahan regangan (jambatan)", "#eff6ff", "#1e3a8a", 34],
    ["Kaca Gentian", "Matriks: Plastik | Pengukuhan: Gentian kaca", "Plastik asal lembut/mudah bakar -&gt; kuat, ringan, tahan hentak (topi keledar)", "#ecfdf5", "#065f46", 76],
    ["Gentian Optik (3 Lapis)", "Teras SiO2 + Salutan kaca/plastik + Jaket", "Pantulan dalam penuh hantar data (LAN &amp; kamera); kekuatan mampatan tinggi", "#fef3c7", "#92400e", 118]
  ].map(([t, m, d, bg, fg, y]) =>
    `<rect x="16" y="${y}" width="438" height="36" rx="7" fill="${bg}" stroke="#cbd5e1"/>
     <text x="24" y="${y + 13}" font-size="8.6" font-weight="800" fill="${fg}">${t}  —  <tspan font-weight="700" fill="#0f172a">${m}</tspan></text>
     <text x="24" y="${y + 27}" font-size="7.6" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Komponen bahan komposit konkrit diperkukuhkan, kaca gentian dan gentian optik tiga lapisan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Bahan Komposit (Matriks + Pengukuhan): 3 Contoh Utama</text>
    ${c}
  </svg>`;
}

function k4B08FotokromikYbco() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Mekanisme kaca fotokromik dengan AgCl dan CuCl serta superkonduktor seramik YBCO pada suhu kriogenik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">Kaca Fotokromik (AgCl + CuCl) &amp; Superkonduktor YBCO</text>
    <rect x="16" y="34" width="212" height="126" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="122" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Kaca Fotokromik (Rajah 8.14)</text>
    <text x="24" y="68" font-size="7.7" fill="#0f172a">Matriks: Kaca (asal tak serap UV)</text>
    <text x="24" y="82" font-size="7.7" fill="#0f172a">Pengukuhan: Hablur AgCl &amp; CuCl</text>
    <text x="24" y="99" font-size="7.7" font-weight="700" fill="#78350f">Cahaya matahari (UV): Atom Ag gelap</text>
    <text x="24" y="114" font-size="7.7" font-weight="700" fill="#065f46">Malap: CuCl mangkin pulih lut sinar</text>
    <text x="24" y="136" font-size="7.5" fill="#334155">Guna: Tingkap kereta, kanta kamera</text>
    <rect x="242" y="34" width="212" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="348" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Superkonduktor YBCO (Rajah 8.15)</text>
    <text x="250" y="68" font-size="7.7" fill="#0f172a">Itrium Barium Kuprum Oksida (YBCO)</text>
    <text x="250" y="83" font-size="7.7" fill="#0f172a">Sejuk dgn N2 / He cecair (kriogenik)</text>
    <text x="250" y="100" font-size="7.8" font-weight="800" fill="#1d4ed8">Rintangan elektrik = 0 Ohm!</text>
    <text x="250" y="116" font-size="7.7" fill="#0f172a">Supermagnet ringan &amp; amat kuat</text>
    <text x="250" y="136" font-size="7.5" font-weight="700" fill="#1e3a8a">Guna: Pemecut zarah, NMR, mesin MRI</text>
  </svg>`;
}

export const DIAGRAMS_K4_B08 = {
  "k4-b08-atom-logam-aloi": k4B08AtomLogamAloi,
  "k4-b08-eksperimen-8-1": k4B08Eksperimen81,
  "k4-b08-jadual-aloi": k4B08JadualAloi,
  "k4-b08-empat-kaca": k4B08EmpatKaca,
  "k4-b08-ikatan-seramik": k4B08IkatanSeramik,
  "k4-b08-seramik-trad-termaju": k4B08SeramikTradTermaju,
  "k4-b08-komposit-asas": k4B08KompositAsas,
  "k4-b08-fotokromik-ybco": k4B08FotokromikYbco
};
