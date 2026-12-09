function distTimeSlope() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kecerunan graf jarak-masa bersamaan laju">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="48" y1="142" x2="262" y2="142" stroke="#475569" stroke-width="1.5"/><line x1="48" y1="22" x2="48" y2="145" stroke="#475569" stroke-width="1.5"/>
    <polyline points="48,142 122,74 186,74 242,28" fill="none" stroke="#2563eb" stroke-width="3"/>
    <circle cx="122" cy="74" r="4" fill="#d97706"/><circle cx="186" cy="74" r="4" fill="#d97706"/>
    <text x="154" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#d97706">Pegun (Laju=0)</text>
    <text x="72" y="96" font-size="10" font-weight="800" fill="#2563eb">Laju = Kecerunan</text>
    <text x="364" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Graf Jarak-Masa</text>
    <text x="364" y="82" text-anchor="middle" font-size="10.5" fill="#0f172a">Kecerunan = (s2 - s1) / (t2 - t1)</text>
    <text x="364" y="106" text-anchor="middle" font-size="10.5" fill="#d97706">Garis mendatar = objek berhenti</text>
    <text x="364" y="128" text-anchor="middle" font-size="10.5" fill="#059669">Garis lebih curam = lebih laju</text>
  </svg>`;
}

function distTimeAvg() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf jarak-masa pergi balik dan laju purata">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="48" y1="142" x2="256" y2="142" stroke="#475569" stroke-width="1.5"/><line x1="48" y1="22" x2="48" y2="145" stroke="#475569" stroke-width="1.5"/>
    <polyline points="48,142 128,44 166,44 242,142" fill="none" stroke="#0d9488" stroke-width="3"/>
    <text x="147" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#0f766e">Rehat</text>
    <text x="218" y="88" font-size="10" font-weight="800" fill="#e11d48">Patah balik</text>
    <text x="358" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d9488">Rumus Laju Purata</text>
    <text x="358" y="84" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Laju Purata = Jumlah Jarak / Jumlah Masa</text>
    <text x="358" y="112" text-anchor="middle" font-size="10" fill="#334155">Pergi s km + balik s km = Jumlah jarak 2s</text>
    <text x="358" y="132" text-anchor="middle" font-size="10" fill="#e11d48">Semak unit: tukar minit -&gt; jam (/ 60)</text>
  </svg>`;
}

function speedTimeArea() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Luas di bawah graf laju-masa bersamaan jarak">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="48" y1="142" x2="256" y2="142" stroke="#475569" stroke-width="1.5"/><line x1="48" y1="22" x2="48" y2="145" stroke="#475569" stroke-width="1.5"/>
    <polygon points="48,142 108,52 190,52 242,142" fill="#10b981" fill-opacity="0.28" stroke="#059669" stroke-width="2.8"/>
    <text x="148" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Luas = Jarak</text>
    <text x="358" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">Graf Laju-Masa</text>
    <text x="358" y="82" text-anchor="middle" font-size="10.5" fill="#0f172a">Luas Segi Tiga = 1/2 x tapak x tinggi</text>
    <text x="358" y="104" text-anchor="middle" font-size="10.5" fill="#0f172a">Luas Trapezium = 1/2 x (a + b) x t</text>
    <text x="358" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">Garis mendatar = laju seragam (pecutan = 0)</text>
  </svg>`;
}

function speedTimeAccel() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pecutan, laju seragam dan nyahpecutan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="48" y1="142" x2="256" y2="142" stroke="#475569" stroke-width="1.5"/><line x1="48" y1="22" x2="48" y2="145" stroke="#475569" stroke-width="1.5"/>
    <line x1="48" y1="120" x2="112" y2="46" stroke="#2563eb" stroke-width="3"/>
    <line x1="112" y1="46" x2="180" y2="46" stroke="#0d9488" stroke-width="3"/>
    <line x1="180" y1="46" x2="242" y2="142" stroke="#e11d48" stroke-width="3"/>
    <text x="358" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Pecutan = Kecerunan Laju-Masa</text>
    <text x="358" y="78" text-anchor="middle" font-size="10.5" fill="#2563eb">Naik: Pecutan positif (+)</text>
    <text x="358" y="100" text-anchor="middle" font-size="10.5" fill="#0d9488">Mendatar: Pecutan sifar (laju tetap)</text>
    <text x="358" y="122" text-anchor="middle" font-size="10.5" fill="#e11d48">Turun: Nyahpecutan (ambil nilai positif kadarnya)</text>
  </svg>`;
}

