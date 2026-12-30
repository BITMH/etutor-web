function f5B01DayaPaduan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Penentuan daya paduan bagi daya selari, berserenjang dan bersudut menggunakan segi empat selari daya">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">3 Kes Daya Paduan (F = Hasil Tambah Vektor)</text>
    <rect x="14" y="34" width="140" height="126" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="84" y="51" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">1. Garis Lurus</text>
    <line x1="28" y1="74" x2="112" y2="74" stroke="#2563eb" stroke-width="2.5"/>
    <polygon points="112,70 120,74 112,78" fill="#2563eb"/>
    <text x="72" y="67" text-anchor="middle" font-size="8" font-weight="700" fill="#1d4ed8">F1 + F2 (Sama arah)</text>
    <line x1="40" y1="110" x2="108" y2="110" stroke="#16a34a" stroke-width="2.2"/>
    <line x1="40" y1="122" x2="72" y2="122" stroke="#dc2626" stroke-width="2.2"/>
    <text x="84" y="146" text-anchor="middle" font-size="8" font-weight="700" fill="#991b1b">F1 - F2 (Berlawanan)</text>
    <rect x="165" y="34" width="140" height="126" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="235" y="51" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">2. Berserenjang (90 deg)</text>
    <line x1="186" y1="126" x2="268" y2="126" stroke="#059669" stroke-width="2.2"/>
    <line x1="186" y1="126" x2="186" y2="66" stroke="#059669" stroke-width="2.2"/>
    <line x1="186" y1="126" x2="268" y2="66" stroke="#dc2626" stroke-width="2.6"/>
    <text x="228" y="138" text-anchor="middle" font-size="8" fill="#065f46">Fx</text>
    <text x="178" y="96" text-anchor="middle" font-size="8" fill="#065f46">Fy</text>
    <text x="242" y="90" font-size="8.5" font-weight="800" fill="#b91c1c">F = ak(Fx2+Fy2)</text>
    <text x="235" y="152" text-anchor="middle" font-size="7.8" fill="#334155">tan theta = Fy / Fx</text>
    <rect x="316" y="34" width="140" height="126" rx="8" fill="#fef3c7" stroke="#fcd34d"/>
    <text x="386" y="51" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">3. Segi Empat Selari</text>
    <polygon points="334,126 410,126 436,74 360,74" fill="none" stroke="#d97706" stroke-dasharray="3 2"/>
    <line x1="334" y1="126" x2="410" y2="126" stroke="#1d4ed8" stroke-width="2.2"/>
    <line x1="334" y1="126" x2="360" y2="74" stroke="#1d4ed8" stroke-width="2.2"/>
    <line x1="334" y1="126" x2="436" y2="74" stroke="#dc2626" stroke-width="2.6"/>
    <text x="394" y="95" font-size="8.5" font-weight="800" fill="#b91c1c">F paduan</text>
    <text x="386" y="148" text-anchor="middle" font-size="7.8" fill="#334155">Lukisan berskala / Kosinus</text>
  </svg>`;
}

function f5B01PenimbangLif() {
  const cases = [
    ["Pegun / v Malar", "a = 0", "R = mg", "Bacaan biasa", "#f1f5f9", "#334155", 16],
    ["Pecut ke Atas", "F = R - mg = ma", "R = mg + ma", "Bacaan LEBIH berat", "#dcfce7", "#166534", 164],
    ["Pecut ke Bawah", "F = mg - R = ma", "R = mg - ma", "Bacaan KURANG berat", "#fee2e2", "#991b1b", 312]
  ].map(([t, eq, r, d, bg, fg, x]) =>
    `<rect x="${x}" y="38" width="140" height="120" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 70}" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="${fg}">${t}</text>
     <rect x="${x + 48}" y="66" width="44" height="36" rx="4" fill="#fff" stroke="${fg}"/>
     <text x="${x + 70}" y="88" text-anchor="middle" font-size="8.5" font-weight="800" fill="${fg}">LIF</text>
     <text x="${x + 70}" y="118" text-anchor="middle" font-size="8" fill="#334155">${eq}</text>
     <text x="${x + 70}" y="134" text-anchor="middle" font-size="9.5" font-weight="800" fill="${fg}">${r}</text>
     <text x="${x + 70}" y="150" text-anchor="middle" font-size="7.8" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Bacaan penimbang di dalam lif ketika pegun, memecut ke atas dan memecut ke bawah">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Aplikasi F = ma pada Penimbang Lif (R = Tindak Balas Normal)</text>
    ${cases}
  </svg>`;
}

function f5B01LeraianSatah() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Leraian daya pada satah condong dan perbandingan menolak berbanding menarik mesin rumput">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="120" y="23" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Satah Condong (Sudut theta)</text>
    <polygon points="24,146 210,146 210,58" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
    <rect x="116" y="76" width="30" height="18" rx="3" transform="rotate(-25 131 85)" fill="#fde68a" stroke="#b45309"/>
    <line x1="131" y1="88" x2="131" y2="140" stroke="#dc2626" stroke-width="2"/>
    <line x1="131" y1="88" x2="92" y2="106" stroke="#2563eb" stroke-width="2"/>
    <line x1="131" y1="88" x2="148" y2="124" stroke="#059669" stroke-width="2"/>
    <text x="135" y="142" font-size="8" font-weight="800" fill="#dc2626">W = mg</text>
    <text x="42" y="102" font-size="8" font-weight="800" fill="#1d4ed8">mg sin theta</text>
    <text x="152" y="118" font-size="8" font-weight="800" fill="#065f46">mg kos theta</text>
    <text x="172" y="140" font-size="8" font-weight="700" fill="#1e3a8a">theta</text>
    <line x1="230" y1="16" x2="230" y2="160" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="348" y="23" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Tolak vs Tarik Mesin Rumput</text>
    <rect x="242" y="34" width="212" height="58" rx="7" fill="#fee2e2" stroke="#fca5a5"/>
    <text x="252" y="51" font-size="9" font-weight="800" fill="#991b1b">TOLAK (Fy menghala ke BAWAH)</text>
    <text x="252" y="67" font-size="8" fill="#334155">Daya ke bawah = W + F sin theta</text>
    <text x="252" y="81" font-size="8" font-weight="700" fill="#7f1d1d">Geseran lebih besar, sukar bergerak</text>
    <rect x="242" y="100" width="212" height="58" rx="7" fill="#dcfce7" stroke="#86efac"/>
    <text x="252" y="117" font-size="9" font-weight="800" fill="#166534">TARIK (Fy menghala ke ATAS)</text>
    <text x="252" y="133" font-size="8" fill="#334155">Daya ke bawah = W - F sin theta</text>
    <text x="252" y="147" font-size="8" font-weight="700" fill="#14532d">Geseran berkurang, lebih mudah ditarik</text>
  </svg>`;
}

