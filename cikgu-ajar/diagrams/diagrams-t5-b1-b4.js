function varCurve(fn, x0, x1, toX, toY, steps = 32) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    pts.push(`${i === 0 ? "M" : "L"}${toX(x).toFixed(1)},${toY(fn(x)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function t5DirectVariation() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf ubahan langsung y melawan x dan y melawan x kuasa dua">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/><rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">y berubah langsung dgn x</text>
    <line x1="42" y1="142" x2="206" y2="142" stroke="#475569" stroke-width="1.4"/><line x1="42" y1="34" x2="42" y2="145" stroke="#475569" stroke-width="1.4"/>
    <line x1="42" y1="142" x2="188" y2="44" stroke="#2563eb" stroke-width="3"/><circle cx="42" cy="142" r="4" fill="#059669"/>
    <text x="128" y="106" font-size="10" font-weight="800" fill="#2563eb">y = kx (melalui 0,0)</text>
    <text x="195" y="156" font-size="10" fill="#334155">x</text><text x="28" y="42" font-size="10" fill="#334155">y</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0d9488">Hubungan Kuasa y = kx^n</text>
    <line x1="280" y1="142" x2="446" y2="142" stroke="#475569" stroke-width="1.4"/><line x1="280" y1="34" x2="280" y2="145" stroke="#475569" stroke-width="1.4"/>
    <line x1="280" y1="142" x2="430" y2="46" stroke="#0d9488" stroke-width="3"/><circle cx="280" cy="142" r="4" fill="#d97706"/>
    <text x="364" y="108" font-size="10" font-weight="800" fill="#0d9488">Garis lurus jika paksi x^n</text>
    <text x="434" y="156" font-size="10" fill="#334155">x^n</text><text x="266" y="42" font-size="10" fill="#334155">y</text>
  </svg>`;
}

function t5JointVariation() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Konsep ubahan terkantum tiga pemboleh ubah">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Ubahan Terkantum: y berubah langsung dgn x dan z</text>
    <rect x="28" y="48" width="110" height="44" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
    <text x="83" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">x^m dan z^n</text>
    <rect x="180" y="48" width="110" height="44" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <text x="235" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Pemalar k = y/(x^m z^n)</text>
    <rect x="332" y="48" width="110" height="44" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    <text x="387" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">y = k x^m z^n</text>
    <path d="M138 70 L176 70 M290 70 L328 70" stroke="#475569" stroke-width="2.4"/>
    <rect x="38" y="112" width="394" height="42" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Contoh: Isi padu V = k r^2 h  (V berubah langsung dgn kuasa dua r dan h)</text>
    <text x="235" y="147" text-anchor="middle" font-size="10" fill="#475569">Ganti pasangan nilai lengkap dahulu untuk mencari pemalar k</text>
  </svg>`;
}

function t5InverseVariation() {
  const c1 = varCurve((x) => 1.6 / x, 0.35, 3.3, (x) => 42 + x * 46, (y) => 142 - y * 22);
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf hiperbola y melawan x dan garis lurus y melawan satu per x">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/><rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">Graf Hiperbola: y melawan x</text>
    <line x1="42" y1="142" x2="206" y2="142" stroke="#475569" stroke-width="1.4"/><line x1="42" y1="34" x2="42" y2="145" stroke="#475569" stroke-width="1.4"/>
    <path d="${c1}" fill="none" stroke="#e11d48" stroke-width="3"/>
    <text x="128" y="64" font-size="10" font-weight="800" fill="#e11d48">y = k / x</text>
    <text x="128" y="80" font-size="9.5" fill="#475569">Tidak sentuh paksi</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Graf Garis Lurus: y lwn 1/x</text>
    <line x1="280" y1="142" x2="446" y2="142" stroke="#475569" stroke-width="1.4"/><line x1="280" y1="34" x2="280" y2="145" stroke="#475569" stroke-width="1.4"/>
    <line x1="280" y1="142" x2="430" y2="44" stroke="#059669" stroke-width="3" stroke-dasharray="0"/>
    <circle cx="280" cy="142" r="4" fill="#fff" stroke="#059669" stroke-width="2"/>
    <text x="360" y="106" font-size="10" font-weight="800" fill="#059669">Kecerunan = k (xy = k)</text>
  </svg>`;
}

