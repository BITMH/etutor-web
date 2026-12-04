function amPlot(fn, x0, x1, toX, toY, steps = 36) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    pts.push(`${i === 0 ? "M" : "L"}${toX(x).toFixed(1)},${toY(fn(x)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function amFunctionMap() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pemetaan domain kodomain julat dan graf nilai mutlak">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/><rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Domain, Kodomain &amp; Julat</text>
    <ellipse cx="66" cy="96" rx="34" ry="48" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <ellipse cx="166" cy="96" rx="34" ry="48" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    <ellipse cx="166" cy="86" rx="22" ry="26" fill="#d1fae5" stroke="#10b981" stroke-dasharray="3 2"/>
    <path d="M74 72 L156 72 M74 96 L156 96" stroke="#2563eb" stroke-width="2"/>
    <text x="66" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Domain (Objek x)</text>
    <text x="166" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Kodomain &amp; Julat</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">Graf Nilai Mutlak f(x)=|x-2|</text>
    <line x1="274" y1="138" x2="438" y2="138" stroke="#475569" stroke-width="1.3"/><line x1="312" y1="36" x2="312" y2="152" stroke="#475569" stroke-width="1.3"/>
    <polyline points="282,66 354,138 426,66" fill="none" stroke="#e11d48" stroke-width="2.8"/>
    <text x="354" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">Bucu V pada y=0 (x=2)</text>
  </svg>`;
}

function amCompositeFn() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rajah anak panah fungsi gubahan gf dan fg">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Fungsi Gubahan gf(x) = g(f(x)) : Jalan f Dahulu!</text>
    <ellipse cx="86" cy="94" rx="44" ry="44" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <ellipse cx="235" cy="94" rx="44" ry="44" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
    <ellipse cx="384" cy="94" rx="44" ry="44" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    <text x="86" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">x</text>
    <text x="235" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">f(x)</text>
    <text x="384" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">gf(x)</text>
    <path d="M126 78 Q160 50 194 78" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <path d="M275 78 Q309 50 343 78" fill="none" stroke="#d97706" stroke-width="2.5"/>
    <path d="M118 124 Q235 162 352 124" fill="none" stroke="#059669" stroke-width="2.6" stroke-dasharray="5 3"/>
    <text x="160" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">f</text>
    <text x="309" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">g</text>
    <text x="235" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Terus: gf(x)  |  Awas: gf != fg</text>
  </svg>`;
}

function amInverseFn() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pantulan graf fungsi songsang pada garis y sama dengan x">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="48" y1="142" x2="226" y2="142" stroke="#475569" stroke-width="1.4"/><line x1="68" y1="22" x2="68" y2="156" stroke="#475569" stroke-width="1.4"/>
    <line x1="56" y1="154" x2="206" y2="28" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.6"/>
    <path d="M68 118 Q128 112 178 44" fill="none" stroke="#2563eb" stroke-width="2.8"/>
    <path d="M96 142 Q102 86 196 54" fill="none" stroke="#e11d48" stroke-width="2.8"/>
    <text x="172" y="38" font-size="9.5" font-weight="800" fill="#64748b">y = x</text>
    <text x="152" y="64" font-size="10" font-weight="800" fill="#2563eb">f(x)</text>
    <text x="128" y="128" font-size="10" font-weight="800" fill="#e11d48">f^-1(x)</text>
    <rect x="242" y="28" width="210" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="347" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Sifat Fungsi Songsang</text>
    <text x="347" y="76" text-anchor="middle" font-size="10" fill="#0f172a">Wujud hanya utk fungsi satu-ke-satu</text>
    <text x="347" y="98" text-anchor="middle" font-size="10" fill="#059669">f(a) = b  &lt;=&gt;  f^-1(b) = a</text>
    <text x="347" y="120" text-anchor="middle" font-size="10" fill="#e11d48">f f^-1(x) = f^-1 f(x) = x</text>
  </svg>`;
}