function f5B01SegitigaTertutup() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga daya dalam keseimbangan membentuk segi tiga daya tertutup mengikut arah pusingan berturutan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Keseimbangan Tiga Daya: Segi Tiga Daya Tertutup</text>
    <rect x="18" y="36" width="200" height="122" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="118" y="53" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Titik Keseimbangan (F paduan = 0)</text>
    <circle cx="118" cy="102" r="5" fill="#0f172a"/>
    <line x1="118" y1="102" x2="118" y2="148" stroke="#dc2626" stroke-width="2.4"/>
    <line x1="118" y1="102" x2="62" y2="66" stroke="#2563eb" stroke-width="2.4"/>
    <line x1="118" y1="102" x2="178" y2="74" stroke="#059669" stroke-width="2.4"/>
    <text x="126" y="142" font-size="8.5" font-weight="800" fill="#dc2626">W</text>
    <text x="48" y="76" font-size="8.5" font-weight="800" fill="#2563eb">T1</text>
    <text x="182" y="76" font-size="8.5" font-weight="800" fill="#059669">T2</text>
    <rect x="232" y="36" width="222" height="122" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="343" y="53" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Susun Hujung ke Pangkal (Tertutup)</text>
    <line x1="305" y1="64" x2="305" y2="140" stroke="#dc2626" stroke-width="2.4"/>
    <polygon points="301,134 305,142 309,134" fill="#dc2626"/>
    <line x1="305" y1="140" x2="385" y2="108" stroke="#059669" stroke-width="2.4"/>
    <polygon points="378,107 386,108 381,114" fill="#059669"/>
    <line x1="385" y1="108" x2="305" y2="64" stroke="#2563eb" stroke-width="2.4"/>
    <polygon points="309,70 304,64 313,64" fill="#2563eb"/>
    <text x="292" y="106" font-size="8.5" font-weight="800" fill="#dc2626">W</text>
    <text x="352" y="135" font-size="8.5" font-weight="800" fill="#059669">T2</text>
    <text x="352" y="80" font-size="8.5" font-weight="800" fill="#2563eb">T1</text>
    <text x="343" y="152" text-anchor="middle" font-size="7.8" fill="#065f46">Arah berturutan, sifar daya bersih (a = 0)</text>
  </svg>`;
}

function f5B01GantunganSimetri() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Contoh poster 12 Newton digantung secara simetri dengan dua tali bersudut sama">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Contoh KSSM: Bingkai Gambar 12 N Digantung Simetri</text>
    <circle cx="120" cy="40" r="4" fill="#0f172a"/>
    <line x1="120" y1="40" x2="54" y2="96" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="120" y1="40" x2="186" y2="96" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="54" y1="96" x2="186" y2="96" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <rect x="54" y="96" width="132" height="36" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <text x="120" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Berat W = 12.0 N</text>
    <line x1="120" y1="132" x2="120" y2="158" stroke="#dc2626" stroke-width="2.4"/>
    <text x="76" y="64" font-size="8.5" font-weight="800" fill="#1d4ed8">T</text>
    <text x="160" y="64" font-size="8.5" font-weight="800" fill="#1d4ed8">T</text>
    <text x="72" y="92" font-size="8" font-weight="700" fill="#334155">35 deg</text>
    <text x="150" y="92" font-size="8" font-weight="700" fill="#334155">35 deg</text>
    <rect x="228" y="38" width="224" height="120" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="340" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Analisis Leraian Keseimbangan</text>
    <text x="240" y="76" font-size="8.5" fill="#0f172a">1. Mengufuk: T kos 35 = T kos 35 (seimbang)</text>
    <text x="240" y="95" font-size="8.5" fill="#0f172a">2. Menegak: 2 T sin 35 = W = 12.0 N</text>
    <text x="240" y="114" font-size="8.8" font-weight="800" fill="#dc2626">3. T = 12.0 / (2 sin 35) = 10.46 N</text>
    <text x="240" y="138" font-size="7.8" fill="#475569">Awas SPM: Sudut kecil (landai) jana T tinggi!</text>
    <text x="240" y="150" font-size="7.8" fill="#475569">Tali tegang sangat mudah putus bila theta kecil.</text>
  </svg>`;
}