function t5CombinedVariation() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Struktur pecahan ubahan bergabung y sama dengan k x kuasa m per z kuasa n">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Peta Ubahan Bergabung: Pengangka (Langsung) / Penyebut (Songsang)</text>
    <rect x="130" y="44" width="210" height="44" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <text x="235" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">y = k · (x^m)</text>
    <line x1="190" y1="71" x2="280" y2="71" stroke="#1e3a8a" stroke-width="1.6"/>
    <text x="235" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e11d48">z^n</text>
    <rect x="26" y="106" width="198" height="48" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="125" y="126" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Pengangka: Ubahan Langsung</text>
    <text x="125" y="143" text-anchor="middle" font-size="10" fill="#334155">x naik -> y turut naik</text>
    <rect x="246" y="106" width="198" height="48" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="345" y="126" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Penyebut: Ubahan Songsang</text>
    <text x="345" y="143" text-anchor="middle" font-size="10" fill="#334155">z naik -> y menurun</text>
  </svg>`;
}

function t5MatrixOrder() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Peringkat matriks m baris kali n lajur dan kedudukan unsur">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Peringkat Matriks (m Baris x n Lajur) &amp; Unsur a_ij</text>
    <path d="M58 46 L46 46 L46 132 L58 132 M194 46 L206 46 L206 132 L194 132" fill="none" stroke="#0f172a" stroke-width="2.5"/>
    <rect x="64" y="54" width="124" height="24" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="86" y="70" font-size="12" font-weight="800" fill="#1e3a8a">2</text><text x="126" y="70" font-size="12" font-weight="800" fill="#1e3a8a">-5</text><text x="164" y="70" font-size="12" font-weight="800" fill="#1e3a8a">8</text>
    <rect x="64" y="94" width="124" height="24" rx="5" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="86" y="110" font-size="12" font-weight="800" fill="#065f46">4</text><text x="126" y="110" font-size="12" font-weight="800" fill="#e11d48">9</text><text x="164" y="110" font-size="12" font-weight="800" fill="#065f46">1</text>
    <rect x="232" y="46" width="214" height="106" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="339" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">2 Baris x 3 Lajur = Peringkat 2 x 3</text>
    <text x="339" y="92" text-anchor="middle" font-size="10.5" fill="#e11d48">Unsur a_22 = baris 2, lajur 2 = 9</text>
    <text x="339" y="114" text-anchor="middle" font-size="10.5" fill="#0f172a">Matriks Sama: peringkat sama</text>
    <text x="339" y="132" text-anchor="middle" font-size="10.5" fill="#0f172a">dan setiap unsur sepadan sama</text>
  </svg>`;
}