function amQuadIneq() {
  const p = amPlot((x) => x * x - 4, -2.8, 2.8, (x) => 126 + x * 32, (y) => 112 - y * 14);
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf ketaksamaan kuadratik positif dan negatif">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="28" y1="112" x2="226" y2="112" stroke="#475569" stroke-width="1.4"/>
    <path d="${p}" fill="none" stroke="#2563eb" stroke-width="2.8"/>
    <circle cx="62" cy="112" r="4.5" fill="#dc2626"/><circle cx="190" cy="112" r="4.5" fill="#dc2626"/>
    <text x="58" y="128" font-size="10" font-weight="800" fill="#dc2626">alpha</text><text x="184" y="128" font-size="10" font-weight="800" fill="#dc2626">beta</text>
    <text x="126" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">Rantau &lt; 0: di bawah paksi-x</text>
    <rect x="246" y="28" width="206" height="122" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="349" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Kaedah Lakaran Graf (a &gt; 0)</text>
    <text x="349" y="74" text-anchor="middle" font-size="10" fill="#0f172a">1. Pastikan pekali x^2 positif</text>
    <text x="349" y="96" text-anchor="middle" font-size="10" fill="#e11d48">&gt; 0: x &lt; alpha atau x &gt; beta</text>
    <text x="349" y="118" text-anchor="middle" font-size="10" fill="#059669">&lt; 0: alpha &lt; x &lt; beta</text>
  </svg>`;
}

function amDiscriminant() {
  const c1 = amPlot((x) => x * x - 1.2, -2, 2, (x) => 82 + x * 28, (y) => 112 - y * 20);
  const c2 = amPlot((x) => x * x, -2, 2, (x) => 235 + x * 28, (y) => 112 - y * 20);
  const c3 = amPlot((x) => x * x + 1, -2, 2, (x) => 388 + x * 28, (y) => 112 - y * 20);
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga kes pembezalayan b kuasa dua tolak empat ac">
    <rect x="4" y="4" width="148" height="167" rx="10" fill="#fff" stroke="#93c5fd"/><rect x="161" y="4" width="148" height="167" rx="10" fill="#fff" stroke="#6ee7b7"/><rect x="318" y="4" width="148" height="167" rx="10" fill="#fff" stroke="#fda4af"/>
    <line x1="18" y1="112" x2="140" y2="112" stroke="#64748b"/><path d="${c1}" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <text x="78" y="25" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">b^2 - 4ac &gt; 0</text><text x="78" y="152" text-anchor="middle" font-size="9.5" fill="#1e3a8a">2 punca nyata berbeza</text>
    <line x1="175" y1="112" x2="297" y2="112" stroke="#64748b"/><path d="${c2}" fill="none" stroke="#059669" stroke-width="2.5"/>
    <text x="235" y="25" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">b^2 - 4ac = 0</text><text x="235" y="152" text-anchor="middle" font-size="9.5" fill="#065f46">2 punca nyata sama</text>
    <line x1="332" y1="112" x2="454" y2="112" stroke="#64748b"/><path d="${c3}" fill="none" stroke="#e11d48" stroke-width="2.5"/>
    <text x="392" y="25" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">b^2 - 4ac &lt; 0</text><text x="392" y="152" text-anchor="middle" font-size="9.5" fill="#9f1239">Tiada punca nyata</text>
  </svg>`;
}

function amVertexForm() {
  const c = amPlot((x) => 0.7 * (x - 1.5) * (x - 1.5) - 1.5, -1, 4, (x) => 80 + x * 32, (y) => 112 - y * 20);
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Bentuk verteks fungsi kuadratik dan titik pusingan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="38" y1="112" x2="226" y2="112" stroke="#475569" stroke-width="1.3"/><line x1="80" y1="24" x2="80" y2="156" stroke="#475569" stroke-width="1.3"/>
    <line x1="128" y1="28" x2="128" y2="154" stroke="#2563eb" stroke-dasharray="4 3"/>
    <path d="${c}" fill="none" stroke="#0d9488" stroke-width="2.8"/><circle cx="128" cy="142" r="4.5" fill="#dc2626"/>
    <text x="136" y="148" font-size="9.5" font-weight="800" fill="#dc2626">Verteks (h, k)</text>
    <rect x="242" y="26" width="210" height="124" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="347" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Bentuk Verteks</text>
    <text x="347" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">f(x) = a(x - h)^2 + k</text>
    <text x="347" y="98" text-anchor="middle" font-size="10" fill="#1e3a8a">Paksi simetri: x = h</text>
    <text x="347" y="120" text-anchor="middle" font-size="10" fill="#dc2626">Nilai min/maks: k pada (h, k)</text>
  </svg>`;
}

function amLinear3Var() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sistem persamaan linear tiga pemboleh ubah kaedah penghapusan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Sistem 3 Pemboleh Ubah (x, y, z) — Kaedah Penghapusan</text>
    <rect x="22" y="46" width="128" height="62" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="86" y="70" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">1. Hapus 1 huruf</text>
    <text x="86" y="88" text-anchor="middle" font-size="9.5" fill="#0f172a">Pasang (1)+(2) &amp; (2)+(3)</text>
    <rect x="171" y="46" width="128" height="62" rx="9" fill="#fffbeb" stroke="#d97706"/>
    <text x="235" y="70" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">2. Selesai 2x2</text>
    <text x="235" y="88" text-anchor="middle" font-size="9.5" fill="#0f172a">Dapat 2 nilai dahulu</text>
    <rect x="320" y="46" width="128" height="62" rx="9" fill="#ecfdf5" stroke="#059669"/>
    <text x="384" y="70" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">3. Ganti Balik</text>
    <text x="384" y="88" text-anchor="middle" font-size="9.5" fill="#0f172a">Cari nilai ketiga &amp; semak</text>
    <text x="235" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#e11d48">Kes Khas: 0 = 0 (penyelesaian tak terhingga) | 0 = 5 (tiada penyelesaian)</text>
  </svg>`;
}

