function s4B02Talian999() {
  const ag = [
    ["APM", "Pertahanan Awam", 18],
    ["PDRM", "Polis DiRaja", 106],
    ["KKM", "Kesihatan", 194],
    ["JBPM", "Bomba", 282],
    ["APMM", "Maritim", 370]
  ].map(([k, v, x]) =>
    `<rect x="${x}" y="38" width="82" height="36" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
     <text x="${x + 41}" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">${k}</text>
     <text x="${x + 41}" y="66" text-anchor="middle" font-size="7.5" fill="#334155">${v}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima agensi talian kecemasan 999 serta tiga keadaan dan empat punca yang memerlukan CPR">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">Talian Kecemasan 999 (Percuma &amp; Rekod Nombor) + Kriteria CPR</text>
    ${ag}
    <rect x="18" y="84" width="212" height="76" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="124" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">3 Keadaan Wajib CPR (Rajah 2.1)</text>
    <text x="28" y="118" font-size="8.4" fill="#0f172a">1. Individu TIDAK bernafas</text>
    <text x="28" y="134" font-size="8.4" fill="#0f172a">2. TIADA respons pada rangsangan</text>
    <text x="28" y="150" font-size="8.4" fill="#0f172a">3. TIADA degupan jantung atau nadi</text>
    <rect x="242" y="84" width="210" height="76" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="347" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">4 Punca Utama (Rajah 2.2)</text>
    <text x="254" y="120" font-size="8.5" fill="#0f172a">1. Serangan jantung</text>
    <text x="254" y="136" font-size="8.5" fill="#0f172a">2. Renjatan elektrik</text>
    <text x="360" y="120" font-size="8.5" fill="#0f172a">3. Lemas</text>
    <text x="360" y="136" font-size="8.5" fill="#0f172a">4. Panahan petir</text>
    <text x="347" y="152" text-anchor="middle" font-size="7.8" font-weight="700" fill="#b45309">Panggil bantuan sebelum mula CPR!</text>
  </svg>`;
}

function s4B02LangkahCpr() {
  const steps = [
    ["1. Respons & 999", "Tepuk bahu, tanya OK", "#eff6ff", "#1e3a8a", 16],
    ["2. Saluran Nafas", "Dongak kepala, angkat dagu", "#ecfdf5", "#065f46", 105],
    ["3. Tekanan Dada", "30 kali, 5-6 cm, 100-120/m", "#fef2f2", "#991b1b", 194],
    ["4. Hembusan", "Picit hidung, 2x (1 saat)", "#fffbeb", "#92400e", 283],
    ["5. Kitaran 30:2", "Ulang hingga bantuan tiba", "#f5f3ff", "#5b21b6", 372]
  ].map(([t, d, bg, fg, x]) =>
    `<rect x="${x}" y="38" width="82" height="84" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 41}" y="58" text-anchor="middle" font-size="8.5" font-weight="800" fill="${fg}">${t}</text>
     <line x1="${x + 6}" y1="66" x2="${x + 76}" y2="66" stroke="#cbd5e1"/>
     <text x="${x + 41}" y="84" text-anchor="middle" font-size="7.5" fill="#334155">${d.split(",")[0]}</text>
     <text x="${x + 41}" y="98" text-anchor="middle" font-size="7.5" fill="#334155">${d.split(",").slice(1).join(",")}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima langkah prosedur CPR dewasa dengan kedalaman 5 hingga 6 sentimeter dan kitaran 30 tekanan kepada 2 hembusan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">5 Langkah Prosedur CPR Dewasa (Rajah 2.3)</text>
    ${steps}
    <rect x="16" y="132" width="438" height="28" rx="6" fill="#dcfce7" stroke="#16a34a"/>
    <text x="235" y="150" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">Jika mangsa bernafas semula tetapi belum sedar: ubah ke POSISI MENGIRING!</text>
  </svg>`;
}

function s4B02AliranOksigen() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kepentingan CPR membekalkan peredaran darah buatan dan oksigen ke otak serta garis panduan AHA 2016">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Kepentingan CPR &amp; Garis Panduan AHA 2016</text>
    <rect x="18" y="38" width="132" height="68" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="84" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Tekanan Dada</text>
    <text x="84" y="73" text-anchor="middle" font-size="8" fill="#334155">Hasilkan peredaran</text>
    <text x="84" y="86" text-anchor="middle" font-size="8" fill="#334155">darah buatan jantung</text>
    <text x="162" y="76" font-size="14" font-weight="800" fill="#1e3a8a">+</text>
    <rect x="176" y="38" width="132" height="68" rx="8" fill="#eff6ff" stroke="#2563eb"/>
    <text x="242" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Hembusan Mulut</text>
    <text x="242" y="73" text-anchor="middle" font-size="8" fill="#334155">Bawa udara beroksigen</text>
    <text x="242" y="86" text-anchor="middle" font-size="8" fill="#334155">ke trakea &amp; peparu</text>
    <text x="319" y="76" font-size="14" font-weight="800" fill="#059669">=</text>
    <rect x="334" y="38" width="118" height="68" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="393" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Selamatkan Otak</text>
    <text x="393" y="73" text-anchor="middle" font-size="8" fill="#334155">Cegah kerosakan</text>
    <text x="393" y="86" text-anchor="middle" font-size="8" fill="#334155">sel otak kekal</text>
    <rect x="18" y="116" width="434" height="44" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="235" y="134" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Galeri Sains (AHA 2016) &amp; Risiko Teknik Salah:</text>
    <text x="235" y="149" text-anchor="middle" font-size="8.2" fill="#334155">Jika kurang yakin hembusan mulut, buat TEKANAN DADA SAHAJA; teknik kasar boleh patahkan rusuk.</text>
  </svg>`;
}

function s4B02TandaTercekik() {
  const signs = [
    ["1. Pegang Leher", "Kedua-dua tangan di leher", "#fee2e2", "#991b1b", 18, 40],
    ["2. Bisu / Tiada Batuk", "Tidak boleh bercakap/batuk", "#fef3c7", "#92400e", 242, 40],
    ["3. Sianosis (Biru)", "Kulit, bibir & kuku kebiruan", "#e0f2fe", "#075985", 18, 92],
    ["4. Sukar Bernafas", "Saluran trakea tersumbat", "#f3e8ff", "#6b21a8", 242, 92]
  ].map(([t, d, bg, fg, x, y]) =>
    `<rect x="${x}" y="${y}" width="210" height="44" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 12}" y="${y + 18}" font-size="9.5" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 12}" y="${y + 34}" font-size="8.3" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat tanda mangsa tercekik mengikut Rajah 2.4 dan kesan sekatan oksigen">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">4 Tanda Mangsa Tercekik (Rajah 2.4)</text>
    ${signs}
    <rect x="18" y="142" width="434" height="20" rx="5" fill="#f1f5f9"/>
    <text x="235" y="155" text-anchor="middle" font-size="8.3" font-weight="700" fill="#0f172a">Trakea tersumbat menghalang oksigen ke peparu &amp; otak - bertindak segera dengan Heimlich!</text>
  </svg>`;
}

function s4B02HeimlichTeknik() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat langkah teknik Heimlich Manoeuvre antara pusat dengan bawah rusuk untuk menolak bendasing">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">4 Langkah Kaedah Heimlich Manoeuvre (Rajah 2.5)</text>
    <rect x="18" y="38" width="180" height="122" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <circle cx="108" cy="60" r="14" fill="#a7f3d0" stroke="#059669" stroke-width="1.8"/>
    <rect x="86" y="76" width="44" height="54" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
    <line x1="90" y1="88" x2="126" y2="88" stroke="#475569" stroke-dasharray="3 2"/>
    <circle cx="108" cy="116" r="3" fill="#475569"/>
    <circle cx="108" cy="102" r="7" fill="#dc2626"/>
    <path d="M108 102 L108 82" stroke="#fff" stroke-width="2"/>
    <text x="108" y="148" text-anchor="middle" font-size="8" font-weight="800" fill="#991b1b">Titik: Antara pusat &amp; bawah rusuk</text>
    <rect x="210" y="38" width="242" height="122" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="222" y="57" font-size="8.8" font-weight="800" fill="#1e3a8a">1. Berdiri belakang &amp; bongkokkan mangsa</text>
    <text x="222" y="77" font-size="8.8" font-weight="800" fill="#1e3a8a">2. Genggam tangan kanan, lapik tangan kiri</text>
    <text x="222" y="97" font-size="8.8" font-weight="800" fill="#991b1b">3. Letak antara pusat &amp; bawah rusuk</text>
    <text x="222" y="117" font-size="8.8" font-weight="800" fill="#065f46">4. Tekan &amp; sentak kuat ke dalam dan atas</text>
    <rect x="220" y="128" width="222" height="24" rx="5" fill="#fef3c7"/>
    <text x="331" y="143" text-anchor="middle" font-size="8" font-weight="700" fill="#92400e">Tekanan peparu naik -&gt; tolak bendasing keluar!</text>
  </svg>`;
}

