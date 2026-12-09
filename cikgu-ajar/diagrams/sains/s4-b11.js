function s4B11JarakSesaranPita() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan jarak dengan sesaran serta pengiraan pita detik berfrekuensi 50 Hz">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">Jarak vs Sesaran &amp; Jangka Masa Detik 50 Hz</text>
    <rect x="16" y="34" width="214" height="124" rx="9" fill="#f0f9ff" stroke="#7dd3fc"/>
    <text x="123" y="51" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0c4a6e">Jarak (Skalar) vs Sesaran (Vektor)</text>
    <polyline points="36,118 36,68 128,68 128,118" fill="none" stroke="#f59e0b" stroke-width="2.6"/>
    <line x1="36" y1="118" x2="128" y2="118" stroke="#0284c7" stroke-width="2.6" stroke-dasharray="5 3"/>
    <polygon points="124,114 132,118 124,122" fill="#0284c7"/>
    <text x="28" y="95" font-size="7.5" fill="#92400e">100m</text>
    <text x="82" y="63" text-anchor="middle" font-size="7.5" fill="#92400e">150m</text>
    <text x="142" y="95" font-size="7.5" fill="#92400e">100m</text>
    <text x="82" y="132" text-anchor="middle" font-size="8" font-weight="800" fill="#0369a1">Sesaran = 150m Timur</text>
    <text x="123" y="148" text-anchor="middle" font-size="7.8" fill="#334155">Jarak = 350m (jumlah laluan)</text>
    <rect x="240" y="34" width="214" height="124" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="347" y="51" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">Pita Detik 50 Hz (1 detik = 0.02 s)</text>
    <rect x="254" y="64" width="186" height="22" rx="4" fill="#fef3c7" stroke="#d97706"/>
    <circle cx="268" cy="75" r="2.5" fill="#0f172a"/><circle cx="282" cy="75" r="2.5" fill="#0f172a"/>
    <circle cx="302" cy="75" r="2.5" fill="#0f172a"/><circle cx="328" cy="75" r="2.5" fill="#0f172a"/>
    <circle cx="362" cy="75" r="2.5" fill="#0f172a"/><circle cx="404" cy="75" r="2.5" fill="#0f172a"/>
    <text x="347" y="102" text-anchor="middle" font-size="8" fill="#334155">Titik makin jauh -&gt; Pecutan seragam</text>
    <text x="347" y="118" text-anchor="middle" font-size="8" font-weight="700" fill="#0369a1">1 jalur (10 detik) = 10 x 0.02 = 0.2 s</text>
    <text x="347" y="133" text-anchor="middle" font-size="7.8" fill="#b91c1c">Selang 5 jalur: t = (5 - 1) x 0.2 = 0.8 s</text>
    <text x="347" y="149" text-anchor="middle" font-size="7.8" fill="#334155">Pecutan, a = (v - u) / t (m s^-2)</text>
  </svg>`;
}

function s4B11GrafStVt() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan graf sesaran melawan masa dengan graf halaju melawan masa bagi gerakan linear">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Graf Gerakan Linear: s-t vs v-t (Subtopik 11.2)</text>
    <rect x="16" y="34" width="214" height="124" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="123" y="51" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e40af">Graf Sesaran-Masa (s-t)</text>
    <line x1="42" y1="122" x2="206" y2="122" stroke="#334155" stroke-width="1.6"/>
    <line x1="42" y1="60" x2="42" y2="122" stroke="#334155" stroke-width="1.6"/>
    <polyline points="42,122 92,76 146,76 196,122" fill="none" stroke="#2563eb" stroke-width="2.4"/>
    <text x="34" y="68" font-size="7.8" font-weight="700" fill="#1e40af">s</text>
    <text x="206" y="132" font-size="7.8" font-weight="700" fill="#1e40af">t</text>
    <text x="119" y="71" text-anchor="middle" font-size="7.5" fill="#0f172a">Pegun (v=0)</text>
    <text x="123" y="138" text-anchor="middle" font-size="7.9" font-weight="700" fill="#1e3a8a">Kecerunan graf s-t = Halaju</text>
    <text x="123" y="150" text-anchor="middle" font-size="7.6" fill="#334155">Garis menurun = objek berpatah balik</text>
    <rect x="240" y="34" width="214" height="124" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="347" y="51" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">Graf Halaju-Masa (v-t)</text>
    <line x1="266" y1="122" x2="430" y2="122" stroke="#334155" stroke-width="1.6"/>
    <line x1="266" y1="60" x2="266" y2="122" stroke="#334155" stroke-width="1.6"/>
    <polygon points="266,122 316,74 374,74 420,122" fill="#10b981" fill-opacity="0.2" stroke="#059669" stroke-width="2.4"/>
    <text x="258" y="68" font-size="7.8" font-weight="700" fill="#065f46">v</text>
    <text x="430" y="132" font-size="7.8" font-weight="700" fill="#065f46">t</text>
    <text x="345" y="102" text-anchor="middle" font-size="7.8" font-weight="800" fill="#064e3b">Luas = Sesaran</text>
    <text x="347" y="138" text-anchor="middle" font-size="7.9" font-weight="700" fill="#065f46">Kecerunan graf v-t = Pecutan</text>
    <text x="347" y="150" text-anchor="middle" font-size="7.6" fill="#334155">Garis mendatar = halaju malar (a=0)</text>
  </svg>`;
}

