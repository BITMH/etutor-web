function trigPath(fn, x0, x1, toX, toY, steps = 48) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    pts.push(`${i === 0 ? "M" : "L"}${toX(x).toFixed(1)},${toY(fn(x)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function t5CongruencyTests() {
  const items = [
    ["SSS", "Tiga sisi sama", "#eff6ff", "#1e3a8a"],
    ["SAS", "Dua sisi, 1 sudut kandung", "#ecfdf5", "#065f46"],
    ["ASA", "Dua sudut, 1 sisi kandung", "#fffbeb", "#92400e"],
    ["AAS", "Dua sudut, 1 sisi bukan kandung", "#f5f3ff", "#5b21b6"],
    ["RHS", "Sudut 90, hipotenus, 1 sisi", "#fff1f2", "#9f1239"]
  ];
  const cards = items.map((c, i) => {
    const x = 18 + (i % 3) * 148;
    const y = i < 3 ? 44 : 104;
    return `<rect x="${x}" y="${y}" width="136" height="48" rx="9" fill="${c[2]}" stroke="#cbd5e1"/>
      <text x="${x + 68}" y="${y + 21}" text-anchor="middle" font-size="12" font-weight="800" fill="${c[3]}">${c[0]}</text>
      <text x="${x + 68}" y="${y + 38}" text-anchor="middle" font-size="9.5" fill="#334155">${c[1]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima syarat kekongruenan segi tiga">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">5 Syarat Kekongruenan Segi Tiga (Bentuk &amp; Saiz Sama)</text>
    ${cards}
  </svg>`;
}

function t5Enlargement() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pembesaran faktor skala k dan luas imej">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <circle cx="44" cy="142" r="4.5" fill="#dc2626"/>
    <text x="36" y="130" font-size="10.5" font-weight="800" fill="#dc2626">P</text>
    <polygon points="96,104 96,142 142,142" fill="#93c5fd" fill-opacity="0.45" stroke="#2563eb" stroke-width="2"/>
    <polygon points="148,66 148,142 240,142" fill="#34d399" fill-opacity="0.3" stroke="#059669" stroke-width="2.5"/>
    <line x1="44" y1="142" x2="156" y2="60" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <line x1="44" y1="142" x2="250" y2="142" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <text x="115" y="132" font-size="10" font-weight="800" fill="#1e3a8a">Objek</text>
    <text x="182" y="122" font-size="10.5" font-weight="800" fill="#065f46">Imej (k = 2)</text>
    <rect x="266" y="34" width="186" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="359" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Rumus Pembesaran</text>
    <text x="359" y="80" text-anchor="middle" font-size="10.5" fill="#0f172a">k = Jarak PA' / Jarak PA</text>
    <text x="359" y="102" text-anchor="middle" font-size="10.5" fill="#059669">Luas Imej = k^2 x Luas Objek</text>
    <text x="359" y="124" text-anchor="middle" font-size="9.5" fill="#e11d48">k &lt; 0: imej bertentangan arah P</text>
  </svg>`;
}

function t5CombinedTransform() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Susunan gabungan transformasi AB iaitu B dahulu kemudian A">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Gabungan Transformasi AB: Laksana B Dahulu!</text>
    <rect x="28" y="48" width="110" height="50" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <text x="83" y="77" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Objek P</text>
    <rect x="180" y="48" width="110" height="50" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <text x="235" y="77" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Imej 1: P'</text>
    <rect x="332" y="48" width="110" height="50" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <text x="387" y="77" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Imej 2: P''</text>
    <path d="M138 73 L176 73 M290 73 L328 73" stroke="#475569" stroke-width="2.4"/>
    <text x="157" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706">1. B</text>
    <text x="309" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">2. A</text>
    <rect x="36" y="114" width="398" height="40" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e11d48">Awas: Pada amnya, AB != BA (urutan dari kanan ke kiri!)</text>
  </svg>`;
}

function t5Tessellation() {
  const hex = (cx, cy, fill) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      pts.push(`${(cx + 24 * Math.cos(a)).toFixed(1)},${(cy + 24 * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="#334155" stroke-width="1.4"/>`;
  };
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pola teselasi heksagon kongruen tanpa celah atau tindihan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    ${hex(76, 66, "#bfdbfe")}${hex(112, 45, "#a7f3d0")}${hex(112, 87, "#fde68a")}
    ${hex(148, 66, "#bfdbfe")}${hex(76, 108, "#a7f3d0")}${hex(148, 108, "#fde68a")}
    <rect x="210" y="34" width="242" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="331" y="58" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d9488">Ciri Teselasi Geometri</text>
    <text x="331" y="82" text-anchor="middle" font-size="10" fill="#0f172a">1. Guna bentuk kongruen berulang</text>
    <text x="331" y="102" text-anchor="middle" font-size="10" fill="#0f172a">2. Tiada celah &amp; tiada tindihan</text>
    <text x="331" y="122" text-anchor="middle" font-size="10" fill="#1e3a8a">3. Terhasil drpd transformasi isometri</text>
  </svg>`;
}

function t5UnitCircleAstc() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat sukuan bulatan unit dan hukum tanda ASTC">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <circle cx="116" cy="90" r="58" fill="#f8fafc" stroke="#3b82f6" stroke-width="2"/>
    <line x1="44" y1="90" x2="188" y2="90" stroke="#475569" stroke-width="1.4"/><line x1="116" y1="20" x2="116" y2="160" stroke="#475569" stroke-width="1.4"/>
    <text x="142" y="66" font-size="11" font-weight="800" fill="#059669">I: Semua +</text>
    <text x="58" y="66" font-size="11" font-weight="800" fill="#2563eb">II: Sin +</text>
    <text x="58" y="118" font-size="11" font-weight="800" fill="#d97706">III: Tan +</text>
    <text x="142" y="118" font-size="11" font-weight="800" fill="#e11d48">IV: Kos +</text>
    <rect x="218" y="28" width="234" height="122" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="335" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Sudut Rujukan Sepadan (alfa)</text>
    <text x="335" y="72" text-anchor="middle" font-size="10" fill="#0f172a">Sukuan I: alfa = teta</text>
    <text x="335" y="90" text-anchor="middle" font-size="10" fill="#0f172a">Sukuan II: alfa = 180 - teta</text>
    <text x="335" y="108" text-anchor="middle" font-size="10" fill="#0f172a">Sukuan III: alfa = teta - 180</text>
    <text x="335" y="126" text-anchor="middle" font-size="10" fill="#0f172a">Sukuan IV: alfa = 360 - teta</text>
  </svg>`;
}

function t5SpecialAngles() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Nilai tepat sudut khas 30, 45 dan 60 darjah">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Sudut Khas Trigonometri &amp; Kaedah Mencari teta</text>
    <rect x="28" y="40" width="414" height="28" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="90" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Nisbah</text>
    <text x="195" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">30 darjah</text>
    <text x="300" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">45 darjah</text>
    <text x="400" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">60 darjah</text>
    <text x="90" y="86" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">sin</text>
    <text x="195" y="86" text-anchor="middle" font-size="11" fill="#0f172a">1/2</text>
    <text x="300" y="86" text-anchor="middle" font-size="11" fill="#0f172a">punca2 / 2</text>
    <text x="400" y="86" text-anchor="middle" font-size="11" fill="#0f172a">punca3 / 2</text>
    <text x="90" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">kos</text>
    <text x="195" y="108" text-anchor="middle" font-size="11" fill="#0f172a">punca3 / 2</text>
    <text x="300" y="108" text-anchor="middle" font-size="11" fill="#0f172a">punca2 / 2</text>
    <text x="400" y="108" text-anchor="middle" font-size="11" fill="#0f172a">1/2</text>
    <text x="90" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">tan</text>
    <text x="195" y="130" text-anchor="middle" font-size="11" fill="#0f172a">1 / punca3</text>
    <text x="300" y="130" text-anchor="middle" font-size="11" fill="#0f172a">1</text>
    <text x="400" y="130" text-anchor="middle" font-size="11" fill="#0f172a">punca3</text>
    <text x="235" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">Langkah cari teta: Tentukan tanda sukuan -&gt; Kira alfa (abaikan negatif) -&gt; Tukar ke sukuan</text>
  </svg>`;
}

function t5TrigGraphs() {
  const sinP = trigPath((x) => Math.sin(x), 0, Math.PI * 2, (x) => 38 + (x / (Math.PI * 2)) * 220, (y) => 92 - y * 44);
  const cosP = trigPath((x) => Math.cos(x), 0, Math.PI * 2, (x) => 38 + (x / (Math.PI * 2)) * 220, (y) => 92 - y * 44);
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf fungsi sinus dan kosinus bagi 0 hingga 360 darjah">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="38" y1="92" x2="266" y2="92" stroke="#475569" stroke-width="1.4"/><line x1="38" y1="30" x2="38" y2="152" stroke="#475569" stroke-width="1.4"/>
    <path d="${sinP}" fill="none" stroke="#2563eb" stroke-width="2.8"/>
    <path d="${cosP}" fill="none" stroke="#059669" stroke-width="2.4" stroke-dasharray="5 3"/>
    <text x="258" y="106" font-size="9.5" fill="#334155">360</text><text x="26" y="52" font-size="9.5" fill="#334155">1</text><text x="22" y="138" font-size="9.5" fill="#334155">-1</text>
    <rect x="280" y="28" width="172" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="366" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Graf Trigonometri Asas</text>
    <text x="366" y="72" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">y = sin x (mula di 0)</text>
    <text x="366" y="94" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">y = kos x (mula di 1)</text>
    <text x="366" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#e11d48">y = tan x: asimptot 90, 270</text>
    <text x="366" y="136" text-anchor="middle" font-size="9.5" fill="#475569">Tempoh sin/kos = 360, tan = 180</text>
  </svg>`;
}

function t5TrigAbc() {
  const s1 = trigPath((x) => Math.sin(x), 0, Math.PI * 2, (x) => 38 + (x / (Math.PI * 2)) * 210, (y) => 104 - y * 24);
  const s2 = trigPath((x) => 1.6 * Math.sin(2 * x) + 0.5, 0, Math.PI * 2, (x) => 38 + (x / (Math.PI * 2)) * 210, (y) => 104 - y * 24);
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kesan parameter a b dan c pada graf y = a sin bx + c">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="38" y1="104" x2="254" y2="104" stroke="#475569" stroke-width="1.3"/><line x1="38" y1="28" x2="38" y2="156" stroke="#475569" stroke-width="1.3"/>
    <path d="${s1}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="${s2}" fill="none" stroke="#e11d48" stroke-width="2.6"/>
    <rect x="268" y="28" width="184" height="122" rx="10" fill="#fff1f2" stroke="#fda4af"/>
    <text x="360" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">y = a sin(bx) + c</text>
    <text x="360" y="74" text-anchor="middle" font-size="10.5" fill="#0f172a">a = Amplitud (tinggi)</text>
    <text x="360" y="96" text-anchor="middle" font-size="10.5" fill="#0f172a">b = Bilangan kitaran (360/b)</text>
    <text x="360" y="118" text-anchor="middle" font-size="10.5" fill="#0f172a">c = Anjakan mencancang</text>
    <text x="360" y="138" text-anchor="middle" font-size="9.5" fill="#475569">Julat: [c - |a|, c + |a|]</text>
  </svg>`;
}

function t5HistogramPolygon() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Histogram menggunakan sempadan kelas dan poligon kekerapan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="40" y1="142" x2="256" y2="142" stroke="#475569" stroke-width="1.4"/><line x1="40" y1="26" x2="40" y2="145" stroke="#475569" stroke-width="1.4"/>
    <rect x="64" y="106" width="38" height="36" fill="#bfdbfe" stroke="#2563eb"/><rect x="102" y="64" width="38" height="78" fill="#93c5fd" stroke="#2563eb"/>
    <rect x="140" y="46" width="38" height="96" fill="#60a5fa" stroke="#2563eb"/><rect x="178" y="88" width="38" height="54" fill="#93c5fd" stroke="#2563eb"/>
    <polyline points="45,142 83,106 121,64 159,46 197,88 235,142" fill="none" stroke="#e11d48" stroke-width="2.5"/>
    <rect x="272" y="34" width="180" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="362" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Histogram &amp; Poligon</text>
    <text x="362" y="79" text-anchor="middle" font-size="10" fill="#0f172a">Paksi-x: Sempadan kelas</text>
    <text x="362" y="99" text-anchor="middle" font-size="10" fill="#0f172a">Poligon: guna titik tengah</text>
    <text x="362" y="119" text-anchor="middle" font-size="10" fill="#e11d48">Mesti tutup hujung (f = 0)</text>
  </svg>`;
}

function t5OgiveQuartiles() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Keluk ogif kekerapan longgokan dan kuartil">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="42" y1="142" x2="254" y2="142" stroke="#475569" stroke-width="1.4"/><line x1="42" y1="26" x2="42" y2="145" stroke="#475569" stroke-width="1.4"/>
    <path d="M42,142 C96,138 118,96 150,74 C182,52 204,36 240,34" fill="none" stroke="#0d9488" stroke-width="3"/>
    <line x1="42" y1="88" x2="132" y2="88" stroke="#d97706" stroke-dasharray="4 3"/><line x1="132" y1="88" x2="132" y2="142" stroke="#d97706" stroke-dasharray="4 3"/>
    <text x="132" y="156" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">Q2 (N/2)</text>
    <rect x="268" y="32" width="184" height="118" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="360" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Ogif &amp; Kuartil (Jumlah N)</text>
    <text x="360" y="78" text-anchor="middle" font-size="10" fill="#0f172a">Plot: Sempadan Atas vs F</text>
    <text x="360" y="98" text-anchor="middle" font-size="10" fill="#0f172a">Q1 pada 1/4 N  |  Q2 pada 1/2 N</text>
    <text x="360" y="118" text-anchor="middle" font-size="10" fill="#0f172a">Q3 pada 3/4 N  |  Persentil P_k</text>
  </svg>`;
}

