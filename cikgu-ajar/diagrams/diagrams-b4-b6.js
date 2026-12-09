function vennIntersect() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Persilangan set P dan Q serta pelengkap">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">P bersilang Q (P n Q)</text>
    <circle cx="96" cy="96" r="44" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2"/>
    <circle cx="136" cy="96" r="44" fill="#dbeafe" fill-opacity="0.55" stroke="#0d9488" stroke-width="2"/>
    <path d="M 116 57 A 44 44 0 0 1 116 135 A 44 44 0 0 1 116 57 Z" fill="#2563eb" fill-opacity="0.55"/>
    <text x="72" y="99" font-size="11" font-weight="800" fill="#1e3a8a">P</text><text x="156" y="99" font-size="11" font-weight="800" fill="#0d9488">Q</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Pelengkap (P n Q)'</text>
    <rect x="262" y="34" width="184" height="122" rx="8" fill="#fef3c7" stroke="#94a3b8"/>
    <circle cx="334" cy="95" r="38" fill="#fef3c7" stroke="#2563eb" stroke-width="2"/>
    <circle cx="372" cy="95" r="38" fill="#fef3c7" stroke="#0d9488" stroke-width="2"/>
    <path d="M 353 62 A 38 38 0 0 1 353 128 A 38 38 0 0 1 353 62 Z" fill="#ffffff"/>
    <text x="434" y="50" font-size="10" font-weight="800" fill="#92400e">xi</text>
  </svg>`;
}

function vennUnion() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kesatuan set P dan Q serta pelengkap">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0d9488">Kesatuan Set (P u Q)</text>
    <circle cx="96" cy="96" r="44" fill="#99f6e4" fill-opacity="0.7" stroke="#0d9488" stroke-width="2.2"/>
    <circle cx="136" cy="96" r="44" fill="#99f6e4" fill-opacity="0.7" stroke="#0d9488" stroke-width="2.2"/>
    <text x="116" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">Semua unsur dalam P atau Q</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">Pelengkap Kesatuan (P u Q)'</text>
    <rect x="262" y="34" width="184" height="114" rx="8" fill="#fee2e2" stroke="#94a3b8"/>
    <circle cx="334" cy="92" r="36" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
    <circle cx="372" cy="92" r="36" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
    <text x="354" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Luar kedua-dua bulatan P dan Q</text>
  </svg>`;
}

function vennCombined() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Gabungan operasi tiga set pada rajah Venn">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="24" y="26" width="210" height="130" rx="10" fill="#f8fafc" stroke="#64748b"/>
    <circle cx="104" cy="78" r="36" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2"/>
    <circle cx="152" cy="78" r="36" fill="#d1fae5" fill-opacity="0.55" stroke="#059669" stroke-width="2"/>
    <circle cx="128" cy="116" r="36" fill="#fef3c7" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
    <text x="78" y="64" font-size="11" font-weight="800" fill="#1e3a8a">A</text><text x="174" y="64" font-size="11" font-weight="800" fill="#065f46">B</text>
    <text x="128" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">C</text>
    <text x="350" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Teknik Penomboran Rantau</text>
    <text x="350" y="74" text-anchor="middle" font-size="10.5" fill="#334155">1. Label setiap ruang dengan nombor 1, 2, 3...</text>
    <text x="350" y="96" text-anchor="middle" font-size="10.5" fill="#334155">2. Senaraikan nombor dalam kurungan dahulu</text>
    <text x="350" y="118" text-anchor="middle" font-size="10.5" fill="#334155">3. Jalankan operasi dari KIRI ke KANAN</text>
    <text x="350" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">4. Lorekkan rantau nombor jawapan sahaja</text>
  </svg>`;
}

function vennProblem() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Menyelesaikan masalah bilangan unsur set">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="24" y="28" width="210" height="122" rx="10" fill="#f8fafc" stroke="#64748b"/>
    <circle cx="102" cy="88" r="42" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
    <circle cx="156" cy="88" r="42" fill="#ecfdf5" fill-opacity="0.7" stroke="#059669" stroke-width="2"/>
    <text x="82" y="92" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">18 - x</text>
    <text x="129" y="92" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">x</text>
    <text x="176" y="92" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">15 - x</text>
    <text x="210" y="140" font-size="10.5" font-weight="800" fill="#475569">Luar = 4</text>
    <text x="350" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Formula Penting</text>
    <text x="350" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">n(A u B) = n(A) + n(B) - n(A n B)</text>
    <text x="350" y="110" text-anchor="middle" font-size="10.5" fill="#334155">Sentiasa isi bahagian TENGAH (x) dahulu,</text>
    <text x="350" y="130" text-anchor="middle" font-size="10.5" fill="#334155">kemudian tolak x pada bulatan kiri dan kanan.</text>
  </svg>`;
}