function t5MatrixAddScalar() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Penambahan, penolakan dan pendaraban skalar matriks">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">Tambah/Tolak (Peringkat Sama) &amp; Pendaraban Skalar k</text>
    <rect x="24" y="46" width="198" height="104" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="123" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Tambah / Tolak Unsur Sepadan</text>
    <text x="123" y="94" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">[ a  b ] + [ p  q ] = [ a+p  b+q ]</text>
    <text x="123" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">[ c  d ]   [ r  s ]   [ c+r  d+s ]</text>
    <text x="123" y="138" text-anchor="middle" font-size="9.5" fill="#e11d48">Syarat wajib: peringkat mesti sama</text>
    <rect x="244" y="46" width="202" height="104" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="345" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Pendaraban Skalar k</text>
    <text x="345" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">k [ a  b ] = [ ka  kb ]</text>
    <text x="345" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">  [ c  d ]   [ kc  kd ]</text>
    <text x="345" y="138" text-anchor="middle" font-size="9.5" fill="#047857">Darab semua unsur dgn k</text>
  </svg>`;
}

function t5MatrixMultiply() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Syarat pendaraban matriks m kali n darab n kali p">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Pendaraban Matriks (Baris x Lajur) &amp; Matriks Identiti I</text>
    <rect x="44" y="46" width="90" height="44" rx="9" fill="#eff6ff" stroke="#2563eb"/>
    <text x="89" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">m x n</text>
    <text x="155" y="74" text-anchor="middle" font-size="14" font-weight="800" fill="#475569">x</text>
    <rect x="176" y="46" width="90" height="44" rx="9" fill="#fef3c7" stroke="#d97706"/>
    <text x="221" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">n x p</text>
    <text x="288" y="74" text-anchor="middle" font-size="14" font-weight="800" fill="#475569">=</text>
    <rect x="310" y="46" width="116" height="44" rx="9" fill="#ecfdf5" stroke="#059669"/>
    <text x="368" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">Hasil: m x p</text>
    <text x="155" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">Lajur A = Baris B (n = n)</text>
    <rect x="26" y="120" width="418" height="38" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Matriks Identiti I_2 = [1 0 ; 0 1]  |  AI = IA = A  |  AB != BA</text>
  </svg>`;
}

function t5MatrixInverse() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus matriks songsang dan kaedah matriks persamaan serentak">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Matriks Songsang A^-1 &amp; Persamaan Serentak AX = B</text>
    <rect x="24" y="44" width="210" height="110" rx="10" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="129" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">Rumus Songsang 2 x 2</text>
    <text x="129" y="92" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">A^-1 = 1/(ad - bc) [ d  -b ]</text>
    <text x="129" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">                   [ -c  a ]</text>
    <text x="129" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">Syarat wujud: ad - bc != 0</text>
    <rect x="246" y="44" width="200" height="110" rx="10" fill="#ecfdf5" stroke="#10b981"/>
    <text x="346" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Penyelesaian AX = B</text>
    <text x="346" y="94" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">[ x ] = A^-1 [ p ]</text>
    <text x="346" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">[ y ]        [ q ]</text>
    <text x="346" y="138" text-anchor="middle" font-size="9.5" fill="#047857">A^-1 wajib di sebelah kiri B</text>
  </svg>`;
}

function t5InsurancePremium() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Formula pengiraan premium insurans hayat dan motor">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">Risiko &amp; Pengiraan Premium Insurans</text>
    <rect x="24" y="44" width="206" height="110" rx="10" fill="#eff6ff" stroke="#60a5fa"/>
    <text x="127" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Premium Insurans Hayat</text>
    <text x="127" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">(Nilai Muka / RM 1000)</text>
    <text x="127" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">x Kadar per RM 1000</text>
    <text x="127" y="138" text-anchor="middle" font-size="9.5" fill="#334155">Faktor: umur, jantina, perokok</text>
    <rect x="242" y="44" width="204" height="110" rx="10" fill="#ecfdf5" stroke="#34d399"/>
    <text x="344" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Premium Motor (NCD)</text>
    <text x="344" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Premium Asas - Diskaun NCD</text>
    <text x="344" y="114" text-anchor="middle" font-size="10" fill="#047857">Komprehensif = Asas +</text>
    <text x="344" y="132" text-anchor="middle" font-size="10" fill="#047857">RM 26 per RM 1000 baki</text>
  </svg>`;
}

