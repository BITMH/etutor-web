function amRadianUnit() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Takrifan satu radian dan penukaran darjah ke radian">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <circle cx="116" cy="90" r="56" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <path d="M116 90 L172 90 A56 56 0 0 0 146 43 Z" fill="#93c5fd" fill-opacity="0.5" stroke="#1e3a8a" stroke-width="2"/>
    <text x="142" y="102" font-size="10" font-weight="800" fill="#1e3a8a">j</text><text x="166" y="64" font-size="10" font-weight="800" fill="#e11d48">s = j</text>
    <text x="128" y="83" font-size="10" font-weight="800" fill="#059669">1 rad</text>
    <rect x="218" y="28" width="234" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="335" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Penukaran Sudut</text>
    <text x="335" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">pi radian = 180 darjah</text>
    <text x="335" y="98" text-anchor="middle" font-size="10" fill="#0f172a">Darjah -&gt; Rad: darab (pi / 180)</text>
    <text x="335" y="118" text-anchor="middle" font-size="10" fill="#059669">Rad -&gt; Darjah: darab (180 / pi)</text>
  </svg>`;
}

function amArcLength() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Panjang lengkok s = j teta dan perentas AB">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <path d="M62 126 L168 126 A106 106 0 0 0 120 36 Z" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>
    <line x1="168" y1="126" x2="120" y2="36" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="114" y="140" font-size="10" font-weight="800" fill="#059669">j</text><text x="158" y="76" font-size="10.5" font-weight="800" fill="#2563eb">s = j teta</text>
    <rect x="224" y="28" width="228" height="122" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="338" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Lengkok &amp; Perentas</text>
    <text x="338" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">s = j teta  (teta dlm radian)</text>
    <text x="338" y="102" text-anchor="middle" font-size="10" fill="#d97706">Perentas AB = 2 j sin(teta/2)</text>
    <text x="338" y="124" text-anchor="middle" font-size="9.5" fill="#334155">Perimeter tembereng = s + AB</text>
  </svg>`;
}

function amSectorArea() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Luas sektor dan luas tembereng bulatan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <path d="M62 126 L168 126 A106 106 0 0 0 116 34 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <path d="M168 126 A106 106 0 0 0 116 34 L168 126 Z" fill="#fda4af" fill-opacity="0.55" stroke="#e11d48" stroke-width="2"/>
    <rect x="222" y="28" width="230" height="122" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="337" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Luas Sektor &amp; Tembereng</text>
    <text x="337" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Luas Sektor L = 1/2 j^2 teta</text>
    <text x="337" y="100" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">Luas Segi Tiga = 1/2 j^2 sin teta</text>
    <text x="337" y="124" text-anchor="middle" font-size="10" fill="#065f46">Tembereng = 1/2 j^2 (teta - sin teta)</text>
  </svg>`;
}

function amCircularApps() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aplikasi sukatan membulat dua bulatan bersilang">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <circle cx="96" cy="90" r="46" fill="#bfdbfe" fill-opacity="0.35" stroke="#2563eb" stroke-width="2"/>
    <circle cx="152" cy="90" r="46" fill="#a7f3d0" fill-opacity="0.35" stroke="#059669" stroke-width="2"/>
    <rect x="228" y="28" width="224" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="340" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Strategi Soalan Berlorek</text>
    <text x="340" y="76" text-anchor="middle" font-size="10" fill="#0f172a">1. Tukar kalkulator ke mod RAD</text>
    <text x="340" y="98" text-anchor="middle" font-size="10" fill="#0f172a">2. Pisah bentuk jadi sektor + segi tiga</text>
    <text x="340" y="120" text-anchor="middle" font-size="10" fill="#e11d48">3. Guna Petua Kosinus jika teta tiada</text>
  </svg>`;
}