function s4B02HeimlichSendiri() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Teknik penyelamatan diri sendiri apabila tercekik menggunakan tangan atau penyandar kerusi separas pinggang">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Heimlich pada Diri Sendiri Ketika Bersendirian (Rajah 2.6)</text>
    <rect x="18" y="38" width="208" height="120" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Kaedah Guna Tangan Sendiri</text>
    <text x="28" y="76" font-size="8.4" fill="#0f172a">1. Letak genggaman tangan antara</text>
    <text x="28" y="90" font-size="8.4" fill="#0f172a">   pusat dengan bawah rusuk.</text>
    <text x="28" y="110" font-size="8.4" fill="#0f172a">2. Lapik dengan tangan sebelah.</text>
    <text x="28" y="130" font-size="8.4" font-weight="700" fill="#1d4ed8">3. Tekan &amp; sentak ke atas sambil</text>
    <text x="28" y="144" font-size="8.4" font-weight="700" fill="#1d4ed8">   membongkokkan badan.</text>
    <rect x="242" y="38" width="212" height="120" rx="9" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="348" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Jika Terlalu Lemah (Objek Sokongan)</text>
    <rect x="268" y="72" width="14" height="58" rx="3" fill="#b45309"/>
    <rect x="268" y="102" width="48" height="10" rx="2" fill="#d97706"/>
    <line x1="276" y1="112" x2="276" y2="130" stroke="#78350f" stroke-width="3"/>
    <line x1="310" y1="112" x2="310" y2="130" stroke="#78350f" stroke-width="3"/>
    <text x="330" y="84" font-size="8.3" fill="#0f172a">Cari objek kukuh</text>
    <text x="330" y="98" font-size="8.3" font-weight="800" fill="#b45309">SEPARAS PINGGANG</text>
    <text x="330" y="114" font-size="8.3" fill="#0f172a">(penyandar kerusi /</text>
    <text x="330" y="128" font-size="8.3" fill="#0f172a">tepi meja) lalu tolak</text>
    <text x="330" y="142" font-size="8.3" font-weight="700" fill="#991b1b">abdomen sekuatnya!</text>
  </svg>`;
}

function s4B02KesKhas() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pengubahsuaian bantuan kecemasan untuk wanita hamil, bayi tercekik dan mangsa selepas CPR">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Kes Khas Kecemasan &amp; KBAT SPM</text>
    <rect x="16" y="38" width="140" height="118" rx="8" fill="#fdf2f8" stroke="#db2777"/>
    <text x="86" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9d174d">Wanita Mengandung</text>
    <text x="24" y="76" font-size="8" fill="#334155">DILARANG tekan perut</text>
    <text x="24" y="91" font-size="8" fill="#334155">(risiko cedera janin).</text>
    <text x="24" y="111" font-size="8.2" font-weight="800" fill="#be185d">Ganti dengan TEKANAN</text>
    <text x="24" y="125" font-size="8.2" font-weight="800" fill="#be185d">DADA (chest thrusts)</text>
    <text x="24" y="144" font-size="7.6" fill="#475569">di tengah tulang dada.</text>
    <rect x="165" y="38" width="140" height="118" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Bayi Tercekik</text>
    <text x="173" y="76" font-size="8" fill="#334155">Elak sentakan abdomen.</text>
    <text x="173" y="95" font-size="8.2" font-weight="700" fill="#1d4ed8">Beri 5 tepukan belakang</text>
    <text x="173" y="110" font-size="8.2" font-weight="700" fill="#1d4ed8">(kepala rendah) diikuti</text>
    <text x="173" y="125" font-size="8.2" font-weight="700" fill="#1d4ed8">5 tekanan dada 2 jari.</text>
    <rect x="314" y="38" width="140" height="118" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="384" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Selepas Berjaya CPR</text>
    <text x="322" y="76" font-size="8" fill="#334155">Mangsa mula bernafas</text>
    <text x="322" y="91" font-size="8" fill="#334155">tetapi belum sedar:</text>
    <text x="322" y="111" font-size="8.2" font-weight="800" fill="#047857">Ubah ke POSISI</text>
    <text x="322" y="125" font-size="8.2" font-weight="800" fill="#047857">MENGIRING</text>
    <text x="322" y="144" font-size="7.6" fill="#475569">agar saluran nafas terbuka.</text>
  </svg>`;
}