function t5PropertyCoinsurance() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aliran deduktibel dan ko-insurans insurans harta">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Deduktibel &amp; Ko-Insurans Harta</text>
    <rect x="22" y="46" width="196" height="50" rx="9" fill="#fef3c7" stroke="#d97706"/>
    <text x="120" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">1. Insu. Harus Dibeli (IHD)</text>
    <text x="120" y="84" text-anchor="middle" font-size="10" fill="#0f172a">= % Ko-Insurans x Nilai Boleh Insu.</text>
    <rect x="248" y="46" width="200" height="50" rx="9" fill="#ecfdf5" stroke="#059669"/>
    <text x="348" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">2. Jika Polisi &gt;= IHD</text>
    <text x="348" y="84" text-anchor="middle" font-size="10" fill="#0f172a">Bayaran = Kerugian - Deduktibel</text>
    <rect x="22" y="108" width="426" height="48" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="235" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">3. Jika Polisi &lt; IHD (Penalti Ko-Insurans)</text>
    <text x="235" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Bayaran = (Nilai Polisi / IHD) x Kerugian - Deduktibel</text>
  </svg>`;
}

function t5MedicalCoinsurance() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Ko-insurans perubatan dan pengiraan pampasan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">Ko-Insurans Perubatan (cth. 80/20)</text>
    <rect x="28" y="46" width="414" height="32" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="235" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Bil Perubatan Sebenar  -&gt;  Tolak Deduktibel Dahulu!</text>
    <rect x="28" y="90" width="198" height="62" rx="10" fill="#eff6ff" stroke="#2563eb"/>
    <text x="127" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Ditanggung Insurans (80%)</text>
    <text x="127" y="134" text-anchor="middle" font-size="10" fill="#0f172a">0.80 x (Bil - Deduktibel)</text>
    <rect x="244" y="90" width="198" height="62" rx="10" fill="#fffbeb" stroke="#d97706"/>
    <text x="343" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Dibayar Pemegang Polisi</text>
    <text x="343" y="134" text-anchor="middle" font-size="10" fill="#0f172a">Deduktibel + 20% Baki Kos</text>
  </svg>`;
}

