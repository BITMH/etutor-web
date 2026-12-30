function f5B07JasadHitam() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf keamatan sinaran jasad hitam melawan panjang gelombang menunjukkan ramalan klasik bencana ultraungu dan lengkung eksperimen Planck">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">7.1 Sinaran Jasad Hitam: Ramalan Klasik vs Kuantum Planck</text>
    <line x1="52" y1="142" x2="256" y2="142" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="52" y1="142" x2="52" y2="36" stroke="#0f172a" stroke-width="1.8"/>
    <path d="M 96 36 Q 112 110 246 136" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3"/>
    <text x="128" y="48" font-size="7.8" font-weight="800" fill="#dc2626">Teori Klasik</text>
    <text x="128" y="59" font-size="7.3" fill="#991b1b">(Bencana Ultraungu)</text>
    <path d="M 62 141 Q 92 48 122 86 Q 160 130 246 139" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <text x="165" y="88" font-size="8" font-weight="800" fill="#1d4ed8">Suhu tinggi (cth. 9000 K)</text>
    <path d="M 74 141 Q 116 92 146 112 Q 186 135 246 140" fill="none" stroke="#16a34a" stroke-width="2.2"/>
    <text x="175" y="116" font-size="7.6" font-weight="700" fill="#166534">Suhu rendah (4500 K)</text>
    <text x="154" y="156" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0f172a">Panjang Gelombang (lambda)</text>
    <text x="32" y="92" text-anchor="middle" font-size="8" font-weight="700" fill="#0f172a" transform="rotate(-90 32 92)">Keamatan</text>
    <rect x="268" y="36" width="186" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="361" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Idea Kuanta Max Planck (1900)</text>
    <text x="278" y="73" font-size="8" fill="#0f172a">Tenaga dipancar dalam paket</text>
    <text x="278" y="87" font-size="8" font-weight="800" fill="#1d4ed8">DISKRIT (kuantum): E = hf</text>
    <text x="278" y="106" font-size="7.8" fill="#334155">Suhu naik -&gt; puncak bergeser ke</text>
    <text x="278" y="119" font-size="7.8" fill="#334155">panjang gelombang lebih PENDEK</text>
    <text x="278" y="138" font-size="7.8" font-weight="700" fill="#92400e">(kuning jingga -&gt; putih-biru)</text>
  </svg>`;
}

function f5B07TokohSpektrum() {
  const col1 = [
    ["Newton (1704)", "Cahaya ialah zarah", 56],
    ["Young (1801)", "Gelombang dwicelah", 82],
    ["Dalton", "Atom asas pepejal", 108],
    ["Thomson (1897)", "Temui elektron", 134]
  ].map(([n, d, y]) =>
    `<rect x="20" y="${y}" width="136" height="20" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
     <text x="26" y="${y + 13}" font-size="7.7" font-weight="800" fill="#991b1b">${n}:</text>
     <text x="150" y="${y + 13}" text-anchor="end" font-size="7.4" fill="#334155">${d}</text>`
  ).join("");
  const col2 = [
    ["Planck (1900)", "Kuanta jasad hitam", 56],
    ["Einstein (1905)", "Foton &amp; fotoelektrik", 82],
    ["Niels Bohr", "Spektrum garis H", 108],
    ["de Broglie (1924)", "Kedualan zarah", 134]
  ].map(([n, d, y]) =>
    `<rect x="168" y="${y}" width="144" height="20" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
     <text x="174" y="${y + 13}" font-size="7.7" font-weight="800" fill="#1e3a8a">${n}:</text>
     <text x="306" y="${y + 13}" text-anchor="end" font-size="7.4" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat tokoh fizik klasik berbanding empat pelopor teori kuantum serta spektrum selanjar dan spektrum garis">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Klasik vs Kuantum &amp; Spektrum Tenaga Foton (E = hc / lambda)</text>
    <text x="88" y="45" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">4 Tokoh Klasik</text>
    <text x="240" y="45" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e3a8a">4 Pelopor Kuantum</text>
    ${col1}${col2}
    <rect x="322" y="38" width="132" height="120" rx="8" fill="#f0fdf4" stroke="#22c55e"/>
    <text x="388" y="54" text-anchor="middle" font-size="8.6" font-weight="800" fill="#166534">Spektrum &amp; Foton</text>
    <text x="330" y="72" font-size="7.6" font-weight="700" fill="#0f172a">Selanjar: Cahaya putih</text>
    <text x="330" y="84" font-size="7.4" fill="#334155">(400 nm - 750 nm)</text>
    <text x="330" y="102" font-size="7.6" font-weight="700" fill="#0f172a">Garis: Gas teruja diskrit</text>
    <text x="330" y="114" font-size="7.4" fill="#334155">(unik kenal pasti unsur)</text>
    <text x="330" y="133" font-size="8" font-weight="800" fill="#1d4ed8">E = hf = hc / lambda</text>
    <text x="330" y="148" font-size="7.3" fill="#dc2626">h = 6.63 x 10^-34 J s</text>
  </svg>`;
}

function f5B07DeBroglie() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hipotesis de Broglie panjang gelombang zarah, mikroskop elektron dan kuasa foton">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Kedualan Gelombang-Zarah (de Broglie) &amp; Kuasa Foton</text>
    <rect x="16" y="36" width="212" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Hipotesis de Broglie (1924)</text>
    <text x="122" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">lambda = h / p = h / (mv)</text>
    <text x="26" y="92" font-size="8" fill="#334155">Pembelauan alur elektron melalui</text>
    <text x="26" y="105" font-size="8" fill="#334155">lapisan grafit bentuk cincin seiras laser</text>
    <text x="26" y="124" font-size="8" font-weight="800" fill="#1d4ed8">Mikroskop Elektron: lambda 1000-10000x</text>
    <text x="26" y="138" font-size="7.8" fill="#334155">lebih pendek drpd cahaya -&gt; resolusi tinggi</text>
    <text x="26" y="151" font-size="7.5" fill="#dc2626">Objek besar (pasir): lambda terlalu kecil!</text>
    <rect x="242" y="36" width="212" height="122" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="348" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Kuasa Foton &amp; Momentum</text>
    <text x="348" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">P = n h f = n h c / lambda</text>
    <text x="252" y="92" font-size="8" fill="#334155">n = bilangan foton terpancar PER SAAT</text>
    <text x="252" y="106" font-size="8" fill="#334155">n = (P x lambda) / (h x c)</text>
    <text x="252" y="124" font-size="8" font-weight="800" fill="#b45309">Momentum foton: p = h / lambda</text>
    <text x="252" y="140" font-size="7.8" fill="#334155">Jika kecekapan mentol 10% drpd 100 W:</text>
    <text x="252" y="152" font-size="7.8" font-weight="700" fill="#dc2626">Guna P_output = 10 W sahaja!</text>
  </svg>`;
}