function graphBasic() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Bucu, tepi, gelung dan berbilang tepi graf">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <path d="M 90 56 Q 140 24 190 56" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <path d="M 90 56 Q 140 88 190 56" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <line x1="90" y1="56" x2="90" y2="132" stroke="#475569" stroke-width="2.5"/>
    <line x1="190" y1="56" x2="190" y2="132" stroke="#475569" stroke-width="2.5"/>
    <line x1="90" y1="132" x2="190" y2="132" stroke="#475569" stroke-width="2.5"/>
    <path d="M 190 56 C 232 24 232 88 190 56" fill="none" stroke="#e11d48" stroke-width="2.5"/>
    <circle cx="90" cy="56" r="10" fill="#1e3a8a"/><circle cx="190" cy="56" r="10" fill="#e11d48"/>
    <circle cx="90" cy="132" r="10" fill="#059669"/><circle cx="190" cy="132" r="10" fill="#059669"/>
    <text x="90" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">P</text><text x="190" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Q</text>
    <text x="90" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">R</text><text x="190" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">S</text>
    <text x="345" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Teorem Darjah Rangkaian</text>
    <text x="345" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Jumlah d(v) = 2 x E</text>
    <text x="345" y="106" text-anchor="middle" font-size="10.5" fill="#e11d48">1 Gelung di bucu Q = menyumbang 2 darjah!</text>
    <text x="345" y="128" text-anchor="middle" font-size="10.5" fill="#2563eb">Berbilang tepi (P-Q): kira setiap tepi</text>
  </svg>`;
}

function graphDirectedWeighted() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf terarah dan graf berpemberat">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Graf Terarah (d_in vs d_out)</text>
    <line x1="60" y1="88" x2="164" y2="60" stroke="#2563eb" stroke-width="2.6"/>
    <line x1="170" y1="68" x2="118" y2="128" stroke="#059669" stroke-width="2.6"/>
    <circle cx="58" cy="88" r="12" fill="#2563eb"/><circle cx="172" cy="58" r="12" fill="#0d9488"/><circle cx="114" cy="134" r="12" fill="#d97706"/>
    <text x="58" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">A</text><text x="172" y="62" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">B</text>
    <text x="114" y="138" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">C</text>
    <text x="116" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">d_in(B)=1, d_out(B)=1</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Graf Berpemberat (Jarak/Kos)</text>
    <line x1="296" y1="74" x2="412" y2="74" stroke="#059669" stroke-width="2.6"/>
    <line x1="296" y1="74" x2="354" y2="132" stroke="#d97706" stroke-width="2.6"/>
    <line x1="412" y1="74" x2="354" y2="132" stroke="#059669" stroke-width="2.6"/>
    <circle cx="296" cy="74" r="11" fill="#0f172a"/><circle cx="412" cy="74" r="11" fill="#0f172a"/><circle cx="354" cy="132" r="11" fill="#0f172a"/>
    <text x="354" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">12 km</text>
    <text x="312" y="114" font-size="10" font-weight="800" fill="#d97706">8 km</text><text x="386" y="114" font-size="10" font-weight="800" fill="#059669">5 km</text>
  </svg>`;
}