function s4B02Triaj() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Carta aliran keputusan triaj pantas untuk membezakan kes CPR dengan Heimlich Manoeuvre">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Carta Triaj Pantas: CPR vs Heimlich Manoeuvre</text>
    <rect x="135" y="34" width="200" height="28" rx="7" fill="#f1f5f9" stroke="#64748b"/>
    <text x="235" y="52" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">Semak Keselamatan &amp; Respons Mangsa</text>
    <line x1="175" y1="62" x2="115" y2="82" stroke="#dc2626" stroke-width="2"/>
    <line x1="295" y1="62" x2="355" y2="82" stroke="#059669" stroke-width="2"/>
    <rect x="18" y="82" width="205" height="78" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="120" y="99" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">TIDAK Sedar &amp; Tiada Nadi/Nafas</text>
    <text x="28" y="116" font-size="8.2" fill="#334155">1. Dail 999 segera</text>
    <text x="28" y="131" font-size="8.2" fill="#334155">2. Lakukan CPR (30:2, 5-6 cm)</text>
    <text x="28" y="146" font-size="8.2" font-weight="700" fill="#991b1b">3. Mengiring jika mula bernafas</text>
    <rect x="247" y="82" width="205" height="78" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="349" y="99" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">SEDAR &amp; Pegang Leher (Tercekik)</text>
    <text x="257" y="116" font-size="8.2" fill="#334155">1. Tak boleh cakap/batuk, kebiruan</text>
    <text x="257" y="131" font-size="8.2" fill="#334155">2. Heimlich Manoeuvre (sentak atas)</text>
    <text x="257" y="146" font-size="8.2" font-weight="700" fill="#065f46">3. Tekanan dada bagi ibu hamil</text>
  </svg>`;
}

export const DIAGRAMS_S4_B02 = {
  "s4-b02-talian-999": s4B02Talian999,
  "s4-b02-langkah-cpr": s4B02LangkahCpr,
  "s4-b02-aliran-oksigen": s4B02AliranOksigen,
  "s4-b02-tanda-tercekik": s4B02TandaTercekik,
  "s4-b02-heimlich-teknik": s4B02HeimlichTeknik,
  "s4-b02-heimlich-sendiri": s4B02HeimlichSendiri,
  "s4-b02-kes-khas": s4B02KesKhas,
  "s4-b02-triaj-cpr-heimlich": s4B02Triaj
};