function f5B07SelFoto() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Susunan radas sel foto vakum dengan katod peka cahaya, anod rod dan miliammeter">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">7.2 Litar Sel Foto Vakum &amp; Pemancaran Fotoelektron</text>
    <rect x="22" y="38" width="224" height="118" rx="18" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
    <text x="134" y="54" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">Tiub Kaca Vakum</text>
    <path d="M 86 64 A 34 34 0 0 0 86 130" fill="none" stroke="#1e3a8a" stroke-width="6"/>
    <text x="58" y="144" text-anchor="middle" font-size="8" font-weight="800" fill="#1e3a8a">Katod Peka (-)</text>
    <rect x="148" y="88" width="12" height="18" rx="2" fill="#dc2626"/>
    <text x="154" y="122" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">Anod (+)</text>
    <line x1="184" y1="68" x2="100" y2="94" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="4 2"/>
    <polygon points="98,95 108,96 105,88" fill="#f59e0b"/>
    <text x="156" y="70" font-size="8" font-weight="800" fill="#b45309">Foton (f &gt;= f0)</text>
    <line x1="94" y1="97" x2="144" y2="97" stroke="#16a34a" stroke-width="2.5"/>
    <polygon points="146,97 137,93 137,101" fill="#16a34a"/>
    <text x="120" y="110" text-anchor="middle" font-size="7.5" font-weight="700" fill="#166534">Fotoelektron</text>
    <rect x="260" y="38" width="194" height="118" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="357" y="56" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">Prinsip Operasi Sel Foto</text>
    <text x="270" y="76" font-size="8" fill="#0f172a">1. Cahaya berfrekuensi f &gt;= f0</text>
    <text x="270" y="90" font-size="8" fill="#0f172a">memancarkan fotoelektron serta-merta</text>
    <text x="270" y="108" font-size="8" fill="#0f172a">2. Anod (+) tarik elektron -&gt; arus</text>
    <text x="270" y="122" font-size="8" fill="#0f172a">fotoelektrik dicatat miliammeter</text>
    <text x="270" y="142" font-size="8" font-weight="800" fill="#1d4ed8">Keamatan naik -&gt; Arus naik</text>
  </svg>`;
}

function f5B07EmpatCiriFotoelektrik() {
  const ciri = [
    ["1. Frekuensi f", "f tinggi -&gt; K_maks fotoelektron tinggi", "#eff6ff", "#1e3a8a", 38],
    ["2. Ambang f0", "Wujud frekuensi minimum f0 bagi setiap logam", "#fef2f2", "#991b1b", 70],
    ["3. Keamatan Cahaya", "K_maks TIDAK bergantung keamatan (hanya arus naik)", "#fffbeb", "#92400e", 102],
    ["4. Serta-Merta", "Terpancar tanpa masa lengah (vs termion lambat)", "#f0fdf4", "#166534", 134]
  ].map(([t, d, bg, fg, y]) =>
    `<rect x="16" y="${y}" width="438" height="26" rx="6" fill="${bg}" stroke="#cbd5e1"/>
     <text x="26" y="${y + 17}" font-size="8.8" font-weight="800" fill="${fg}">${t}</text>
     <text x="444" y="${y + 17}" text-anchor="end" font-size="8.2" font-weight="700" fill="#0f172a">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat ciri eksperimen kesan fotoelektrik yang gagal dijelaskan oleh teori gelombang klasik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">4 Ciri Kesan Fotoelektrik (Gagal Dijelaskan Teori Klasik)</text>
    ${ciri}
  </svg>`;
}

function f5B07KitLedPlanck() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aktiviti 7.5 menentukan pemalar Planck menggunakan kit LED dan graf voltan pengaktifan Va melawan salingan panjang gelombang">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Aktiviti 7.5: Menentukan Pemalar Planck (h) Guna Kit LED</text>
    <line x1="56" y1="140" x2="226" y2="140" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="56" y1="140" x2="56" y2="38" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="70" y1="126" x2="210" y2="52" stroke="#2563eb" stroke-width="2.5"/>
    <circle cx="88" cy="116" r="3.5" fill="#dc2626"/>
    <circle cx="114" cy="102" r="3.5" fill="#f97316"/>
    <circle cx="140" cy="89" r="3.5" fill="#16a34a"/>
    <circle cx="192" cy="61" r="3.5" fill="#2563eb"/>
    <text x="142" y="155" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0f172a">1 / lambda (m^-1)</text>
    <text x="36" y="90" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0f172a" transform="rotate(-90 36 90)">Voltan Aktif, Va (V)</text>
    <rect x="242" y="36" width="212" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="348" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Analisis Graf Linear</text>
    <text x="252" y="72" font-size="8" fill="#0f172a">LED: Merah 623, Oren 586, Hijau 567, Biru 467 nm</text>
    <text x="252" y="90" font-size="8.5" font-weight="800" fill="#1d4ed8">e Va = h c / lambda</text>
    <text x="252" y="107" font-size="8.5" font-weight="800" fill="#0f172a">Kecerunan m = (h c) / e</text>
    <rect x="252" y="116" width="192" height="22" rx="4" fill="#dcfce7" stroke="#16a34a"/>
    <text x="348" y="131" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">h = (m x e) / c</text>
    <text x="252" y="151" font-size="7.6" font-weight="700" fill="#dc2626">Tukar nm -&gt; m (x 10^-9) sebelum kira 1/lambda!</text>
  </svg>`;
}