function amSimulNonlinear() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Persilangan garis lurus dan lengkung persamaan serentak">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <circle cx="116" cy="92" r="48" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <line x1="46" y1="136" x2="188" y2="42" stroke="#d97706" stroke-width="2.6"/>
    <circle cx="78" cy="115" r="4.5" fill="#dc2626"/><circle cx="154" cy="65" r="4.5" fill="#dc2626"/>
    <text x="116" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Titik silang = punca serentak</text>
    <rect x="228" y="28" width="224" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="340" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Strategi Penggantian</text>
    <text x="340" y="74" text-anchor="middle" font-size="10" fill="#0f172a">1. Pilih persamaan LINEAR mudah</text>
    <text x="340" y="96" text-anchor="middle" font-size="10" fill="#0f172a">2. Ganti ke persamaan TAK LINEAR</text>
    <text x="340" y="118" text-anchor="middle" font-size="10" fill="#059669">3. Selesai kuadratik -> ganti balik</text>
  </svg>`;
}

function amIndicesLaws() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hukum asas indeks a kuasa m dan n">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Tujuh Hukum Indeks Wajib</text>
    <rect x="24" y="42" width="204" height="114" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="126" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">a^m x a^n = a^(m+n)</text>
    <text x="126" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">a^m / a^n = a^(m-n)</text>
    <text x="126" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">(a^m)^n = a^(mn)</text>
    <text x="126" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">a^0 = 1  (a != 0)</text>
    <rect x="242" y="42" width="204" height="114" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="344" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">a^-n = 1 / a^n</text>
    <text x="344" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">a^(m/n) = (punca_n(a))^m</text>
    <text x="344" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">Samakan asas: a^x = a^y =&gt; x = y</text>
  </svg>`;
}

function amSurdsConjugate() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hukum surd dan penisbahan penyebut guna konjugat">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">Hukum Surd &amp; Konjugat Penyebut</text>
    <rect x="24" y="44" width="200" height="110" rx="10" fill="#f0fdfa" stroke="#5eead4"/>
    <text x="124" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">Hukum Asas Surd</text>
    <text x="124" y="92" text-anchor="middle" font-size="10.5" fill="#0f172a">punca(ab) = punca(a) x punca(b)</text>
    <text x="124" y="114" text-anchor="middle" font-size="10.5" fill="#0f172a">punca(a) x punca(a) = a</text>
    <text x="124" y="136" text-anchor="middle" font-size="9.5" fill="#e11d48">Awas: punca(a+b) != punca(a)+punca(b)</text>
    <rect x="242" y="44" width="204" height="110" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="344" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Nisbahkan Penyebut</text>
    <text x="344" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Konjugat (a + punca b)</text>
    <text x="344" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">ialah (a - punca b)</text>
    <text x="344" y="136" text-anchor="middle" font-size="9.5" fill="#334155">Hasil darab = a^2 - b (tiada surd)</text>
  </svg>`;
}

function amLogLaws() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hukum logaritma dan tukar asas">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Indeks ke Logaritma &amp; Hukum Log</text>
    <rect x="24" y="42" width="198" height="112" rx="10" fill="#f5f3ff" stroke="#c4b5fd"/>
    <text x="123" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">N = a^x  &lt;=&gt;  log_a N = x</text>
    <text x="123" y="94" text-anchor="middle" font-size="10.5" fill="#0f172a">log_a (xy) = log_a x + log_a y</text>
    <text x="123" y="116" text-anchor="middle" font-size="10.5" fill="#0f172a">log_a (x/y) = log_a x - log_a y</text>
    <text x="123" y="138" text-anchor="middle" font-size="10.5" fill="#0f172a">log_a x^k = k log_a x</text>
    <rect x="240" y="42" width="206" height="112" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="343" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Tukar Asas &amp; Nilai Khas</text>
    <text x="343" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">log_a b = log_c b / log_c a</text>
    <text x="343" y="118" text-anchor="middle" font-size="10.5" fill="#059669">log_a a = 1  |  log_a 1 = 0</text>
    <text x="343" y="138" text-anchor="middle" font-size="9.5" fill="#e11d48">log_a b = 1 / log_b a</text>
  </svg>`;
}