function graphTreeMst() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pokok dan pokok berpemberat minimum">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="72" y1="54" x2="152" y2="54" stroke="#059669" stroke-width="3.2"/>
    <line x1="152" y1="54" x2="152" y2="128" stroke="#059669" stroke-width="3.2"/>
    <line x1="72" y1="128" x2="152" y2="128" stroke="#059669" stroke-width="3.2"/>
    <line x1="72" y1="54" x2="72" y2="128" stroke="#cbd5e1" stroke-dasharray="5 4" stroke-width="2"/>
    <circle cx="72" cy="54" r="10" fill="#1e3a8a"/><circle cx="152" cy="54" r="10" fill="#1e3a8a"/>
    <circle cx="72" cy="128" r="10" fill="#1e3a8a"/><circle cx="152" cy="128" r="10" fill="#1e3a8a"/>
    <text x="112" y="45" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">4</text>
    <text x="166" y="95" font-size="10" font-weight="800" fill="#059669">5</text>
    <text x="112" y="145" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">6</text>
    <text x="55" y="95" font-size="10" font-weight="700" fill="#94a3b8">10</text>
    <text x="330" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Ciri Wajib Sebuah Pokok</text>
    <text x="330" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Bilangan tepi E = V - 1</text>
    <text x="330" y="102" text-anchor="middle" font-size="10.5" fill="#334155">Semua bucu berkait tanpa sebarang kitaran</text>
    <text x="330" y="126" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">MST = buang tepi terbesar agar kos minimum</text>
  </svg>`;
}

function graphNetworkApp() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aplikasi rangkaian dan laluan terpendek">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="56" y1="88" x2="146" y2="46" stroke="#2563eb" stroke-width="3"/><line x1="146" y1="46" x2="236" y2="88" stroke="#2563eb" stroke-width="3"/>
    <line x1="56" y1="88" x2="146" y2="132" stroke="#cbd5e1" stroke-width="2"/><line x1="146" y1="132" x2="236" y2="88" stroke="#cbd5e1" stroke-width="2"/>
    <circle cx="56" cy="88" r="12" fill="#059669"/><circle cx="146" cy="46" r="12" fill="#2563eb"/><circle cx="146" cy="132" r="12" fill="#64748b"/><circle cx="236" cy="88" r="12" fill="#e11d48"/>
    <text x="95" y="56" font-size="10" font-weight="800" fill="#2563eb">7</text><text x="195" y="56" font-size="10" font-weight="800" fill="#2563eb">8</text>
    <text x="95" y="128" font-size="10" fill="#64748b">12</text><text x="195" y="128" font-size="10" fill="#64748b">11</text>
    <text x="358" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Banding Laluan Alternatif</text>
    <text x="358" y="92" text-anchor="middle" font-size="10.5" fill="#2563eb">Laluan Atas: 7 + 8 = 15 (Terpendek)</text>
    <text x="358" y="116" text-anchor="middle" font-size="10.5" fill="#64748b">Laluan Bawah: 12 + 11 = 23</text>
  </svg>`;
}