function f5B07PersamaanEinstein() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Persamaan fotoelektrik Einstein hf bersamaan fungsi kerja W tambah tenaga kinetik maksimum">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">7.3 Persamaan Fotoelektrik Einstein (Keabadian Tenaga)</text>
    <rect x="18" y="38" width="124" height="52" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="80" y="56" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">Tenaga 1 Foton</text>
    <text x="80" y="75" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">E = h f</text>
    <text x="157" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">=</text>
    <rect x="172" y="38" width="130" height="52" rx="8" fill="#fee2e2" stroke="#dc2626"/>
    <text x="237" y="56" text-anchor="middle" font-size="8.8" font-weight="800" fill="#991b1b">Fungsi Kerja Logam</text>
    <text x="237" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">W = h f0 = hc/l0</text>
    <text x="316" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">+</text>
    <rect x="330" y="38" width="124" height="52" rx="8" fill="#dcfce7" stroke="#16a34a"/>
    <text x="392" y="56" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">K_maks Elektron</text>
    <text x="392" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">1/2 m v_maks^2</text>
    <rect x="18" y="102" width="436" height="56" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="236" y="119" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">Syarat Mutlak Berlaku: E &gt;= W (iaitu f &gt;= f0 atau lambda &lt;= lambda_0)</text>
    <text x="236" y="135" text-anchor="middle" font-size="8" fill="#334155">1 eV = 1.60 x 10^-19 J | Cesium (W = 2.14 eV, l0 = 579 nm) vs Litium (W = 2.50 eV, l0 = 496 nm)</text>
    <text x="236" y="149" text-anchor="middle" font-size="7.8" font-weight="700" fill="#b91c1c">Lebih tinggi fungsi kerja W logam -&gt; lebih pendek panjang gelombang ambang l0!</text>
  </svg>`;
}

function f5B07GrafKmaksF() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf tenaga kinetik maksimum melawan frekuensi bagi dua logam dengan kecerunan pemalar Planck h dan pintasan negatif fungsi kerja">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Graf K_maks Melawan Frekuensi f (Garis Selari Kecerunan h)</text>
    <line x1="56" y1="98" x2="236" y2="98" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="56" y1="158" x2="56" y2="34" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="56" y1="126" x2="104" y2="98" stroke="#2563eb" stroke-width="2" stroke-dasharray="3 2"/>
    <line x1="104" y1="98" x2="196" y2="44" stroke="#2563eb" stroke-width="2.6"/>
    <line x1="56" y1="146" x2="138" y2="98" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
    <line x1="138" y1="98" x2="226" y2="46" stroke="#dc2626" stroke-width="2.6"/>
    <text x="104" y="110" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1d4ed8">f0(Cs)</text>
    <text x="142" y="110" text-anchor="middle" font-size="7.5" font-weight="800" fill="#dc2626">f0(Li)</text>
    <text x="34" y="128" font-size="7.5" font-weight="800" fill="#1d4ed8">-W1</text>
    <text x="34" y="148" font-size="7.5" font-weight="800" fill="#dc2626">-W2</text>
    <text x="220" y="92" font-size="8" font-weight="700" fill="#0f172a">f (Hz)</text>
    <text x="42" y="54" font-size="8" font-weight="700" fill="#0f172a">K_maks</text>
    <rect x="248" y="36" width="206" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="351" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">3 Ciri Utama Graf K_maks vs f</text>
    <text x="258" y="73" font-size="8" fill="#0f172a">1. Kecerunan m = h = 6.63 x 10^-34 J s</text>
    <text x="258" y="88" font-size="8" fill="#334155">(Garis selari bagi semua logam)</text>
    <text x="258" y="106" font-size="8" fill="#0f172a">2. Pintasan paksi-x (K=0): nilai f0</text>
    <text x="258" y="124" font-size="8" fill="#0f172a">3. Ekstrapolasi paksi-y: nilai -W</text>
    <text x="258" y="144" font-size="7.6" font-weight="700" fill="#dc2626">Jika K_maks dlm eV: darab 1.60e-19 dahulu!</text>
  </svg>`;
}