function stemLeafDot() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Plot batang dan daun serta plot titik">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/><rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Plot Batang-dan-Daun</text>
    <line x1="88" y1="36" x2="88" y2="128" stroke="#2563eb" stroke-width="2"/>
    <text x="72" y="54" text-anchor="end" font-size="11" font-weight="800" fill="#0f172a">2</text><text x="100" y="54" font-size="11" fill="#334155">1  4  8</text>
    <text x="72" y="80" text-anchor="end" font-size="11" font-weight="800" fill="#0f172a">3</text><text x="100" y="80" font-size="11" fill="#334155">0  2  5  9</text>
    <text x="72" y="106" text-anchor="end" font-size="11" font-weight="800" fill="#0f172a">4</text><text x="100" y="106" font-size="11" fill="#334155">3  7</text>
    <text x="116" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">Kekunci: 2 | 1 bermakna 21</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">Plot Titik (Serakan)</text>
    <line x1="270" y1="126" x2="438" y2="126" stroke="#475569" stroke-width="1.5"/>
    <circle cx="300" cy="112" r="5" fill="#2563eb"/><circle cx="342" cy="112" r="5" fill="#2563eb"/><circle cx="342" cy="96" r="5" fill="#2563eb"/><circle cx="384" cy="112" r="5" fill="#2563eb"/><circle cx="426" cy="112" r="5" fill="#e11d48"/>
    <text x="354" y="150" text-anchor="middle" font-size="10" fill="#475569">Titik lebih rapat = serakan lebih kecil</text>
  </svg>`;
}

function quartilesIqr() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Julat, kuartil dan julat antara kuartil">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Susun Data Mengikut Tertib Menaik Terlebih Dahulu</text>
    <line x1="40" y1="84" x2="430" y2="84" stroke="#94a3b8" stroke-width="3"/>
    <circle cx="52" cy="84" r="7" fill="#64748b"/><circle cx="144" cy="84" r="8" fill="#2563eb"/><circle cx="235" cy="84" r="8" fill="#059669"/><circle cx="326" cy="84" r="8" fill="#d97706"/><circle cx="418" cy="84" r="7" fill="#64748b"/>
    <text x="52" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Min</text><text x="144" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">Q1</text>
    <text x="235" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Median (Q2)</text><text x="326" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">Q3</text><text x="418" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Maks</text>
    <text x="235" y="120" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Julat = Maksimum - Minimum   |   Julat Antara Kuartil = Q3 - Q1</text>
    <text x="235" y="144" text-anchor="middle" font-size="10" fill="#475569">Jika bilangan data genap/ganjil, cari Q2 dahulu kemudian median separuh bawah (Q1) dan atas (Q3)</text>
  </svg>`;
}

function varianceSd() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Varians, sisihan piawai dan perbandingan serakan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="22" y="24" width="212" height="126" rx="10" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="128" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Rumus Sisihan Piawai</text>
    <text x="128" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">var = (sum x^2 / N) - min^2</text>
    <text x="128" y="102" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">sigma = punca(var)</text>
    <text x="128" y="128" text-anchor="middle" font-size="9.5" fill="#475569">Atau guna Mod STAT kalkulator</text>
    <text x="350" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Memilih Sukatan Terbaik</text>
    <text x="350" y="82" text-anchor="middle" font-size="10.5" fill="#0f172a">Ada pencilan ekstrem -&gt; Guna Julat Antara Kuartil</text>
    <text x="350" y="104" text-anchor="middle" font-size="10.5" fill="#0f172a">Tiada pencilan / simetri -&gt; Guna Sisihan Piawai</text>
    <text x="350" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">Sisihan piawai lebih kecil = lebih KONSISTEN</text>
  </svg>`;
}

function boxPlot() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Plot kotak dan perubahan seragam data">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Anatomi Plot Kotak (5 Nombor Ringkasan)</text>
    <line x1="60" y1="78" x2="140" y2="78" stroke="#0f172a" stroke-width="2.4"/><line x1="60" y1="64" x2="60" y2="92" stroke="#0f172a" stroke-width="2.4"/>
    <rect x="140" y="54" width="180" height="48" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>
    <line x1="215" y1="54" x2="215" y2="102" stroke="#e11d48" stroke-width="3"/>
    <line x1="320" y1="78" x2="400" y2="78" stroke="#0f172a" stroke-width="2.4"/><line x1="400" y1="64" x2="400" y2="92" stroke="#0f172a" stroke-width="2.4"/>
    <text x="60" y="114" text-anchor="middle" font-size="9.5" font-weight="700">Min</text><text x="140" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">Q1</text>
    <text x="215" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="#e11d48">Q2</text><text x="320" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">Q3</text><text x="400" y="114" text-anchor="middle" font-size="9.5" font-weight="700">Maks</text>
    <text x="235" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">+/- c: serakan TIDAK berubah | x/÷ k: s.p. darab/bahagi k, varians darab/bahagi k^2</text>
  </svg>`;
}