function amLimitDiff() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Konsep had fungsi dan prinsip pertama pembezaan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Had Fungsi &amp; Prinsip Pertama Pembezaan</text>
    <rect x="24" y="44" width="200" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="124" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Mencari Had (0/0)</text>
    <text x="124" y="94" text-anchor="middle" font-size="10" fill="#0f172a">1. Faktorkan pengangka/penyebut</text>
    <text x="124" y="114" text-anchor="middle" font-size="10" fill="#0f172a">2. Atau darab konjugat jika surd</text>
    <text x="124" y="134" text-anchor="middle" font-size="9.5" fill="#059669">Mansuh faktor (x - a) lalu ganti</text>
    <rect x="244" y="44" width="202" height="110" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="345" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Prinsip Pertama</text>
    <text x="345" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">dy/dx = had(dx-&gt;0) dy / dx</text>
    <text x="345" y="124" text-anchor="middle" font-size="10" fill="#d97706">Kecerunan tangen pada titik (x, y)</text>
  </svg>`;
}

function amDiffRules() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Petua pembezaan kuasa, rantai, hasil darab dan hasil bahagi">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">Empat Petua Pembezaan Peringkat Pertama</text>
    <rect x="22" y="42" width="206" height="52" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="125" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Kuasa Asas</text>
    <text x="125" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">d/dx (a x^n) = a n x^(n-1)</text>
    <rect x="242" y="42" width="206" height="52" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="345" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Petua Rantai (Komposit)</text>
    <text x="345" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">dy/dx = dy/du x du/dx</text>
    <rect x="22" y="104" width="206" height="52" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="125" y="123" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Hasil Darab (u v)</text>
    <text x="125" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">u dv/dx + v du/dx</text>
    <rect x="242" y="104" width="206" height="52" rx="9" fill="#fff1f2" stroke="#fda4af"/>
    <text x="345" y="123" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Hasil Bahagi (u / v)</text>
    <text x="345" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">(v du/dx - u dv/dx) / v^2</text>
  </svg>`;
}

function amSecondDeriv() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pembezaan peringkat kedua dan penentuan titik maksimum atau minimum">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Titik Pusingan (dy/dx = 0) &amp; Ujian Terbitan Kedua</text>
    <rect x="24" y="46" width="200" height="106" rx="10" fill="#fff1f2" stroke="#fda4af"/>
    <text x="124" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">d^2y / dx^2 &lt; 0</text>
    <text x="124" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">Titik Maksimum</text>
    <text x="124" y="124" text-anchor="middle" font-size="9.5" fill="#334155">Lengkung melengkung ke bawah</text>
    <rect x="244" y="46" width="202" height="106" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="345" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">d^2y / dx^2 &gt; 0</text>
    <text x="345" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">Titik Minimum</text>
    <text x="345" y="124" text-anchor="middle" font-size="9.5" fill="#334155">Lengkung melengkung ke atas</text>
  </svg>`;
}

function amDiffApps() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aplikasi tangen normal kadar perubahan dan tokokan kecil">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">Aplikasi Pembezaan</text>
    <rect x="22" y="42" width="206" height="52" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="125" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Tangen &amp; Normal</text>
    <text x="125" y="80" text-anchor="middle" font-size="10" fill="#0f172a">m_T = dy/dx | m_N = -1 / m_T</text>
    <rect x="242" y="42" width="206" height="52" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="345" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Kadar Perubahan</text>
    <text x="345" y="80" text-anchor="middle" font-size="10" fill="#0f172a">dy/dt = dy/dx x dx/dt</text>
    <rect x="22" y="104" width="426" height="52" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="235" y="125" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Penghampiran &amp; Tokokan Kecil</text>
    <text x="235" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">dy ~ (dy/dx) dx  |  y_baru ~ y_asal + dy</text>
  </svg>`;
}

function amIntReverse() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kitaran songsangan pembezaan dan pengamiran">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Pengamiran ialah Songsangan Pembezaan</text>
    <rect x="48" y="54" width="120" height="52" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <text x="108" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">y = f(x)</text>
    <rect x="302" y="54" width="120" height="52" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <text x="362" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">dy/dx = f'(x)</text>
    <path d="M172 64 L296 64" stroke="#2563eb" stroke-width="2.5"/><path d="M296 96 L172 96" stroke="#7c3aed" stroke-width="2.5"/>
    <text x="234" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">Bezakan d/dx</text>
    <text x="234" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7c3aed">Kamirkan int dx</text>
    <text x="235" y="148" text-anchor="middle" font-size="10" fill="#334155">Jika d/dx [F(x)] = f(x), maka int f(x) dx = F(x) + c</text>
  </svg>`;
}

function amIndefInt() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus kamiran tak tentu dan pemalar pengamiran c">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Kamiran Tak Tentu &amp; Kaedah Gantian</text>
    <rect x="24" y="44" width="204" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="126" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Rumus Kuasa Asas</text>
    <text x="126" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">int ax^n dx = a x^(n+1)/(n+1) + c</text>
    <text x="126" y="124" text-anchor="middle" font-size="9.5" fill="#e11d48">(syarat n != -1; jgn lupa + c!)</text>
    <rect x="244" y="44" width="202" height="110" rx="10" fill="#f5f3ff" stroke="#c4b5fd"/>
    <text x="345" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">Ungkapan Linear (ax+b)^n</text>
    <text x="345" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">(ax+b)^(n+1) / [a(n+1)] + c</text>
    <text x="345" y="124" text-anchor="middle" font-size="9.5" fill="#059669">Ganti titik (x, y) untuk cari nilai c</text>
  </svg>`;
}

