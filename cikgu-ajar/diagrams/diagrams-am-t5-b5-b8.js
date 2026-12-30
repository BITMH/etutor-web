function amRandomVar() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pemboleh ubah rawak diskret dan selanjar">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Pemboleh Ubah Rawak X (Jumlah Kebarangkalian = 1)</text>
    <rect x="24" y="44" width="202" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="125" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Diskret (Membilang)</text>
    <text x="125" y="92" text-anchor="middle" font-size="10" fill="#0f172a">Nilai integer: 0, 1, 2, 3...</text>
    <text x="125" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">Sum P(X = r) = 1</text>
    <rect x="244" y="44" width="202" height="110" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="345" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Selanjar (Mengukur)</text>
    <text x="345" y="92" text-anchor="middle" font-size="10" fill="#0f172a">Nilai julat berterusan (jisim, masa)</text>
    <text x="345" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706">P(X = k) = 0; luas lengkung = 1</text>
  </svg>`;
}

function amBinomial() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Taburan binomial min np dan varians npq">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Taburan Binomial: X ~ B(n, p) dengan q = 1 - p</text>
    <rect x="28" y="44" width="414" height="44" rx="9" fill="#f5f3ff" stroke="#c4b5fd"/>
    <text x="235" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">P(X = r) = nCr p^r q^(n - r)</text>
    <rect x="28" y="100" width="130" height="52" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="93" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Min (mu)</text>
    <text x="93" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">mu = n p</text>
    <rect x="170" y="100" width="130" height="52" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="235" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Varians</text>
    <text x="235" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">sigma^2 = n p q</text>
    <rect x="312" y="100" width="130" height="52" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="377" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Sisihan Piawai</text>
    <text x="377" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">punca(n p q)</text>
  </svg>`;
}

function amNormalDist() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Keluk loceng taburan normal piawai Z">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <path d="M36,136 C74,134 92,42 130,42 C168,42 186,134 224,136 Z" fill="#93c5fd" fill-opacity="0.35" stroke="#2563eb" stroke-width="2.5"/>
    <line x1="130" y1="38" x2="130" y2="142" stroke="#dc2626" stroke-dasharray="4 3"/><text x="130" y="155" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">Z = 0 (Simetri)</text>
    <rect x="238" y="28" width="214" height="122" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="345" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Penukaran Skor-Z</text>
    <text x="345" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Z = (X - mu) / sigma</text>
    <text x="345" y="104" text-anchor="middle" font-size="10" fill="#059669">P(Z &lt; -a) = P(Z &gt; a)</text>
    <text x="345" y="124" text-anchor="middle" font-size="10" fill="#e11d48">P(Z &lt; a) = 1 - P(Z &gt; a)</text>
  </svg>`;
}

function amTrig6Ratios() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sudut positif lawan jam, negatif ikut jam dan enam nisbah trigonometri">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Sudut Positif/Negatif &amp; Enam Nisbah Trigonometri</text>
    <rect x="24" y="44" width="200" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="124" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Arah Putaran Sudut</text>
    <text x="124" y="94" text-anchor="middle" font-size="10.5" fill="#059669">+teta: Lawan arah jam</text>
    <text x="124" y="116" text-anchor="middle" font-size="10.5" fill="#e11d48">-teta: Ikut arah jam</text>
    <text x="124" y="138" text-anchor="middle" font-size="9.5" fill="#334155">sin(-t) = -sin t | kos(-t) = kos t</text>
    <rect x="244" y="44" width="202" height="110" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="345" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Nisbah Salingan</text>
    <text x="345" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">kosek t = 1 / sin t</text>
    <text x="345" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">sek t = 1 / kos t</text>
    <text x="345" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">kot t = 1 / tan t = kos t / sin t</text>
  </svg>`;
}