function probSampleSpace() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Ruang sampel peristiwa bergabung">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Menyenaraikan Ruang Sampel S dengan Jadual / Pasangan Tertib</text>
    <rect x="28" y="40" width="196" height="112" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="126" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Dadu 1 x Dadu 2: n(S) = 6 x 6 = 36</text>
    <text x="126" y="88" text-anchor="middle" font-size="10.5" fill="#2563eb">(1,1), (1,2), ..., (6,6)</text>
    <text x="126" y="112" text-anchor="middle" font-size="10.5" fill="#059669">Syiling x Dadu: n(S) = 2 x 6 = 12</text>
    <text x="126" y="134" text-anchor="middle" font-size="10.5" fill="#d97706">P(A) = n(A) / n(S)</text>
    <text x="348" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Prinsip Pendaraban</text>
    <text x="348" y="94" text-anchor="middle" font-size="10.5" fill="#334155">Senarai lengkap dalam { } memastikan</text>
    <text x="348" y="114" text-anchor="middle" font-size="10.5" fill="#334155">tiada kesudahan tertinggal atau berganda.</text>
    <text x="348" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">0 &lt;= P(A) &lt;= 1</text>
  </svg>`;
}

function probTree() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Gambar rajah pokok peristiwa bersandar dan tak bersandar">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <line x1="42" y1="88" x2="128" y2="48" stroke="#2563eb" stroke-width="2.4"/><line x1="42" y1="88" x2="128" y2="128" stroke="#e11d48" stroke-width="2.4"/>
    <line x1="128" y1="48" x2="222" y2="30" stroke="#059669" stroke-width="2.2"/><line x1="128" y1="48" x2="222" y2="68" stroke="#d97706" stroke-width="2.2"/>
    <line x1="128" y1="128" x2="222" y2="108" stroke="#059669" stroke-width="2.2"/><line x1="128" y1="128" x2="222" y2="148" stroke="#d97706" stroke-width="2.2"/>
    <circle cx="42" cy="88" r="5" fill="#0f172a"/><circle cx="128" cy="48" r="5" fill="#2563eb"/><circle cx="128" cy="128" r="5" fill="#e11d48"/>
    <text x="78" y="60" font-size="10" font-weight="800" fill="#2563eb">3/5</text><text x="78" y="122" font-size="10" font-weight="800" fill="#e11d48">2/5</text>
    <text x="348" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Dengan vs Tanpa Pengembalian</text>
    <text x="348" y="76" text-anchor="middle" font-size="10.5" fill="#059669">Dikembalikan: penyebut SAMA (Tak Bersandar)</text>
    <text x="348" y="100" text-anchor="middle" font-size="10.5" fill="#e11d48">Tanpa dikembalikan: penyebut -1 (Bersandar)</text>
    <text x="348" y="126" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">P(A dan B) = P(A) x P(B)</text>
  </svg>`;
}

function probVennMutex() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Peristiwa saling eksklusif vs tidak saling eksklusif">
    <rect x="4" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/><rect x="242" y="4" width="224" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="116" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">Saling Eksklusif (P(AnB)=0)</text>
    <circle cx="74" cy="88" r="34" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="158" cy="88" r="34" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
    <text x="116" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">P(A u B) = P(A) + P(B)</text>
    <text x="354" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">Tidak Saling Eksklusif (Bertindih)</text>
    <circle cx="334" cy="88" r="36" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="2"/><circle cx="374" cy="88" r="36" fill="#fee2e2" fill-opacity="0.6" stroke="#e11d48" stroke-width="2"/>
    <text x="354" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">P(A u B) = P(A) + P(B) - P(A n B)</text>
  </svg>`;
}

function probAppGrid() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Strategi memilih kaedah kebarangkalian">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Kata Kunci Pantas Kebarangkalian Bergabung</text>
    <rect x="22" y="48" width="134" height="96" rx="10" fill="#eff6ff" stroke="#3b82f6"/><text x="89" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">"DAN" / Turutan</text><text x="89" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">DARAB (x)</text><text x="89" y="124" text-anchor="middle" font-size="9.5" fill="#475569">dua cabaran serentak</text>
    <rect x="168" y="48" width="134" height="96" rx="10" fill="#ecfdf5" stroke="#059669"/><text x="235" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">"ATAU" / Kes Lain</text><text x="235" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">TAMBAH (+)</text><text x="235" y="124" text-anchor="middle" font-size="9.5" fill="#475569">tolak pertindihan jika ada</text>
    <rect x="314" y="48" width="134" height="96" rx="10" fill="#fffbeb" stroke="#d97706"/><text x="381" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">"Sekurang-kurangnya 1"</text><text x="381" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">1 - P(Tiada)</text><text x="381" y="124" text-anchor="middle" font-size="9.5" fill="#475569">pelengkap lebih pantas!</text>
  </svg>`;
}

