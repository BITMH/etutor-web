function m2RegularPolygon() {
  const pts = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(98 + 48 * Math.cos(a)).toFixed(1)},${(92 + 48 * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Heksagon sekata dengan paksi simetri dan sudut pusat 60 darjah">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">4.1 Poligon Sekata: Sisi Sama &amp; Sudut Sama</text>
    <polygon points="${pts}" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="98" y1="38" x2="98" y2="146" stroke="#dc2626" stroke-dasharray="4 3"/>
    <line x1="50" y1="65" x2="146" y2="119" stroke="#dc2626" stroke-dasharray="4 3"/>
    <line x1="50" y1="119" x2="146" y2="65" stroke="#dc2626" stroke-dasharray="4 3"/>
    <circle cx="98" cy="92" r="3" fill="#dc2626"/>
    <text x="115" y="88" font-size="9.5" font-weight="700" fill="#dc2626">60&#176;</text>
    <rect x="186" y="40" width="264" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="318" y="62" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Ciri Poligon Sekata (n sisi)</text>
    <text x="318" y="84" text-anchor="middle" font-size="10" fill="#334155">1. Semua sisi sama panjang &amp; sudut sama</text>
    <text x="318" y="104" text-anchor="middle" font-size="10" fill="#059669">2. Bilangan paksi simetri = n</text>
    <text x="318" y="124" text-anchor="middle" font-size="10" fill="#2563eb">3. Sudut pusat pembinaan = 360&#176; / n</text>
    <text x="318" y="142" text-anchor="middle" font-size="9.5" fill="#dc2626">Contoh heksagon (n=6): 6 paksi, 60&#176;</text>
  </svg>`;
}

function m2PolygonAngles() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sudut pedalaman dan sudut peluaran pada bucu poligon">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">4.2 Sudut Pedalaman &amp; Sudut Peluaran Poligon</text>
    <polygon points="48,132 42,74 98,42 150,74 142,132" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.2"/>
    <line x1="142" y1="132" x2="196" y2="132" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M126 132 A16 16 0 0 1 144 116" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <path d="M144 116 A16 16 0 0 1 158 132" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="108" y="118" font-size="9.5" font-weight="700" fill="#2563eb">Pedalaman</text>
    <text x="155" y="114" font-size="9.5" font-weight="700" fill="#dc2626">Peluaran</text>
    <rect x="210" y="38" width="242" height="118" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="331" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Rumus Penting Poligon (n sisi)</text>
    <text x="331" y="82" text-anchor="middle" font-size="10" fill="#0f172a">Jumlah pedalaman = (n - 2) x 180&#176;</text>
    <text x="331" y="102" text-anchor="middle" font-size="10" fill="#dc2626">Jumlah semua peluaran = 360&#176;</text>
    <text x="331" y="122" text-anchor="middle" font-size="10" fill="#059669">Pedalaman + Peluaran = 180&#176;</text>
    <text x="331" y="142" text-anchor="middle" font-size="9.5" fill="#7c3aed">Poligon sekata: n = 360&#176; / Peluaran</text>
  </svg>`;
}

function m2CircleParts() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Bahagian bulatan termasuk pusat, jejari, diameter, perentas, sektor dan tembereng">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">5.1 Bahagian &amp; Sifat Asas Bulatan</text>
    <circle cx="110" cy="96" r="56" fill="#f0fdfa" stroke="#0d9488" stroke-width="2.2"/>
    <path d="M110 96 L158 68 A56 56 0 0 1 166 96 Z" fill="#99f6e4" fill-opacity="0.7"/>
    <path d="M68 132 L152 132 A56 56 0 0 1 68 132 Z" fill="#fde68a" fill-opacity="0.8"/>
    <line x1="54" y1="96" x2="166" y2="96" stroke="#2563eb" stroke-width="2"/>
    <line x1="110" y1="96" x2="158" y2="68" stroke="#059669" stroke-width="2"/>
    <line x1="68" y1="132" x2="152" y2="132" stroke="#d97706" stroke-width="2.2"/>
    <circle cx="110" cy="96" r="3.5" fill="#dc2626"/>
    <text x="103" y="90" font-size="9.5" font-weight="800" fill="#dc2626">O</text>
    <text x="132" y="75" font-size="9" font-weight="700" fill="#059669">Jejari</text>
    <text x="72" y="92" font-size="9" font-weight="700" fill="#2563eb">Diameter</text>
    <text x="110" y="127" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Perentas</text>
    <rect x="196" y="38" width="256" height="118" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="324" y="59" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Istilah Utama Bulatan</text>
    <text x="208" y="79" font-size="9.5" fill="#2563eb">Diameter (d = 2j): perentas terpanjang</text>
    <text x="208" y="98" font-size="9.5" fill="#d97706">Perentas: sambung 2 titik lilitan</text>
    <text x="208" y="117" font-size="9.5" fill="#0d9488">Sektor: dibatasi 2 jejari &amp; lengkok</text>
    <text x="208" y="136" font-size="9.5" fill="#92400e">Tembereng: dibatasi perentas &amp; lengkok</text>
  </svg>`;
}

function m2ChordSymmetry() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jejari berserenjang membahagi dua sama perentas dan Teorem Pythagoras">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">5.2 Sifat Simetri Perentas</text>
    <circle cx="110" cy="96" r="55" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="65" y1="126" x2="155" y2="126" stroke="#0f172a" stroke-width="2.4"/>
    <line x1="110" y1="96" x2="110" y2="151" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="110" y1="96" x2="155" y2="126" stroke="#059669" stroke-width="2"/>
    <rect x="110" y="119" width="7" height="7" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <circle cx="110" cy="96" r="3" fill="#dc2626"/>
    <text x="100" y="92" font-size="9.5" font-weight="800" fill="#dc2626">O</text>
    <text x="58" y="136" font-size="9" font-weight="700" fill="#0f172a">P</text>
    <text x="158" y="136" font-size="9" font-weight="700" fill="#0f172a">Q</text>
    <text x="137" y="108" font-size="9" font-weight="700" fill="#059669">j</text>
    <text x="99" y="114" font-size="9" font-weight="700" fill="#dc2626">d</text>
    <rect x="192" y="38" width="260" height="118" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="322" y="59" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">3 Hukum Simetri Perentas</text>
    <text x="204" y="80" font-size="9.5" fill="#334155">1. Jejari serenjang (90&#176;) membahagi dua</text>
    <text x="214" y="94" font-size="9.5" fill="#334155">sama perentas (PM = MQ)</text>
    <text x="204" y="113" font-size="9.5" fill="#059669">2. Perentas sama panjang = sama jarak O</text>
    <text x="204" y="133" font-size="10" font-weight="700" fill="#dc2626">3. Pythagoras: j^2 = d^2 + (PQ/2)^2</text>
  </svg>`;
}