function amTrigModulus() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf fungsi modulus trigonometri pantulan bahagian negatif ke atas">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="36" y1="128" x2="236" y2="128" stroke="#475569" stroke-width="1.4"/><line x1="36" y1="28" x2="36" y2="146" stroke="#475569" stroke-width="1.4"/>
    <path d="M36,128 Q86,32 136,128 Q186,32 236,128" fill="none" stroke="#e11d48" stroke-width="2.8"/>
    <text x="136" y="148" text-anchor="middle" font-size="9.5" font-weight="800" fill="#e11d48">y = |sin x| : Bahagian negatif dipantul ke atas</text>
    <rect x="252" y="28" width="200" height="122" rx="10" fill="#fff1f2" stroke="#fda4af"/>
    <text x="352" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">y = |a sin(bx)| + c</text>
    <text x="352" y="76" text-anchor="middle" font-size="10" fill="#0f172a">|a| = Ketinggian puncak</text>
    <text x="352" y="98" text-anchor="middle" font-size="10" fill="#0f172a">Tempoh baharu |sin|: 180 / b</text>
    <text x="352" y="120" text-anchor="middle" font-size="10" fill="#1e3a8a">+c anjak semua ke atas c unit</text>
  </svg>`;
}

function amTrigIdentities() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga identiti asas trigonometri Pythagoras">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Tiga Identiti Asas Trigonometri</text>
    <rect x="38" y="42" width="394" height="32" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="63" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">1. sin^2 A + kos^2 A = 1</text>
    <rect x="38" y="84" width="394" height="32" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="105" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">2. 1 + tan^2 A = sek^2 A</text>
    <rect x="38" y="126" width="394" height="32" rx="8" fill="#fffbeb" stroke="#d97706"/>
    <text x="235" y="147" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">3. 1 + kot^2 A = kosek^2 A</text>
  </svg>`;
}

function amTrigDouble() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus sudut majmuk dan sudut berganda">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Rumus Sudut Majmuk &amp; Sudut Berganda</text>
    <rect x="24" y="44" width="204" height="110" rx="10" fill="#f5f3ff" stroke="#c4b5fd"/>
    <text x="126" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Sudut Majmuk (A +- B)</text>
    <text x="126" y="90" text-anchor="middle" font-size="10" fill="#0f172a">sin(A+-B) = sinA kosB +- kosA sinB</text>
    <text x="126" y="114" text-anchor="middle" font-size="10" fill="#0f172a">kos(A+-B) = kosA kosB -+ sinA sinB</text>
    <rect x="244" y="44" width="202" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="345" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Sudut Berganda (2A)</text>
    <text x="345" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">sin 2A = 2 sin A kos A</text>
    <text x="345" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">kos 2A = kos^2 A - sin^2 A</text>
    <text x="345" y="132" text-anchor="middle" font-size="10" fill="#334155">= 2 kos^2 A - 1 = 1 - 2 sin^2 A</text>
  </svg>`;
}

function amLpRegion() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rantau tersaur R bagi sistem ketaksamaan pengaturcaraan linear">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="42" y1="142" x2="216" y2="142" stroke="#475569" stroke-width="1.4"/><line x1="42" y1="24" x2="42" y2="146" stroke="#475569" stroke-width="1.4"/>
    <polygon points="42,142 158,142 124,78 42,56" fill="#34d399" fill-opacity="0.35" stroke="#059669" stroke-width="2.4"/>
    <text x="96" y="108" font-size="12" font-weight="800" fill="#065f46">R</text>
    <rect x="228" y="28" width="224" height="122" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="340" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Model Pengaturcaraan Linear</text>
    <text x="340" y="76" text-anchor="middle" font-size="10" fill="#0f172a">Selebih-lebihnya -&gt; &lt;=</text>
    <text x="340" y="98" text-anchor="middle" font-size="10" fill="#0f172a">Sekurang-kurangnya -&gt; &gt;=</text>
    <text x="340" y="120" text-anchor="middle" font-size="10" fill="#e11d48">Lorek R yang puas semua syarat</text>
  </svg>`;
}