function amDefIntArea() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Luas di bawah lengkung dan isi padu janaan kamiran tentu">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="36" y1="138" x2="212" y2="138" stroke="#475569" stroke-width="1.4"/><line x1="48" y1="24" x2="48" y2="148" stroke="#475569" stroke-width="1.4"/>
    <path d="M68,138 L68,94 Q116,44 176,56 L176,138 Z" fill="#10b981" fill-opacity="0.3" stroke="#059669" stroke-width="2.4"/>
    <text x="122" y="108" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Luas Rantau</text>
    <rect x="226" y="28" width="226" height="122" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="339" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Kamiran Tentu [F(x)]_a^b</text>
    <text x="339" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Luas paksi-x = int_a^b y dx</text>
    <text x="339" y="98" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Luas paksi-y = int_c^d x dy</text>
    <text x="339" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">Isi Padu = pi int y^2 dx</text>
  </svg>`;
}

function amIntApps() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Luas antara dua lengkung dan isi padu kon janaan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Aplikasi Pengamiran: Luas Antara Dua Lengkung</text>
    <rect x="28" y="46" width="414" height="44" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="235" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Luas = int_a^b (y_atas - y_bawah) dx  (atau kira terpisah)</text>
    <rect x="28" y="100" width="200" height="54" rx="9" fill="#fff1f2" stroke="#fda4af"/>
    <text x="128" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">Rantau bawah paksi-x</text>
    <text x="128" y="140" text-anchor="middle" font-size="9.5" fill="#0f172a">Ambil nilai mutlak |Luas| (+ve)</text>
    <rect x="242" y="100" width="200" height="54" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="342" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Isi Padu Janaan Kon</text>
    <text x="342" y="140" text-anchor="middle" font-size="9.5" fill="#0f172a">Jangan lupa darab pi &amp; tolak rongga</text>
  </svg>`;
}

function amPermutation() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pilih atur nPr bulatan dan unsur secaman">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">Pilih Atur (Tertib PENTING!)</text>
    <rect x="24" y="44" width="200" height="110" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="124" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Pilih Atur Asas</text>
    <text x="124" y="94" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">nPr = n! / (n - r)!</text>
    <text x="124" y="122" text-anchor="middle" font-size="10" fill="#334155">Semua n objek: n! cara</text>
    <rect x="244" y="44" width="202" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="345" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Dua Kes Khas</text>
    <text x="345" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Bulatan: (n - 1)!</text>
    <text x="345" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e11d48">Secaman: n! / (a! b! c!)</text>
  </svg>`;
}

function amCombination() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Gabungan nCr pemilihan tidak mengikut tertib">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">Gabungan (Tertib TIDAK Penting)</text>
    <rect x="28" y="44" width="414" height="44" rx="9" fill="#ecfdf5" stroke="#34d399"/>
    <text x="235" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">nCr = n! / [r! (n - r)!]  =  nPr / r!</text>
    <rect x="28" y="100" width="200" height="54" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="128" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Kata Kunci 'DAN'</text>
    <text x="128" y="140" text-anchor="middle" font-size="9.5" fill="#0f172a">Guna operasi DARAB (x)</text>
    <rect x="242" y="100" width="200" height="54" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="342" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Kata Kunci 'ATAU'</text>
    <text x="342" y="140" text-anchor="middle" font-size="9.5" fill="#0f172a">Guna operasi TAMBAH (+)</text>
  </svg>`;
}

export const DIAGRAMS_AM_T5_B1_B4 = {
  "am-radian-unit": amRadianUnit,
  "am-arc-length": amArcLength,
  "am-sector-area": amSectorArea,
  "am-circular-apps": amCircularApps,
  "am-limit-diff": amLimitDiff,
  "am-diff-rules": amDiffRules,
  "am-second-deriv": amSecondDeriv,
  "am-diff-apps": amDiffApps,
  "am-int-reverse": amIntReverse,
  "am-indef-int": amIndefInt,
  "am-def-int-area": amDefIntArea,
  "am-int-apps": amIntApps,
  "am-permutation": amPermutation,
  "am-combination": amCombination
};