function f5B01KaedahKeseimbangan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan kaedah leraian daya dengan kaedah segi tiga daya berskala dan trigonometri">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">2 Kaedah Menyelesaikan Keseimbangan 3 Daya</text>
    <rect x="16" y="36" width="212" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="54" text-anchor="middle" font-size="9.8" font-weight="800" fill="#1e3a8a">Kaedah A: Leraian Daya (Paksi x &amp; y)</text>
    <text x="26" y="75" font-size="8.4" fill="#0f172a">1. Pecahkan setiap daya kepada Fx &amp; Fy</text>
    <text x="26" y="93" font-size="8.4" font-weight="700" fill="#1d4ed8">2. Jumlah mengufuk: Sum Fx = 0</text>
    <text x="26" y="111" font-size="8.4" font-weight="700" fill="#1d4ed8">3. Jumlah menegak: Sum Fy = 0</text>
    <text x="26" y="131" font-size="8" fill="#334155">Sesuai apabila daya berserenjang atau</text>
    <text x="26" y="144" font-size="8" fill="#334155">diberi sudut paksi tepat (satah condong).</text>
    <rect x="242" y="36" width="212" height="122" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="348" y="54" text-anchor="middle" font-size="9.8" font-weight="800" fill="#5b21b6">Kaedah B: Segi Tiga Daya Tertutup</text>
    <text x="252" y="75" font-size="8.4" fill="#0f172a">1. Lukis 3 vektor hujung-ke-pangkal</text>
    <text x="252" y="93" font-size="8.4" font-weight="700" fill="#6d28d9">2. Guna skala pembaris + jangka sudut</text>
    <text x="252" y="111" font-size="8.4" font-weight="700" fill="#6d28d9">3. Atau Hukum Sinus: a/sin A = b/sin B</text>
    <text x="252" y="131" font-size="8" fill="#334155">Sesuai apabila sudut antara 3 daya</text>
    <text x="252" y="144" font-size="8" fill="#334155">bukan 90 darjah (tali tak berserenjang).</text>
  </svg>`;
}

function f5B01GrafHooke() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf daya F melawan pemanjangan x menunjukkan Hukum Hooke dan tenaga keupayaan kenyal">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Graf Daya (F) Melawan Pemanjangan (x) — Hukum Hooke</text>
    <line x1="56" y1="146" x2="224" y2="146" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="56" y1="146" x2="56" y2="38" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="56,146 176,58 176,146" fill="#dbeafe"/>
    <line x1="56" y1="146" x2="176" y2="58" stroke="#1d4ed8" stroke-width="2.6"/>
    <path d="M176,58 Q196,44 214,42" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="3 2"/>
    <circle cx="176" cy="58" r="3.5" fill="#dc2626"/>
    <text x="176" y="50" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">Had Kenyal</text>
    <text x="136" y="122" text-anchor="middle" font-size="8" font-weight="800" fill="#1e3a8a">Luas = Ep</text>
    <text x="136" y="134" text-anchor="middle" font-size="7.6" fill="#1e3a8a">1/2 Fx = 1/2 kx2</text>
    <text x="48" y="42" text-anchor="end" font-size="8.5" font-weight="800" fill="#0f172a">F (N)</text>
    <text x="220" y="160" text-anchor="end" font-size="8.5" font-weight="800" fill="#0f172a">x (m)</text>
    <rect x="242" y="38" width="212" height="120" rx="8" fill="#f0fdf4" stroke="#86efac"/>
    <text x="348" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">Maklumat Penting Graf F - x</text>
    <text x="252" y="75" font-size="8.3" fill="#0f172a">1. Garis lurus melalui asalan (0, 0):</text>
    <text x="262" y="88" font-size="8.3" font-weight="700" fill="#15803d">F berkadar terus dengan x (F = kx)</text>
    <text x="252" y="106" font-size="8.3" fill="#0f172a">2. Kecerunan graf = Pemalar spring, k</text>
    <text x="262" y="119" font-size="8.3" font-weight="700" fill="#15803d">k = F / x (unit N m-1)</text>
    <text x="252" y="137" font-size="8.3" fill="#0f172a">3. Luas bawah graf = Tenaga kenyal Ep</text>
    <text x="262" y="150" font-size="8" fill="#7f1d1d">Selepas had kenyal: tidak kembali asal!</text>
  </svg>`;
}