function f5B07AplikasiFotoelektrik() {
  const apps = [
    ["Sel Suria &amp; ISS", "Lampu jalan LED, Noor 580 MW, panel ISS (84-120 kW)", "#fef3c7", "#92400e", 38],
    ["Pintu Automatik", "Alur inframerah terhalang -&gt; arus putus -&gt; pintu terbuka", "#eff6ff", "#1e3a8a", 70],
    ["Pengesan Imej", "Kamera resolusi tinggi tukar cahaya kpd isyarat digital", "#f0fdf4", "#166534", 102],
    ["Penglihatan Malam", "Logam fungsi kerja rendah peka kpd cahaya amat lemah", "#f5f3ff", "#5b21b6", 134]
  ].map(([t, d, bg, fg, y]) =>
    `<rect x="16" y="${y}" width="438" height="26" rx="6" fill="${bg}" stroke="#cbd5e1"/>
     <text x="26" y="${y + 17}" font-size="8.8" font-weight="800" fill="${fg}">${t}</text>
     <text x="444" y="${y + 17}" text-anchor="end" font-size="8" font-weight="700" fill="#0f172a">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat aplikasi utama kesan fotoelektrik iaitu sel suria, pintu automatik inframerah, pengesan imej kamera dan penglihatan malam">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Aplikasi Kesan Fotoelektrik Dalam Kehidupan &amp; Angkasa</text>
    ${apps}
  </svg>`;
}

export const DIAGRAMS_F5_B07 = {
  "f5-b07-jasad-hitam": f5B07JasadHitam,
  "f5-b07-tokoh-spektrum": f5B07TokohSpektrum,
  "f5-b07-de-broglie": f5B07DeBroglie,
  "f5-b07-sel-foto": f5B07SelFoto,
  "f5-b07-empat-ciri-fotoelektrik": f5B07EmpatCiriFotoelektrik,
  "f5-b07-kit-led-planck": f5B07KitLedPlanck,
  "f5-b07-persamaan-einstein": f5B07PersamaanEinstein,
  "f5-b07-graf-kmaks-f": f5B07GrafKmaksF,
  "f5-b07-aplikasi-fotoelektrik": f5B07AplikasiFotoelektrik
};
