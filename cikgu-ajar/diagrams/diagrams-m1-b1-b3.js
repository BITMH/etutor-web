function m1IntegerLine() {
  const ticks = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((n, i) => {
    const x = 45 + i * 38;
    const col = n < 0 ? "#e11d48" : n === 0 ? "#0f172a" : "#2563eb";
    return `<line x1="${x}" y1="54" x2="${x}" y2="66" stroke="${col}" stroke-width="2"/>
      <text x="${x}" y="81" text-anchor="middle" font-size="10.5" font-weight="800" fill="${col}">${n > 0 ? "+" + n : n}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Garis nombor integer dari negatif lima hingga positif lima serta hukum tanda">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Garis Nombor Integer &amp; Hukum Tanda Operasi</text>
    <text x="72" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">&lt;-- Semakin kecil</text>
    <text x="398" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">Semakin besar --&gt;</text>
    <line x1="26" y1="60" x2="444" y2="60" stroke="#475569" stroke-width="2.2"/>
    ${ticks}
    <rect x="20" y="96" width="208" height="60" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="124" y="116" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Tanda Sama --&gt; Positif (+)</text>
    <text x="124" y="135" text-anchor="middle" font-size="10" fill="#0f172a">(+) x (+) = +   |   (-) x (-) = +</text>
    <text x="124" y="149" text-anchor="middle" font-size="9.5" fill="#475569">Tolak negatif: a - (-b) = a + b</text>
    <rect x="242" y="96" width="208" height="60" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="346" y="116" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Tanda Berbeza --&gt; Negatif (-)</text>
    <text x="346" y="135" text-anchor="middle" font-size="10" fill="#0f172a">(+) x (-) = -   |   (-) ÷ (+) = -</text>
    <text x="346" y="149" text-anchor="middle" font-size="9.5" fill="#475569">Tertib: Kurungan -&gt; x / ÷ -&gt; + / -</text>
  </svg>`;
}

function m1FracDecLine() {
  const pts = [
    [-0.75, "-0.75", "#e11d48", 92],
    [-0.5, "-1/2", "#e11d48", 148],
    [0, "0", "#0f172a", 235],
    [0.25, "1/4", "#059669", 292],
    [0.4, "0.4", "#2563eb", 334]
  ].map((p) => `<circle cx="${p[3]}" cy="62" r="4.5" fill="${p[2]}"/>
    <text x="${p[3]}" y="83" text-anchor="middle" font-size="10" font-weight="800" fill="${p[2]}">${p[1]}</text>`).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Garis nombor pecahan dan perpuluhan positif serta negatif">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Membanding Pecahan &amp; Perpuluhan Pada Garis Nombor</text>
    <line x1="32" y1="62" x2="438" y2="62" stroke="#475569" stroke-width="2.2"/>
    <line x1="54" y1="56" x2="54" y2="68" stroke="#64748b" stroke-width="1.8"/>
    <text x="54" y="47" text-anchor="middle" font-size="9.5" fill="#64748b">-1</text>
    <line x1="416" y1="56" x2="416" y2="68" stroke="#64748b" stroke-width="1.8"/>
    <text x="416" y="47" text-anchor="middle" font-size="9.5" fill="#64748b">+1</text>
    ${pts}
    <rect x="20" y="99" width="430" height="56" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="119" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Tip Pantas: Tukar kepada perpuluhan atau samakan penyebut untuk banding!</text>
    <text x="235" y="139" text-anchor="middle" font-size="10" fill="#334155">1/4 = 0.25   |   -1/2 = -0.50   |   Susunan menurun: 0.4 &gt; 1/4 &gt; -1/2 &gt; -0.75</text>
  </svg>`;
}

function m1RationalOps() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Takrif nombor nisbah p per q dan tertib operasi gabungan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Keluarga Nombor Nisbah (p / q, q ≠ 0)</text>
    <rect x="20" y="40" width="218" height="118" rx="11" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.8"/>
    <text x="129" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Semua Boleh Ditulis Sebagai p / q</text>
    <rect x="34" y="70" width="190" height="24" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="129" y="86" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Integer: -9 = -9/1,  4 = 4/1</text>
    <rect x="34" y="99" width="190" height="24" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="129" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Pecahan: -2 1/3 = -7/3</text>
    <rect x="34" y="128" width="190" height="24" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="129" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Perpuluhan: 0.35 = 7/20</text>
    <rect x="252" y="40" width="198" height="118" rx="11" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="351" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Tertib Operasi Gabungan</text>
    <text x="351" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">1. Kurungan ( ... )</text>
    <text x="351" y="105" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">2. Darab &amp; Bahagi (kiri -&gt; kanan)</text>
    <text x="351" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">3. Tambah &amp; Tolak (kiri -&gt; kanan)</text>
    <text x="351" y="147" text-anchor="middle" font-size="9" font-weight="700" fill="#e11d48">Ingat: penyebut q tidak boleh 0!</text>
  </svg>`;
}

function m1PrimeFactorTree() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pokok faktor dan pembahagian berulang untuk pemfaktoran perdana 60">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Kaedah Pemfaktoran Perdana Bagi 60</text>
    <text x="122" y="45" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">1. Pokok Faktor</text>
    <circle cx="122" cy="64" r="13" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <text x="122" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">60</text>
    <line x1="112" y1="74" x2="78" y2="96" stroke="#64748b" stroke-width="1.6"/>
    <line x1="132" y1="74" x2="166" y2="96" stroke="#64748b" stroke-width="1.6"/>
    <circle cx="74" cy="105" r="12" fill="#f8fafc" stroke="#64748b"/>
    <text x="74" y="109" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">6</text>
    <circle cx="170" cy="105" r="12" fill="#f8fafc" stroke="#64748b"/>
    <text x="170" y="109" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">10</text>
    <line x1="66" y1="115" x2="46" y2="137" stroke="#64748b" stroke-width="1.6"/>
    <line x1="82" y1="115" x2="100" y2="137" stroke="#64748b" stroke-width="1.6"/>
    <line x1="162" y1="115" x2="144" y2="137" stroke="#64748b" stroke-width="1.6"/>
    <line x1="178" y1="115" x2="196" y2="137" stroke="#64748b" stroke-width="1.6"/>
    <circle cx="44" cy="146" r="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
    <text x="44" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">2</text>
    <circle cx="102" cy="146" r="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
    <text x="102" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">3</text>
    <circle cx="142" cy="146" r="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
    <text x="142" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">2</text>
    <circle cx="198" cy="146" r="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
    <text x="198" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">5</text>
    <rect x="244" y="38" width="206" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="347" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">2. Pembahagian Berulang</text>
    <text x="347" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">2 | 60      2 | 30      3 | 15      5 | 5</text>
    <text x="347" y="96" text-anchor="middle" font-size="9.5" fill="#475569">Berhenti apabila baki ialah 1</text>
    <rect x="260" y="110" width="174" height="36" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="347" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">60 = 2 x 2 x 3 x 5</text>
  </svg>`;
}

function m1FstbMethods() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pembahagian berulang mencari FSTB bagi 24, 36 dan 60">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Pembahagian Berulang Untuk Faktor Sepunya Terbesar (FSTB)</text>
    <rect x="24" y="40" width="234" height="118" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="58" y="62" font-size="11" font-weight="800" fill="#059669">2</text>
    <line x1="74" y1="48" x2="74" y2="142" stroke="#334155" stroke-width="1.8"/>
    <text x="155" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">24 ,   36 ,   60</text>
    <text x="58" y="86" font-size="11" font-weight="800" fill="#059669">2</text>
    <text x="155" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">12 ,   18 ,   30</text>
    <text x="58" y="110" font-size="11" font-weight="800" fill="#059669">3</text>
    <text x="155" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a"> 6 ,    9 ,   15</text>
    <line x1="74" y1="118" x2="236" y2="118" stroke="#94a3b8" stroke-width="1.2"/>
    <text x="155" y="136" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48"> 2 ,    3 ,    5</text>
    <rect x="274" y="40" width="176" height="118" rx="10" fill="#ecfdf5" stroke="#10b981"/>
    <text x="362" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Syarat Henti FSTB</text>
    <text x="362" y="85" text-anchor="middle" font-size="9.5" fill="#334155">Bahagi SEMUA nombor serentak.</text>
    <text x="362" y="102" text-anchor="middle" font-size="9.5" fill="#334155">2, 3, 5 tiada faktor sepunya &gt; 1.</text>
    <rect x="288" y="116" width="148" height="30" rx="7" fill="#fff" stroke="#059669"/>
    <text x="362" y="135" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">FSTB = 2 x 2 x 3 = 12</text>
  </svg>`;
}

function m1GstkMethods() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pembahagian berulang mencari GSTK bagi 8, 12 dan 18">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Pembahagian Berulang Untuk Gandaan Sepunya Terkecil (GSTK)</text>
    <rect x="24" y="38" width="224" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="66" y1="45" x2="66" y2="152" stroke="#334155" stroke-width="1.8"/>
    <text x="50" y="58" font-size="10.5" font-weight="800" fill="#7c3aed">2</text>
    <text x="150" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">8 ,  12 ,  18</text>
    <text x="50" y="76" font-size="10.5" font-weight="800" fill="#7c3aed">2</text>
    <text x="150" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">4 ,   6 ,   9</text>
    <text x="50" y="94" font-size="10.5" font-weight="800" fill="#7c3aed">2</text>
    <text x="150" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">2 ,   3 ,   9</text>
    <text x="50" y="112" font-size="10.5" font-weight="800" fill="#7c3aed">3</text>
    <text x="150" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">1 ,   3 ,   9</text>
    <text x="50" y="130" font-size="10.5" font-weight="800" fill="#7c3aed">3</text>
    <text x="150" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">1 ,   1 ,   3</text>
    <text x="150" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">1 ,   1 ,   1</text>
    <rect x="264" y="38" width="186" height="122" rx="10" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="357" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Syarat Henti GSTK</text>
    <text x="357" y="83" text-anchor="middle" font-size="9.5" fill="#334155">Salin nombor yang tidak boleh</text>
    <text x="357" y="98" text-anchor="middle" font-size="9.5" fill="#334155">dibahagi hingga semua menjadi 1.</text>
    <rect x="276" y="114" width="162" height="34" rx="7" fill="#fff" stroke="#7c3aed"/>
    <text x="357" y="135" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">GSTK = 2x2x2x3x3 = 72</text>
  </svg>`;
}

function m1SquareGrid() {
  const cells = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      cells.push(`<rect x="${38 + c * 28}" y="${48 + r * 28}" width="26" height="26" rx="4" fill="#bfdbfe" stroke="#2563eb"/>`);
    }
  }
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Grid kuasa dua tiga kali tiga sama dengan sembilan dan senarai kuasa dua sempurna">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Kuasa Dua &amp; Kuasa Dua Sempurna</text>
    ${cells.join("")}
    <text x="80" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">3 x 3 = 3^2 = 9 unit^2</text>
    <rect x="160" y="44" width="290" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="305" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Senarai Kuasa Dua Sempurna</text>
    <text x="305" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144</text>
    <text x="305" y="114" text-anchor="middle" font-size="10" fill="#059669">Pemfaktoran perdana: semua faktor berpasangan</text>
    <text x="305" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#e11d48">(-7)^2 = (-7) x (-7) = +49 (sentiasa positif)</text>
  </svg>`;
}