function amLogApps() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aplikasi eksponen dan logaritma dalam pertumbuhan dan susut nilai">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="42" y1="142" x2="216" y2="142" stroke="#475569" stroke-width="1.3"/><line x1="42" y1="26" x2="42" y2="145" stroke="#475569" stroke-width="1.3"/>
    <path d="M44 134 Q124 126 196 36" fill="none" stroke="#059669" stroke-width="3"/>
    <text x="148" y="60" font-size="10" font-weight="800" fill="#059669">A = P(1+r)^t</text>
    <rect x="234" y="28" width="218" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="343" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Penyelesaian Kuasa t</text>
    <text x="343" y="76" text-anchor="middle" font-size="10" fill="#0f172a">1. Ambil log_10 atau ln kedua sisi</text>
    <text x="343" y="98" text-anchor="middle" font-size="10" fill="#0f172a">2. Turunkan eksponen t ke hadapan</text>
    <text x="343" y="120" text-anchor="middle" font-size="10" fill="#e11d48">3. Awas tanda jika bahagi log(&lt; 1)</text>
  </svg>`;
}

function amApSeries() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus janjang aritmetik Tn dan Sn">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Janjang Aritmetik (JA): Beza Sepunya d = T_n - T_(n-1)</text>
    <rect x="24" y="46" width="200" height="106" rx="10" fill="#eff6ff" stroke="#60a5fa"/>
    <text x="124" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Sebutan ke-n</text>
    <text x="124" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">T_n = a + (n - 1)d</text>
    <text x="124" y="128" text-anchor="middle" font-size="10" fill="#059669">T_n = S_n - S_(n-1)</text>
    <rect x="244" y="46" width="202" height="106" rx="10" fill="#ecfdf5" stroke="#34d399"/>
    <text x="345" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Hasil Tambah n Sebutan</text>
    <text x="345" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">S_n = n/2 [2a + (n-1)d]</text>
    <text x="345" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">atau S_n = n/2 (a + l)</text>
  </svg>`;
}

function amGpSeries() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus janjang geometri Tn Sn dan hasil tambah ketakterhinggaan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">Janjang Geometri (JG): Nisbah Sepunya r = T_n / T_(n-1)</text>
    <rect x="24" y="44" width="200" height="110" rx="10" fill="#fffbeb" stroke="#fbbf24"/>
    <text x="124" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">T_n = a r^(n - 1)</text>
    <text x="124" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">S_n = a(1 - r^n)/(1 - r)</text>
    <text x="124" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">atau a(r^n - 1)/(r - 1)</text>
    <rect x="244" y="44" width="202" height="110" rx="10" fill="#fff1f2" stroke="#fda4af"/>
    <text x="345" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Ketakterhinggaan (|r| &lt; 1)</text>
    <text x="345" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#e11d48">S_inf = a / (1 - r)</text>
    <text x="345" y="130" text-anchor="middle" font-size="9.5" fill="#334155">Perpuluhan berulang guna S_inf</text>
  </svg>`;
}

export const DIAGRAMS_AM_T4_B1_B5 = {
  "am-function-map": amFunctionMap,
  "am-composite-fn": amCompositeFn,
  "am-inverse-fn": amInverseFn,
  "am-quad-ineq": amQuadIneq,
  "am-discriminant": amDiscriminant,
  "am-vertex-form": amVertexForm,
  "am-linear-3var": amLinear3Var,
  "am-simul-nonlinear": amSimulNonlinear,
  "am-indices-laws": amIndicesLaws,
  "am-surds-conjugate": amSurdsConjugate,
  "am-log-laws": amLogLaws,
  "am-log-apps": amLogApps,
  "am-ap-series": amApSeries,
  "am-gp-series": amGpSeries
};