function finSmartSteps() {
  const letters = [["S", "Specific", "Khusus"], ["M", "Measurable", "Boleh Diukur"], ["A", "Attainable", "Boleh Dicapai"], ["R", "Realistic", "Realistik"], ["T", "Time-bound", "Tempoh Masa"]];
  const cols = letters.map((l, i) => {
    const x = 16 + i * 89;
    return `<rect x="${x}" y="44" width="83" height="106" rx="10" fill="#eff6ff" stroke="#3b82f6"/>
      <text x="${x + 41}" y="74" text-anchor="middle" font-size="20" font-weight="800" fill="#1e3a8a">${l[0]}</text>
      <text x="${x + 41}" y="98" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">${l[1]}</text>
      <text x="${x + 41}" y="122" text-anchor="middle" font-size="9.5" fill="#475569">${l[2]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Konsep SMART dalam pengurusan kewangan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Matlamat Kewangan Konsep SMART</text>${cols}
  </svg>`;
}

function finCashflow() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aliran tunai, aset vs liabiliti dan nilai bersih">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <rect x="22" y="28" width="204" height="120" rx="10" fill="#ecfdf5" stroke="#059669"/>
    <text x="124" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Rumus Aliran Tunai</text>
    <text x="124" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Pendapatan Aktif + Pasif</text>
    <text x="124" y="102" text-anchor="middle" font-size="10.5" fill="#334155">- (Perbelanjaan Tetap + Tidak Tetap)</text>
    <text x="124" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">&gt; 0: Lebihan | &lt; 0: Defisit</text>
    <rect x="244" y="28" width="204" height="120" rx="10" fill="#eff6ff" stroke="#2563eb"/>
    <text x="346" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Nilai Bersih Kewangan</text>
    <text x="346" y="84" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Nilai Bersih = Aset - Liabiliti</text>
    <text x="346" y="114" text-anchor="middle" font-size="10" fill="#334155">Simpanan wajib (cth. 10%) ditolak</text>
    <text x="346" y="132" text-anchor="middle" font-size="10" fill="#334155">awal sebagai perbelanjaan tetap/simpanan.</text>
  </svg>`;
}

function finPlanReview() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Menilai kebolehlaksanaan pelan kewangan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Uji Kebolehlaksanaan Pelan Jangka Pendek &amp; Panjang</text>
    <rect x="30" y="50" width="190" height="96" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="125" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Jangka Pendek (&lt; 1 Tahun)</text>
    <text x="125" y="102" text-anchor="middle" font-size="10" fill="#334155">Simpanan bulanan mesti &lt;= Lebihan</text>
    <text x="125" y="122" text-anchor="middle" font-size="10" fill="#334155">atau kurangkan belanja tidak tetap</text>
    <rect x="250" y="50" width="190" height="96" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="345" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">Jangka Panjang (5–10 Tahun)</text>
    <text x="345" y="102" text-anchor="middle" font-size="10" fill="#334155">Pertimbang kadar inflasi &amp; dividen</text>
    <text x="345" y="122" text-anchor="middle" font-size="10" fill="#334155">Semak kemajuan berkala setiap bulan</text>
  </svg>`;
}

export const DIAGRAMS_B7_B10 = {
  "dist-time-slope": distTimeSlope,
  "dist-time-avg": distTimeAvg,
  "speed-time-area": speedTimeArea,
  "speed-time-accel": speedTimeAccel,
  "stem-leaf-dot": stemLeafDot,
  "quartiles-iqr": quartilesIqr,
  "variance-sd": varianceSd,
  "box-plot": boxPlot,
  "prob-sample-space": probSampleSpace,
  "prob-tree": probTree,
  "prob-venn-mutex": probVennMutex,
  "prob-app-grid": probAppGrid,
  "fin-smart-steps": finSmartSteps,
  "fin-cashflow": finCashflow,
  "fin-plan-review": finPlanReview
};