function t5GroupedVariance() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus varians dan sisihan piawai data terkumpul">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Sukatan Serakan Data Terkumpul (Titik Tengah x)</text>
    <rect x="24" y="44" width="204" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="126" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Julat &amp; Min (x bar)</text>
    <text x="126" y="92" text-anchor="middle" font-size="10" fill="#0f172a">Julat = Titik tgh akhir - awal</text>
    <text x="126" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">Min = Jumlah(fx) / Jumlah f</text>
    <text x="126" y="136" text-anchor="middle" font-size="9.5" fill="#475569">JAK = Q3 - Q1 (dari ogif)</text>
    <rect x="242" y="44" width="204" height="110" rx="10" fill="#fff1f2" stroke="#fda4af"/>
    <text x="344" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Varians &amp; Sisihan Piawai</text>
    <text x="344" y="94" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Var = Sum(fx^2)/Sum(f) - min^2</text>
    <text x="344" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">Sisihan Piawai = punca(Varians)</text>
  </svg>`;
}

function t5CompareGrouped() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan dua set data terkumpul berdasarkan sisihan piawai">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">Membuat Keputusan: Set A vs Set B</text>
    <rect x="26" y="46" width="200" height="106" rx="10" fill="#ecfdf5" stroke="#10b981"/>
    <text x="126" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Sisihan Piawai Kecil</text>
    <text x="126" y="94" text-anchor="middle" font-size="10.5" fill="#0f172a">Data lebih rapat sekitar min</text>
    <text x="126" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Lebih Konsisten / Seragam</text>
    <rect x="244" y="46" width="200" height="106" rx="10" fill="#fffbeb" stroke="#d97706"/>
    <text x="344" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Sisihan Piawai Besar</text>
    <text x="344" y="94" text-anchor="middle" font-size="10.5" fill="#0f172a">Data lebih tersebar luas</text>
    <text x="344" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">Kurang Konsisten / Taburan Lebar</text>
  </svg>`;
}