function amLpOptimize() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pengoptimuman fungsi objektif k = ax + by pada bucu rantau R">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <polygon points="48,136 164,136 126,68 48,54" fill="#bfdbfe" fill-opacity="0.35" stroke="#2563eb" stroke-width="2"/>
    <line x1="90" y1="150" x2="178" y2="34" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="5 3"/>
    <circle cx="126" cy="68" r="5" fill="#e11d48"/><text x="134" y="66" font-size="10" font-weight="800" fill="#e11d48">Bucu Optimum</text>
    <rect x="224" y="28" width="228" height="122" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="338" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Fungsi Objektif k = ax + by</text>
    <text x="338" y="76" text-anchor="middle" font-size="10" fill="#0f172a">1. Lukis garis selari ax + by = k_0</text>
    <text x="338" y="98" text-anchor="middle" font-size="10" fill="#0f172a">2. Guna pembaris selari ke bucu hujung</text>
    <text x="338" y="120" text-anchor="middle" font-size="10" fill="#e11d48">3. Bucu mestilah koordinat integer!</text>
  </svg>`;
}

function amKinSva() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Maksud sesaran, halaju dan pecutan pada garis gerakan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Kinematik Gerakan Linear (Titik Tetap O)</text>
    <line x1="42" y1="68" x2="428" y2="68" stroke="#475569" stroke-width="2"/>
    <circle cx="216" cy="68" r="5" fill="#dc2626"/><text x="216" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">O (s = 0)</text>
    <text x="336" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">Kanan: s &gt; 0, v &gt; 0</text>
    <text x="116" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#e11d48">Kiri: s &lt; 0, v &lt; 0</text>
    <rect x="24" y="92" width="134" height="60" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="91" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">v = 0</text>
    <text x="91" y="134" text-anchor="middle" font-size="9.5" fill="#0f172a">Berhenti seketika</text>
    <rect x="168" y="92" width="134" height="60" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="235" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">a = 0</text>
    <text x="235" y="134" text-anchor="middle" font-size="9.5" fill="#0f172a">Halaju maks / min</text>
    <rect x="312" y="92" width="134" height="60" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="379" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">s = 0</text>
    <text x="379" y="134" text-anchor="middle" font-size="9.5" fill="#0f172a">Melalui titik tetap O</text>
  </svg>`;
}

function amKinDiff() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pembezaan kinematik s ke v ke a">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">Pembezaan Kinematik: s  -&gt;  v  -&gt;  a</text>
    <rect x="28" y="54" width="110" height="52" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <text x="83" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Sesaran s</text>
    <rect x="180" y="54" width="110" height="52" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <text x="235" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Halaju v</text>
    <rect x="332" y="54" width="110" height="52" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
    <text x="387" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">Pecutan a</text>
    <path d="M138 80 L176 80 M290 80 L328 80" stroke="#475569" stroke-width="2.5"/>
    <text x="157" y="45" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706">ds/dt</text>
    <text x="309" y="45" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">dv/dt</text>
    <text x="235" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Halaju seketika: v = ds/dt  |  Pecutan seketika: a = dv/dt = d^2s/dt^2</text>
  </svg>`;
}

function amKinInt() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pengamiran kinematik a ke v ke s beserta pemalar c">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">Pengamiran Kinematik: a  -&gt;  v  -&gt;  s</text>
    <rect x="28" y="54" width="110" height="52" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
    <text x="83" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">Pecutan a</text>
    <rect x="180" y="54" width="110" height="52" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <text x="235" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Halaju v</text>
    <rect x="332" y="54" width="110" height="52" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <text x="387" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Sesaran s</text>
    <path d="M138 80 L176 80 M290 80 L328 80" stroke="#475569" stroke-width="2.5"/>
    <text x="157" y="45" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">int a dt</text>
    <text x="309" y="45" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">int v dt</text>
    <text x="235" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e11d48">Wajib cari pemalar c guna syarat t = 0 (cth. dari keadaan rehat v = 0)</text>
  </svg>`;
}

function amKinApps() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbezaan sesaran bersih dan jumlah jarak dilalui apabila zarah patah balik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Sesaran Bersih vs Jumlah Jarak Dilalui</text>
    <path d="M62 66 L262 66" stroke="#2563eb" stroke-width="3"/><path d="M262 84 L164 84" stroke="#e11d48" stroke-width="3"/>
    <circle cx="62" cy="66" r="4" fill="#0f172a"/><circle cx="262" cy="75" r="4" fill="#d97706"/>
    <text x="272" y="78" font-size="9.5" font-weight="800" fill="#d97706">Patah balik (v = 0)</text>
    <rect x="28" y="102" width="414" height="52" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="235" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Jika v = 0 berlaku pada masa t_1 dlm julat:</text>
    <text x="235" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Jumlah Jarak = |s(t_1) - s(0)| + |s(t_2) - s(t_1)|</text>
  </svg>`;
}

export const DIAGRAMS_AM_T5_B5_B8 = {
  "am-random-var": amRandomVar,
  "am-binomial": amBinomial,
  "am-normal-dist": amNormalDist,
  "am-trig-6ratios": amTrig6Ratios,
  "am-trig-modulus": amTrigModulus,
  "am-trig-identities": amTrigIdentities,
  "am-trig-double": amTrigDouble,
  "am-lp-region": amLpRegion,
  "am-lp-optimize": amLpOptimize,
  "am-kin-sva": amKinSva,
  "am-kin-diff": amKinDiff,
  "am-kin-int": amKinInt,
  "am-kin-apps": amKinApps
};