function s4B11JatuhBebas() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan eksperimen tiub berudara dengan tiub vakum untuk membuktikan jatuh bebas">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">Pecutan Graviti (g = 10 m s^-2) &amp; Jatuh Bebas</text>
    <rect x="20" y="36" width="128" height="122" rx="9" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="84" y="53" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">Tiub R (Ada Udara)</text>
    <rect x="46" y="60" width="76" height="66" rx="10" fill="#fff" stroke="#94a3b8"/>
    <circle cx="68" cy="112" r="7" fill="#475569"/>
    <path d="M92,76 Q104,70 110,82 Q98,86 92,76" fill="#f59e0b" stroke="#b45309"/>
    <text x="84" y="140" text-anchor="middle" font-size="7.8" fill="#334155">Bola keluli mendarat dulu</text>
    <text x="84" y="152" text-anchor="middle" font-size="7.5" fill="#991b1b">Rintangan udara perlahan bulu</text>
    <rect x="164" y="36" width="128" height="122" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="228" y="53" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Tiub S (Vakum)</text>
    <rect x="190" y="60" width="76" height="66" rx="10" fill="#f8fafc" stroke="#059669"/>
    <circle cx="212" cy="112" r="7" fill="#475569"/>
    <path d="M234,108 Q246,102 252,114 Q240,118 234,108" fill="#f59e0b" stroke="#b45309"/>
    <text x="228" y="140" text-anchor="middle" font-size="7.8" font-weight="700" fill="#065f46">Mendarat SERENTAK!</text>
    <text x="228" y="152" text-anchor="middle" font-size="7.5" fill="#334155">Hanya daya graviti bertindak</text>
    <rect x="308" y="36" width="144" height="122" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="380" y="53" text-anchor="middle" font-size="9" font-weight="800" fill="#1e40af">Ciri Jatuh Bebas</text>
    <text x="318" y="74" font-size="8" fill="#334155">- Berlaku dalam vakum</text>
    <text x="318" y="90" font-size="8" fill="#334155">- Pecutan g sama tanpa</text>
    <text x="326" y="102" font-size="8" fill="#334155">mengira jisim objek</text>
    <text x="318" y="120" font-size="8" fill="#334155">- Lontar atas: v = 0 pada</text>
    <text x="326" y="132" font-size="8" fill="#334155">ketinggian maksimum</text>
    <text x="318" y="149" font-size="7.8" font-weight="700" fill="#1d4ed8">Eksp. 11.1: g kurang sikit drp 10</text>
  </svg>`;
}

function s4B11NeracaInersia() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Susunan eksperimen neraca inersia bilah gergaji serta hubungan antara jisim dengan inersia">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">Jisim, Inersia &amp; Neraca Inersia (Eksperimen 11.3)</text>
    <rect x="18" y="36" width="216" height="122" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="32" y="76" width="44" height="52" rx="4" fill="#cbd5e1" stroke="#64748b"/>
    <rect x="42" y="64" width="28" height="14" rx="2" fill="#334155"/>
    <line x1="70" y1="71" x2="188" y2="71" stroke="#0f172a" stroke-width="4"/>
    <path d="M70,71 Q130,52 188,58 M70,71 Q130,90 188,84" fill="none" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3"/>
    <circle cx="192" cy="71" r="11" fill="#f59e0b" stroke="#b45309" stroke-width="1.8"/>
    <text x="192" y="74" text-anchor="middle" font-size="7" font-weight="800" fill="#fff">m</text>
    <text x="126" y="114" text-anchor="middle" font-size="8" font-weight="700" fill="#0f172a">Ayunan mengufuk: T = t / 10</text>
    <text x="126" y="130" text-anchor="middle" font-size="7.7" fill="#0369a1">Bebas kesan graviti (uji di NASA 0g)</text>
    <text x="126" y="145" text-anchor="middle" font-size="7.7" fill="#334155">PM: Jisim plastisin (30g - 70g)</text>
    <rect x="246" y="36" width="206" height="122" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="349" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e40af">Hukum Newton Pertama</text>
    <text x="256" y="73" font-size="8" fill="#334155">Objek kekal pegun atau bergerak</text>
    <text x="256" y="86" font-size="8" fill="#334155">laju malar dalam garis lurus jika</text>
    <text x="256" y="99" font-size="8" fill="#334155">tiada daya luar bertindak.</text>
    <line x1="256" y1="109" x2="442" y2="109" stroke="#bfdbfe"/>
    <text x="256" y="124" font-size="8.2" font-weight="800" fill="#1d4ed8">Semakin besar JISIM,</text>
    <text x="256" y="137" font-size="8.2" font-weight="800" fill="#1d4ed8">semakin besar INERSIA!</text>
    <text x="256" y="151" font-size="7.6" fill="#475569">Inersia bukan kuantiti fizik (tiada unit)</text>
  </svg>`;
}