function t5ModellingCycle() {
  const steps = ["1. Masalah", "2. Andaian", "3. Model", "4. Guna Math", "5. Tentu Sahkan", "6. Lapor"];
  const pills = steps.map((s, i) => {
    const x = 20 + (i % 3) * 148;
    const y = i < 3 ? 44 : 102;
    return `<rect x="${x}" y="${y}" width="134" height="40" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
      <text x="${x + 67}" y="${y + 24}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">${s}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Enam komponen kitaran pemodelan matematik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">6 Komponen Proses Pemodelan Matematik</text>
    ${pills}
    <text x="235" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0d9488">Jika model kurang tepat pada langkah 5, ulang semula langkah andaian &amp; pemboleh ubah</text>
  </svg>`;
}

function t5ModellingCurves() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan model linear, kuadratik dan eksponen">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Memilih Fungsi Model Terbaik: Linear, Kuadratik &amp; Eksponen</text>
    <rect x="18" y="46" width="138" height="106" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="87" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Linear</text>
    <text x="87" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">y = mx + c</text>
    <text x="87" y="118" text-anchor="middle" font-size="9.5" fill="#334155">Kadar perubahan malar</text>
    <rect x="166" y="46" width="138" height="106" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Kuadratik</text>
    <text x="235" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">y = ax^2 + bx + c</text>
    <text x="235" y="118" text-anchor="middle" font-size="9.5" fill="#334155">Ada nilai min / maks</text>
    <rect x="314" y="46" width="138" height="106" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="383" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Eksponen</text>
    <text x="383" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">y = C a^x</text>
    <text x="383" y="118" text-anchor="middle" font-size="9.5" fill="#334155">Faedah kompaun / bakteria</text>
  </svg>`;
}

export const DIAGRAMS_T5_B5_B8 = {
  "t5-congruency-tests": t5CongruencyTests,
  "t5-enlargement": t5Enlargement,
  "t5-combined-transform": t5CombinedTransform,
  "t5-tessellation": t5Tessellation,
  "t5-unit-circle-astc": t5UnitCircleAstc,
  "t5-special-angles": t5SpecialAngles,
  "t5-trig-graphs": t5TrigGraphs,
  "t5-trig-abc": t5TrigAbc,
  "t5-histogram-polygon": t5HistogramPolygon,
  "t5-ogive-quartiles": t5OgiveQuartiles,
  "t5-grouped-variance": t5GroupedVariance,
  "t5-compare-grouped": t5CompareGrouped,
  "t5-modelling-cycle": t5ModellingCycle,
  "t5-modelling-curves": t5ModellingCurves
};