function f5B01FaktorSpring() {
  const rows = [
    ["1. Bahan Spring", "Keluli (lebih keras, k besar)", "Kuprum (lebih lembut, k kecil)", "#eff6ff"],
    ["2. Panjang Spring", "Pendek (lebih keras, k besar)", "Panjang (lebih lembut, k kecil)", "#ecfdf5"],
    ["3. Diameter Spring", "Kecil / sempit (k besar)", "Besar / lebar (k kecil)", "#fef3c7"],
    ["4. Ketebalan Dawai", "Dawai tebal (k besar)", "Dawai halus (k kecil)", "#f5f3ff"]
  ].map(([f, b, k, bg], i) => {
    const y = 44 + i * 28;
    return `<rect x="16" y="${y}" width="438" height="23" rx="5" fill="${bg}" stroke="#cbd5e1"/>
      <text x="24" y="${y + 15}" font-size="8.5" font-weight="800" fill="#0f172a">${f}</text>
      <text x="150" y="${y + 15}" font-size="8.2" font-weight="700" fill="#166534">${b}</text>
      <text x="446" y="${y + 15}" text-anchor="end" font-size="8.2" fill="#991b1b">${k}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat faktor yang mempengaruhi nilai pemalar spring k iaitu bahan, panjang, diameter spring dan ketebalan dawai">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">4 Faktor Mempengaruhi Pemalar Spring (k)</text>
    <text x="24" y="38" font-size="8" font-weight="700" fill="#475569">Faktor</text>
    <text x="150" y="38" font-size="8" font-weight="700" fill="#166534">k Lebih Besar (Lebih Keras)</text>
    <text x="446" y="38" text-anchor="end" font-size="8" font-weight="700" fill="#991b1b">k Lebih Kecil (Lebih Lembut)</text>
    ${rows}
  </svg>`;
}

function f5B01SusunanSpring() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan susunan spring sesiri dengan susunan spring selari bagi dua spring serupa">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Susunan 2 Spring Serupa: Sesiri vs Selari (Beban F)</text>
    <rect x="16" y="34" width="212" height="126" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="122" y="51" text-anchor="middle" font-size="9.8" font-weight="800" fill="#991b1b">Susunan SESIRI (Lebih Panjang)</text>
    <path d="M70,60 L78,66 L62,72 L78,78 L62,84 L70,90 L78,96 L62,102 L78,108 L70,114" fill="none" stroke="#b91c1c" stroke-width="2"/>
    <rect x="58" y="114" width="24" height="14" rx="2" fill="#991b1b"/>
    <text x="70" y="124" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">F</text>
    <text x="102" y="76" font-size="8.2" fill="#0f172a">Setiap spring tanggung F</text>
    <text x="102" y="93" font-size="8.4" font-weight="800" fill="#b91c1c">Pemanjangan = x + x = 2x</text>
    <text x="102" y="110" font-size="8.2" font-weight="700" fill="#7f1d1d">k berkesan = k / 2</text>
    <text x="102" y="127" font-size="7.8" fill="#334155">Sistem menjadi lebih lembut</text>
    <rect x="242" y="34" width="212" height="126" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
    <text x="348" y="51" text-anchor="middle" font-size="9.8" font-weight="800" fill="#166534">Susunan SELARI (Lebih Keras)</text>
    <path d="M276,62 L283,68 L269,74 L283,80 L269,86 L276,92" fill="none" stroke="#15803d" stroke-width="2"/>
    <path d="M304,62 L311,68 L297,74 L311,80 L297,86 L304,92" fill="none" stroke="#15803d" stroke-width="2"/>
    <line x1="268" y1="92" x2="312" y2="92" stroke="#166534" stroke-width="2"/>
    <rect x="278" y="96" width="24" height="14" rx="2" fill="#166534"/>
    <text x="290" y="106" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">F</text>
    <text x="322" y="76" font-size="8.2" fill="#0f172a">Beban dikongsi: F / 2</text>
    <text x="322" y="93" font-size="8.4" font-weight="800" fill="#15803d">Pemanjangan = x / 2</text>
    <text x="322" y="110" font-size="8.2" font-weight="700" fill="#14532d">k berkesan = 2k</text>
    <text x="322" y="127" font-size="7.8" fill="#334155">Sistem lebih keras &amp; teguh</text>
  </svg>`;
}

export const DIAGRAMS_F5_B01 = {
  "f5-b01-daya-paduan": f5B01DayaPaduan,
  "f5-b01-penimbang-lif": f5B01PenimbangLif,
  "f5-b01-leraian-satah": f5B01LeraianSatah,
  "f5-b01-segitiga-tertutup": f5B01SegitigaTertutup,
  "f5-b01-gantungan-simetri": f5B01GantunganSimetri,
  "f5-b01-kaedah-keseimbangan": f5B01KaedahKeseimbangan,
  "f5-b01-graf-hooke": f5B01GrafHooke,
  "f5-b01-faktor-spring": f5B01FaktorSpring,
  "f5-b01-susunan-spring": f5B01SusunanSpring
};