function m2CircleAreaArc() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus lilitan, luas bulatan, panjang lengkok dan luas sektor">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">5.3 Lilitan, Luas Bulatan, Lengkok &amp; Sektor</text>
    <circle cx="104" cy="96" r="54" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <path d="M104 96 L151 69 A54 54 0 0 1 158 96 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.2"/>
    <path d="M151 69 A54 54 0 0 1 158 96" fill="none" stroke="#dc2626" stroke-width="3.2"/>
    <text x="122" y="92" font-size="9.5" font-weight="800" fill="#92400e">&#952;</text>
    <text x="125" y="76" font-size="9" font-weight="700" fill="#0f172a">j</text>
    <text x="163" y="85" font-size="9" font-weight="800" fill="#dc2626">Lengkok</text>
    <rect x="206" y="38" width="246" height="118" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="329" y="59" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">4 Rumus Teras Bulatan</text>
    <text x="329" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">Lilitan = 2 x pi x j = pi x d</text>
    <text x="329" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">Luas Bulatan = pi x j^2</text>
    <text x="329" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Panjang Lengkok = (&#952;/360&#176;) x 2 x pi x j</text>
    <text x="329" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Luas Sektor = (&#952;/360&#176;) x pi x j^2</text>
  </svg>`;
}

function m23dProperties() {
  const cards = [
    ["Prisma", "2 tapak kongruen", "Muka sisi segi 4", "#eff6ff", "#1e3a8a"],
    ["Piramid", "1 tapak poligon", "Muka sisi segi 3", "#f5f3ff", "#5b21b6"],
    ["Silinder", "2 bulatan, 0 bucu", "1 satah lengkung", "#ecfdf5", "#065f46"],
    ["Kon", "1 bulatan, 1 puncak", "1 satah lengkung", "#fffbeb", "#92400e"],
    ["Sfera", "0 bucu, 0 tepi", "Semua titik jarak j", "#fff1f2", "#9f1239"]
  ];
  const boxes = cards.map((c, i) => {
    const x = 18 + (i % 3) * 148;
    const y = i < 3 ? 42 : 103;
    return `<rect x="${x}" y="${y}" width="138" height="50" rx="9" fill="${c[3]}" stroke="#cbd5e1"/>
      <text x="${x + 69}" y="${y + 18}" text-anchor="middle" font-size="11" font-weight="800" fill="${c[4]}">${c[0]}</text>
      <text x="${x + 69}" y="${y + 32}" text-anchor="middle" font-size="9" fill="#0f172a">${c[1]}</text>
      <text x="${x + 69}" y="${y + 44}" text-anchor="middle" font-size="9" fill="#475569">${c[2]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sifat geometri lima bentuk tiga dimensi utama">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">6.1 Sifat Geometri Bentuk Tiga Dimensi</text>
    ${boxes}
  </svg>`;
}

function m23dNets() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Bentangan dua dimensi bagi silinder, kon dan piramid">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">6.2 Bentangan Bentuk Tiga Dimensi</text>
    <rect x="18" y="38" width="138" height="118" rx="9" fill="#f0fdfa" stroke="#99f6e4"/>
    <text x="87" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">Bentangan Silinder</text>
    <circle cx="87" cy="74" r="11" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
    <rect x="42" y="87" width="90" height="34" fill="#fff" stroke="#0d9488" stroke-width="1.6"/>
    <text x="87" y="107" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">2 x pi x j (panjang)</text>
    <circle cx="87" cy="134" r="11" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
    <rect x="166" y="38" width="138" height="118" rx="9" fill="#eff6ff" stroke="#bfdbfe"/>
    <text x="235" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Bentangan Kon</text>
    <path d="M235 66 L202 106 A46 46 0 0 0 268 106 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
    <circle cx="235" cy="129" r="14" fill="#fff" stroke="#2563eb" stroke-width="1.6"/>
    <text x="235" y="95" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e3a8a">Sektor (s)</text>
    <rect x="314" y="38" width="138" height="118" rx="9" fill="#f5f3ff" stroke="#ddd6fe"/>
    <text x="383" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Bentangan Piramid</text>
    <rect x="365" y="88" width="36" height="36" fill="#fff" stroke="#7c3aed" stroke-width="1.6"/>
    <polygon points="365,88 401,88 383,64" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <polygon points="365,124 401,124 383,148" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <polygon points="365,88 365,124 341,106" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <polygon points="401,88 401,124 425,106" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  </svg>`;
}

function m23dSurfaceArea() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus luas permukaan prisma, piramid, silinder, kon dan sfera">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">6.3 Rumus Luas Permukaan Bentuk 3D</text>
    <rect x="18" y="38" width="212" height="56" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="124" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Silinder (tertutup)</text>
    <text x="124" y="77" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">LP = 2(pi)j^2 + 2(pi)jt</text>
    <rect x="240" y="38" width="212" height="56" rx="9" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="346" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Kon (s = tinggi sendeng)</text>
    <text x="346" y="77" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">LP = (pi)j^2 + (pi)js</text>
    <rect x="18" y="103" width="212" height="56" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="124" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Prisma &amp; Piramid</text>
    <text x="124" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Jumlah luas semua muka bentangan</text>
    <rect x="240" y="103" width="212" height="56" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="346" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Sfera &amp; Hemisfera Padu</text>
    <text x="346" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Sfera = 4(pi)j^2  |  Hemi = 3(pi)j^2</text>
  </svg>`;
}

function m23dVolume() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus isi padu prisma, silinder, piramid, kon dan sfera">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">6.4 Rumus Isi Padu Bentuk Tiga Dimensi</text>
    <rect x="18" y="38" width="138" height="118" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="87" y="59" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Prisma &amp; Silinder</text>
    <text x="87" y="84" text-anchor="middle" font-size="9.5" fill="#334155">Luas Keratan x t</text>
    <text x="87" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Silinder = (pi)j^2 t</text>
    <text x="87" y="136" text-anchor="middle" font-size="9" fill="#475569">Tapak seragam</text>
    <rect x="166" y="38" width="138" height="118" rx="9" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="235" y="59" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Piramid &amp; Kon</text>
    <text x="235" y="84" text-anchor="middle" font-size="9.5" fill="#334155">1/3 x Tapak x t</text>
    <text x="235" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Kon = (1/3)(pi)j^2 t</text>
    <text x="235" y="136" text-anchor="middle" font-size="9" fill="#475569">Berpuncak tajam (1/3)</text>
    <rect x="314" y="38" width="138" height="118" rx="9" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="383" y="59" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Sfera &amp; Hemisfera</text>
    <text x="383" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">Sfera = (4/3)(pi)j^3</text>
    <text x="383" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Hemi = (2/3)(pi)j^3</text>
    <text x="383" y="136" text-anchor="middle" font-size="9" fill="#475569">Bentuk gabungan: + / -</text>
  </svg>`;
}

export const DIAGRAMS_M2_B4_B6 = {
  "m2-regular-polygon": m2RegularPolygon,
  "m2-polygon-angles": m2PolygonAngles,
  "m2-circle-parts": m2CircleParts,
  "m2-chord-symmetry": m2ChordSymmetry,
  "m2-circle-area-arc": m2CircleAreaArc,
  "m2-3d-properties": m23dProperties,
  "m2-3d-nets": m23dNets,
  "m2-3d-surface-area": m23dSurfaceArea,
  "m2-3d-volume": m23dVolume
};