function m1SqrtEstimate() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hubungan punca kuasa dua dan anggaran punca kuasa dua 54">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Punca Kuasa Dua &amp; Kaedah Anggaran</text>
    <rect x="24" y="44" width="128" height="44" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="88" y="63" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">√49 = 7</text>
    <text x="88" y="79" text-anchor="middle" font-size="9.5" fill="#475569">7^2 = 49</text>
    <rect x="171" y="44" width="128" height="44" rx="9" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
    <text x="235" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">7 &lt; √54 &lt; 8</text>
    <text x="235" y="79" text-anchor="middle" font-size="9.5" fill="#78350f">Anggaran ≈ 7.3</text>
    <rect x="318" y="44" width="128" height="44" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="382" y="63" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">√64 = 8</text>
    <text x="382" y="79" text-anchor="middle" font-size="9.5" fill="#475569">8^2 = 64</text>
    <rect x="24" y="104" width="422" height="52" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="125" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Sifat Penting:  √(a/b) = √a / √b   |   √a x √a = a</text>
    <text x="235" y="144" text-anchor="middle" font-size="10" fill="#334155">Contoh: Luas segi empat sama = 225 cm^2 --&gt; Sisi = √225 = 15 cm</text>
  </svg>`;
}

function m1CubeVolume() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kubus isi padu kuasa tiga dan sifat tanda punca kuasa tiga">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">Kuasa Tiga &amp; Punca Kuasa Tiga</text>
    <polygon points="48,68 106,68 106,126 48,126" fill="#fecdd3" fill-opacity="0.55" stroke="#e11d48" stroke-width="2"/>
    <polygon points="48,68 74,48 132,48 106,68" fill="#fda4af" fill-opacity="0.55" stroke="#e11d48" stroke-width="2"/>
    <polygon points="106,68 132,48 132,106 106,126" fill="#fb7185" fill-opacity="0.45" stroke="#e11d48" stroke-width="2"/>
    <text x="77" y="101" text-anchor="middle" font-size="10.5" font-weight="800" fill="#881337">V = a^3</text>
    <text x="90" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Sisi = ³√V</text>
    <rect x="160" y="42" width="290" height="118" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="305" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Kuasa Tiga Sempurna</text>
    <text x="305" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">1, 8, 27, 64, 125, 216, 343, 512, 729, 1000</text>
    <text x="305" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#e11d48">Tanda Negatif Kekal: (-4)^3 = -64</text>
    <text x="305" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">Punca Negatif: ³√(-27) = -3  |  ³√(8/125) = 2/5</text>
  </svg>`;
}

export const DIAGRAMS_M1_B1_B3 = {
  "m1-integer-line": m1IntegerLine,
  "m1-frac-dec-line": m1FracDecLine,
  "m1-rational-ops": m1RationalOps,
  "m1-prime-factor-tree": m1PrimeFactorTree,
  "m1-fstb-methods": m1FstbMethods,
  "m1-gstk-methods": m1GstkMethods,
  "m1-square-grid": m1SquareGrid,
  "m1-sqrt-estimate": m1SqrtEstimate,
  "m1-cube-volume": m1CubeVolume
};