function s4B11AplikasiInersia() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kesan positif inersia dalam kehidupan harian dan ciri keselamatan kenderaan mengatasi kesan negatif inersia">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">Aplikasi Inersia: Kesan Positif vs Keselamatan</text>
    <rect x="18" y="36" width="206" height="122" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="121" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">Kesan Positif Inersia</text>
    <text x="28" y="74" font-size="8.2" font-weight="700" fill="#047857">1. Mengetatkan Kepala Tukul:</text>
    <text x="28" y="87" font-size="7.7" fill="#334155">Pemegang terhenti; kepala terus turun</text>
    <text x="28" y="105" font-size="8.2" font-weight="700" fill="#047857">2. Mengeringkan Payung Basah:</text>
    <text x="28" y="118" font-size="7.7" fill="#334155">Titisan air terpelanting apabila diputar</text>
    <text x="28" y="136" font-size="8.2" font-weight="700" fill="#047857">3. Mengeluarkan Sos Cili:</text>
    <text x="28" y="149" font-size="7.7" fill="#334155">Botol berhenti; sos terus keluar</text>
    <rect x="246" y="36" width="206" height="122" rx="9" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="349" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="#991b1b">Atasi Kesan Negatif Inersia</text>
    <text x="256" y="74" font-size="8.2" font-weight="700" fill="#b91c1c">1. Tali Pinggang &amp; Beg Udara:</text>
    <text x="256" y="87" font-size="7.7" fill="#334155">Tahan badan &amp; serap hentaman ke depan</text>
    <text x="256" y="105" font-size="8.2" font-weight="700" fill="#b91c1c">2. Tempat Sandar Kepala:</text>
    <text x="256" y="118" font-size="7.7" fill="#334155">Cegah kepala tersentak ke belakang</text>
    <text x="256" y="136" font-size="8.2" font-weight="700" fill="#b91c1c">3. Lori Tangki Berpetak:</text>
    <text x="256" y="149" font-size="7.7" fill="#334155">Kurangkan hentaman ayunan cecair</text>
  </svg>`;
}

function s4B11PetaRumusGerakan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Peta rumus pengiraan gerakan linear SPM untuk laju, halaju, pecutan, graf dan tempoh neraca inersia">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">Peta Rumus Penting Bab 11 (Kertas 1 &amp; 2)</text>
    <rect x="16" y="36" width="138" height="58" rx="8" fill="#f0f9ff" stroke="#7dd3fc"/>
    <text x="85" y="53" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0c4a6e">Laju &amp; Halaju</text>
    <text x="85" y="69" text-anchor="middle" font-size="8" fill="#334155">Laju = Jarak / Masa</text>
    <text x="85" y="83" text-anchor="middle" font-size="8" fill="#334155">Halaju = Sesaran / Masa</text>
    <rect x="166" y="36" width="138" height="58" rx="8" fill="#fef3c7" stroke="#fcd34d"/>
    <text x="235" y="53" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">Pecutan &amp; Graviti</text>
    <text x="235" y="69" text-anchor="middle" font-size="8" fill="#334155">a = (v - u) / t (m s^-2)</text>
    <text x="235" y="83" text-anchor="middle" font-size="8" fill="#334155">g = 10 m s^-2 (vakum)</text>
    <rect x="316" y="36" width="138" height="58" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="385" y="53" text-anchor="middle" font-size="8.8" font-weight="800" fill="#065f46">Pita &amp; Inersia</text>
    <text x="385" y="69" text-anchor="middle" font-size="8" fill="#334155">10 detik = 0.2 s (50 Hz)</text>
    <text x="385" y="83" text-anchor="middle" font-size="8" fill="#334155">Tempoh T = t / 10 ayunan</text>
    <rect x="16" y="104" width="438" height="56" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="235" y="121" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Petua Semak Graf &amp; Unit Peperiksaan</text>
    <text x="235" y="137" text-anchor="middle" font-size="8.1" fill="#334155">1. Tukar masa minit kepada saat (x 60) dan semak label paksi graf s-t vs v-t.</text>
    <text x="235" y="151" text-anchor="middle" font-size="8.1" fill="#047857">2. Luas trapezium v-t = 1/2 x (a + b) x tinggi = jumlah sesaran objek.</text>
  </svg>`;
}

export const DIAGRAMS_S4_B11 = {
  "s4-b11-jarak-sesaran": s4B11JarakSesaranPita,
  "s4-b11-graf-st-vt": s4B11GrafStVt,
  "s4-b11-jatuh-bebas": s4B11JatuhBebas,
  "s4-b11-neraca-inersia": s4B11NeracaInersia,
  "s4-b11-aplikasi-inersia": s4B11AplikasiInersia,
  "s4-b11-peta-rumus-gerakan": s4B11PetaRumusGerakan,
};