function ineqModeling() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pemodelan ketaksamaan linear daripada frasa">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="20" y="24" width="208" height="58" rx="10" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="124" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Sekurang-kurangnya / Minimum</text>
    <text x="124" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Simbol &gt;= (Garis Padu)</text>
    <rect x="242" y="24" width="208" height="58" rx="10" fill="#ecfdf5" stroke="#059669"/>
    <text x="346" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Tidak melebihi / Maksimum</text>
    <text x="346" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Simbol &lt;= (Garis Padu)</text>
    <rect x="20" y="96" width="208" height="58" rx="10" fill="#fffbeb" stroke="#d97706"/>
    <text x="124" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Lebih daripada</text>
    <text x="124" y="138" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Simbol &gt; (Garis Sempang)</text>
    <rect x="242" y="96" width="208" height="58" rx="10" fill="#fdf2f8" stroke="#e11d48"/>
    <text x="346" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="#9d174d">Kurang daripada</text>
    <text x="346" y="138" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Simbol &lt; (Garis Sempang)</text>
  </svg>`;
}

function ineqSolidDashed() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Garis padu vs sempang dan lorekan rantau">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/><rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">y &gt;= mx + c (Atas Garis Padu)</text>
    <polygon points="36,144 36,36 186,36" fill="#dbeafe" fill-opacity="0.65"/>
    <line x1="36" y1="144" x2="186" y2="36" stroke="#2563eb" stroke-width="3"/>
    <text x="90" y="72" font-size="11" font-weight="800" fill="#1e3a8a">Rantau y &gt;=</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">y &lt; mx + c (Bawah Garis Sempang)</text>
    <polygon points="274,144 424,36 424,144" fill="#ffe4e6" fill-opacity="0.7"/>
    <line x1="274" y1="144" x2="424" y2="36" stroke="#e11d48" stroke-dasharray="7 5" stroke-width="3"/>
    <text x="360" y="122" font-size="11" font-weight="800" fill="#9f1239">Rantau y &lt;</text>
  </svg>`;
}

function ineqSystemRegion() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rantau sepunya sistem ketaksamaan linear">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="56" y1="145" x2="256" y2="145" stroke="#475569" stroke-width="1.5"/><line x1="56" y1="24" x2="56" y2="150" stroke="#475569" stroke-width="1.5"/>
    <polygon points="56,145 56,52 132,52 192,145" fill="#10b981" fill-opacity="0.32" stroke="#059669" stroke-width="2"/>
    <line x1="36" y1="52" x2="236" y2="52" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="92" y1="24" x2="205" y2="160" stroke="#d97706" stroke-dasharray="6 4" stroke-width="2.2"/>
    <text x="110" y="108" font-size="16" font-weight="800" fill="#065f46">R</text>
    <text x="358" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Langkah Cari Rantau Sepunya R</text>
    <text x="358" y="80" text-anchor="middle" font-size="10.5" fill="#2563eb">1. Lukis setiap garis sempadan (padu/sempang)</text>
    <text x="358" y="102" text-anchor="middle" font-size="10.5" fill="#d97706">2. Tandakan anak panah atas/bawah setiap garis</text>
    <text x="358" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">3. Lorek kawasan bertindih semua syarat</text>
  </svg>`;
}

function ineqOptimization() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Menentukan nilai maksimum dan minimum dalam rantau">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <polygon points="62,142 62,48 164,48 206,142" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
    <circle cx="62" cy="48" r="5" fill="#dc2626"/><circle cx="164" cy="48" r="5" fill="#059669"/><circle cx="206" cy="142" r="5" fill="#d97706"/>
    <text x="168" y="38" font-size="10.5" font-weight="800" fill="#059669">(6, 8) Maks</text>
    <text x="348" y="56" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Uji Bucu Rantau Berlorek</text>
    <text x="348" y="84" text-anchor="middle" font-size="10.5" fill="#334155">Jika y ditetapkan (cth. y = 4), baca</text>
    <text x="348" y="104" text-anchor="middle" font-size="10.5" fill="#334155">julat x yang berada dalam rantau R.</text>
    <text x="348" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">Ambil nilai integer terbesar untuk maksimum.</text>
  </svg>`;
}

export const DIAGRAMS_B4_B6 = {
  "venn-intersect": vennIntersect,
  "venn-union": vennUnion,
  "venn-combined": vennCombined,
  "venn-problem": vennProblem,
  "graph-basic": graphBasic,
  "graph-directed-weighted": graphDirectedWeighted,
  "graph-tree-mst": graphTreeMst,
  "graph-network-app": graphNetworkApp,
  "ineq-modeling": ineqModeling,
  "ineq-solid-dashed": ineqSolidDashed,
  "ineq-system-region": ineqSystemRegion,
  "ineq-optimization": ineqOptimization
};