function t5FiveTaxes() {
  const boxes = [
    ["Cukai Pendapatan", "LHDNM", "#eff6ff", "#1e3a8a"],
    ["Cukai Jalan", "JPJ", "#ecfdf5", "#065f46"],
    ["Cukai Pintu", "PBT", "#fffbeb", "#92400e"],
    ["Cukai Tanah", "PTG Negeri", "#f5f3ff", "#5b21b6"],
    ["Cukai Jualan/Khidmat", "JKDM (SST)", "#fff1f2", "#9f1239"]
  ];
  const els = boxes.map((b, i) => {
    const x = 18 + (i % 3) * 148;
    const y = i < 3 ? 44 : 104;
    return `<rect x="${x}" y="${y}" width="136" height="48" rx="9" fill="${b[2]}" stroke="#cbd5e1"/>
      <text x="${x + 68}" y="${y + 21}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${b[3]}">${b[0]}</text>
      <text x="${x + 68}" y="${y + 38}" text-anchor="middle" font-size="9.5" fill="#334155">Kutipan: ${b[1]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima jenis cukai utama di Malaysia dan agensi pemungut">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Lima Jenis Cukai Utama di Malaysia</text>
    ${els}
  </svg>`;
}

function t5IncomeTaxFlow() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aliran kiraan cukai pendapatan bercukai dan rebat">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">Carta Alir Cukai Pendapatan Individu</text>
    <rect x="20" y="44" width="132" height="50" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="86" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">1. Pendapatan</text>
    <text x="86" y="80" text-anchor="middle" font-size="9.5" fill="#0f172a">Tolak Pengecualian</text>
    <rect x="169" y="44" width="132" height="50" rx="9" fill="#fffbeb" stroke="#d97706"/>
    <text x="235" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">2. Pend. Bercukai</text>
    <text x="235" y="80" text-anchor="middle" font-size="9.5" fill="#0f172a">Tolak Pelepasan</text>
    <rect x="318" y="44" width="132" height="50" rx="9" fill="#ecfdf5" stroke="#059669"/>
    <text x="384" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">3. Cukai Perlu Bayar</text>
    <text x="384" y="80" text-anchor="middle" font-size="9.5" fill="#0f172a">Cukai Asas - Rebat</text>
    <rect x="28" y="110" width="414" height="44" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="129" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">Rebat RM 400 (Pend. Bercukai &lt;= RM 35 000) + Zakat / Fitrah</text>
    <text x="235" y="145" text-anchor="middle" font-size="9.5" fill="#334155">Rebat menolak terus cukai dikira (minimum RM 0)</text>
  </svg>`;
}

function t5TaxAssessment() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan taksiran cukai bersama, berasingan dan PCB">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Taksiran Bersama vs Berasingan &amp; Pelarasan PCB</text>
    <rect x="24" y="46" width="204" height="62" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="126" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Taksiran Bersama</text>
    <text x="126" y="84" text-anchor="middle" font-size="9.5" fill="#0f172a">Pendapatan digabung, 1 set pelepasan</text>
    <text x="126" y="99" text-anchor="middle" font-size="9.5" fill="#e11d48">Cukai lebih tinggi jika dua-dua bekerja</text>
    <rect x="242" y="46" width="204" height="62" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="344" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Taksiran Berasingan</text>
    <text x="344" y="84" text-anchor="middle" font-size="9.5" fill="#0f172a">Masing-masing dapat pelepasan sendiri</text>
    <text x="344" y="99" text-anchor="middle" font-size="9.5" fill="#047857">Biasanya menjimatkan cukai isi rumah</text>
    <rect x="24" y="118" width="422" height="38" rx="9" fill="#fffbeb" stroke="#d97706"/>
    <text x="235" y="141" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Baki LHDNM = Cukai Perlu Dibayar - Jumlah PCB (12 bulan)</text>
  </svg>`;
}

function t5OtherTaxes() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Formula cukai jalan, cukai pintu, cukai tanah dan SST">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Formula Cukai Jalan, Pintu, Tanah &amp; SST</text>
    <rect x="22" y="42" width="206" height="54" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="125" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Cukai Jalan (Kapasiti cc)</text>
    <text x="125" y="79" text-anchor="middle" font-size="9.5" fill="#0f172a">Kadar Asas + Kadar Progresif</text>
    <rect x="242" y="42" width="206" height="54" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="345" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Cukai Pintu (Tahunan)</text>
    <text x="345" y="79" text-anchor="middle" font-size="9.5" fill="#0f172a">Kadar % x (Sewa Bulanan x 12)</text>
    <rect x="22" y="106" width="206" height="50" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="125" y="126" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Cukai Tanah</text>
    <text x="125" y="143" text-anchor="middle" font-size="9.5" fill="#0f172a">Kadar per unit luas x Jumlah luas</text>
    <rect x="242" y="106" width="206" height="50" rx="9" fill="#fff1f2" stroke="#fda4af"/>
    <text x="345" y="126" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Cukai Perkhidmatan</text>
    <text x="345" y="143" text-anchor="middle" font-size="9.5" fill="#0f172a">6% / 8% x Harga Perkhidmatan</text>
  </svg>`;
}

export const DIAGRAMS_T5_B1_B4 = {
  "t5-direct-variation": t5DirectVariation,
  "t5-joint-variation": t5JointVariation,
  "t5-inverse-variation": t5InverseVariation,
  "t5-combined-variation": t5CombinedVariation,
  "t5-matrix-order": t5MatrixOrder,
  "t5-matrix-add-scalar": t5MatrixAddScalar,
  "t5-matrix-multiply": t5MatrixMultiply,
  "t5-matrix-inverse": t5MatrixInverse,
  "t5-insurance-premium": t5InsurancePremium,
  "t5-property-coinsurance": t5PropertyCoinsurance,
  "t5-medical-coinsurance": t5MedicalCoinsurance,
  "t5-five-taxes": t5FiveTaxes,
  "t5-income-tax-flow": t5IncomeTaxFlow,
  "t5-tax-assessment": t5TaxAssessment,
  "t5-other-taxes": t5OtherTaxes
};
