function f5B02TekananCecair() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Faktor tekanan cecair P sama dengan h rho g dan reka bentuk dinding empangan lebih tebal di dasar">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Tekanan Cecair: P = h rho g (1 Pa = 1 N m-2)</text>
    <rect x="16" y="34" width="212" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Empangan &amp; Kedalaman (h)</text>
    <polygon points="32,62 110,62 110,148 32,148" fill="#bfdbfe"/>
    <polygon points="110,62 126,62 152,148 110,148" fill="#64748b"/>
    <line x1="48" y1="62" x2="48" y2="144" stroke="#1e3a8a" stroke-dasharray="3 2"/>
    <text x="54" y="106" font-size="8.5" font-weight="800" fill="#1e3a8a">h</text>
    <text x="132" y="138" font-size="8" font-weight="700" fill="#fff">Tebal</text>
    <text x="158" y="84" font-size="8" fill="#0f172a">h besar,</text>
    <text x="158" y="96" font-size="8" font-weight="700" fill="#1d4ed8">P tinggi!</text>
    <text x="158" y="114" font-size="7.8" fill="#334155">Dinding dasar</text>
    <text x="158" y="126" font-size="7.8" fill="#334155">dibina tebal</text>
    <rect x="242" y="34" width="212" height="126" rx="8" fill="#f0fdf4" stroke="#22c55e"/>
    <text x="348" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">Prinsip Aras &amp; Tekanan Sebenar</text>
    <text x="252" y="72" font-size="8.3" fill="#0f172a">1. Bergantung pada: h dan ketumpatan rho</text>
    <text x="252" y="90" font-size="8.3" font-weight="700" fill="#dc2626">2. TIDAK bergantung pada bentuk bekas</text>
    <text x="252" y="108" font-size="8.3" fill="#0f172a">3. Aras sama = Tekanan sama semua arah</text>
    <text x="252" y="128" font-size="8.5" font-weight="800" fill="#15803d">4. P sebenar = h rho g + P atm</text>
    <text x="252" y="146" font-size="7.8" fill="#334155">Botol infusi digantung tinggi jana aliran.</text>
  </svg>`;
}

function f5B02BarometerAtm() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Barometer merkuri ringkas menunjukkan turus 760 milimeter merkuri bersamaan 101.4 kilopascal">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Barometer Merkuri &amp; Tekanan Atmosfera Piawai (P atm)</text>
    <rect x="34" y="122" width="120" height="32" rx="4" fill="#cbd5e1" stroke="#475569"/>
    <rect x="38" y="128" width="112" height="22" fill="#94a3b8"/>
    <rect x="82" y="42" width="22" height="96" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
    <rect x="85" y="66" width="16" height="72" fill="#64748b"/>
    <text x="93" y="57" text-anchor="middle" font-size="7.2" font-weight="800" fill="#dc2626">Vakum</text>
    <line x1="118" y1="66" x2="118" y2="128" stroke="#1d4ed8" stroke-width="1.8"/>
    <text x="124" y="96" font-size="8.3" font-weight="800" fill="#1d4ed8">h = 760 mm</text>
    <text x="124" y="108" font-size="7.6" fill="#334155">(0.76 m Hg)</text>
    <text x="52" y="114" font-size="7.8" font-weight="800" fill="#0f172a">P atm</text>
    <line x1="56" y1="116" x2="56" y2="127" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="196" y="36" width="258" height="122" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="325" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Fakta Penting Barometer &amp; Altitud</text>
    <text x="206" y="73" font-size="8.3" font-weight="800" fill="#0f172a">P atm = 0.76 x 13600 x 9.81 = 101.4 kPa</text>
    <text x="206" y="91" font-size="8.2" fill="#334155">1. Nilai h KEKAL sama jika tiub dicondongkan</text>
    <text x="206" y="107" font-size="8.2" fill="#334155">2. Altitud tinggi (gunung): udara nipis, P rendah</text>
    <text x="206" y="123" font-size="8.2" fill="#334155">3. Bawah laut dalam: P air tinggi (P = h rho g + P atm)</text>
    <text x="206" y="142" font-size="8" font-weight="700" fill="#b45309">Barometer Aneroid: ringan, mudah alih, tanpa cecair.</text>
  </svg>`;
}

function f5B02ManometerGas() {
  const cases = [
    ["P gas = P atm", "Aras cecair sama", 74, 74, "#f1f5f9", "#334155", 16],
    ["P gas = P atm + h rho g", "P gas > P atm", 94, 54, "#fee2e2", "#991b1b", 164],
    ["P gas = P atm - h rho g", "P gas < P atm", 54, 94, "#dbeafe", "#1e3a8a", 312]
  ].map(([t, d, yL, yR, bg, fg, x]) =>
    `<rect x="${x}" y="36" width="140" height="122" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 70}" y="52" text-anchor="middle" font-size="8.6" font-weight="800" fill="${fg}">${t}</text>
     <path d="M${x + 42},60 L${x + 42},116 Q${x + 42},126 ${x + 56},126 L${x + 84},126 Q${x + 98},126 ${x + 98},116 L${x + 98},60" fill="none" stroke="#475569" stroke-width="9"/>
     <line x1="${x + 42}" y1="${yL}" x2="${x + 42}" y2="116" stroke="#3b82f6" stroke-width="5"/>
     <line x1="${x + 98}" y1="${yR}" x2="${x + 98}" y2="116" stroke="#3b82f6" stroke-width="5"/>
     <line x1="${x + 42}" y1="122" x2="${x + 98}" y2="122" stroke="#3b82f6" stroke-width="5"/>
     <text x="${x + 24}" y="76" font-size="7.5" font-weight="700" fill="#0f172a">Gas</text>
     <text x="${x + 114}" y="76" font-size="7.5" font-weight="700" fill="#0f172a">Atm</text>
     <text x="${x + 70}" y="148" text-anchor="middle" font-size="8" font-weight="700" fill="${fg}">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga keadaan manometer tiub-U untuk mengukur tekanan gas berbanding tekanan atmosfera">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Manometer Tiub-U &amp; Pengukuran Tekanan Gas (Tolok Bourdon)</text>
    ${cases}
  </svg>`;
}

function f5B02PrinsipPascal() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sistem pengganda daya hidraulik mengikut Prinsip Pascal dengan omboh kecil dan omboh besar">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Prinsip Pascal: Pengganda Daya Hidraulik</text>
    <path d="M36,76 L72,76 L72,126 L146,126 L146,66 L220,66 L220,148 L36,148 Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.8"/>
    <rect x="38" y="66" width="32" height="12" fill="#334155"/>
    <rect x="148" y="54" width="70" height="14" fill="#334155"/>
    <line x1="54" y1="40" x2="54" y2="62" stroke="#dc2626" stroke-width="2.4"/>
    <polygon points="50,58 54,66 58,58" fill="#dc2626"/>
    <text x="54" y="36" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">F1 (kecil)</text>
    <line x1="183" y1="54" x2="183" y2="34" stroke="#16a34a" stroke-width="2.8"/>
    <polygon points="178,38 183,30 188,38" fill="#16a34a"/>
    <text x="183" y="49" text-anchor="middle" font-size="8.5" font-weight="800" fill="#166534">F2 (BESAR)</text>
    <text x="54" y="96" text-anchor="middle" font-size="8" font-weight="700" fill="#1e3a8a">A1</text>
    <text x="183" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e3a8a">A2 &gt;&gt; A1</text>
    <rect x="240" y="36" width="214" height="122" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="347" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Rumus &amp; Syarat Bendalir</text>
    <text x="250" y="74" font-size="8.8" font-weight="800" fill="#dc2626">Tekanan sama: P1 = P2</text>
    <text x="250" y="92" font-size="9" font-weight="800" fill="#1d4ed8">F1 / A1 = F2 / A2</text>
    <text x="250" y="110" font-size="8.3" fill="#0f172a">Isi padu sama: A1 d1 = A2 d2</text>
    <text x="250" y="128" font-size="8" fill="#334155">Minyak hidraulik tak boleh dimampat</text>
    <text x="250" y="143" font-size="8" fill="#334155">dan tiada gelembung udara di dalam.</text>
  </svg>`;
}

function f5B02ArchimedesApung() {
  const states = [
    ["Terapung", "FB = Berat W", "rho objek < rho cecair", "#dcfce7", "#166534", 16],
    ["Pegun Terendam", "FB = Berat W", "rho objek = rho cecair", "#dbeafe", "#1e3a8a", 164],
    ["Tenggelam", "W > FB", "rho objek > rho cecair", "#fee2e2", "#991b1b", 312]
  ].map(([t, c, r, bg, fg, x]) =>
    `<rect x="${x}" y="84" width="140" height="74" rx="8" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 70}" y="103" text-anchor="middle" font-size="9.5" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 70}" y="122" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">${c}</text>
     <text x="${x + 70}" y="140" text-anchor="middle" font-size="7.8" fill="#334155">${r}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus daya apungan Prinsip Archimedes dan tiga keadaan keapungan jasad">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Prinsip Archimedes: Daya Apungan (FB)</text>
    <rect x="16" y="33" width="438" height="42" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="235" y="50" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">FB = Berat bendalir yang disesarkan = rho V g</text>
    <text x="235" y="66" text-anchor="middle" font-size="8.3" fill="#334155">Dalam Eksperimen 2.3 (Tin Eureka): FB = Berat di udara - Berat ketara di dalam cecair</text>
    ${states}
  </svg>`;
}

function f5B02AplikasiApung() {
  const apps = [
    ["Hidrometer", "Ukur ketumpatan cecair. Skala rapat di bawah (ketumpatan tinggi, kurang tenggelam).", 38, "#eff6ff", "#1e3a8a"],
    ["Garis Plimsoll", "Had muatan selamat kapal di laut masin/sejuk vs air tawar/panas.", 68, "#ecfdf5", "#065f46"],
    ["Kapal Selam", "Tangki balast diisi air (tenggelam) atau dipam udara termampat (timbul).", 98, "#fef3c7", "#92400e"],
    ["Belon Udara Panas", "Udara panas kurang tumpat disesarkan: FB > jumlah berat belon untuk naik.", 128, "#f5f3ff", "#5b21b6"]
  ].map(([t, d, y, bg, fg]) =>
    `<rect x="16" y="${y}" width="438" height="25" rx="6" fill="${bg}" stroke="#cbd5e1"/>
     <text x="24" y="${y + 16}" font-size="8.8" font-weight="800" fill="${fg}">${t}</text>
     <text x="126" y="${y + 16}" font-size="8" fill="#0f172a">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat aplikasi Prinsip Archimedes iaitu hidrometer, garis Plimsoll, kapal selam dan belon udara panas">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">4 Aplikasi Utama Prinsip Archimedes</text>
    ${apps}
  </svg>`;
}

function f5B02TiubVenturi() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiub Venturi menunjukkan aras air paling rendah pada bahagian paip yang paling sempit">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Tiub Venturi: Halaju Tinggi Menghasilkan Tekanan Rendah</text>
    <rect x="92" y="34" width="12" height="62" fill="#e0f2fe" stroke="#0284c7"/>
    <rect x="92" y="44" width="12" height="52" fill="#38bdf8"/>
    <rect x="229" y="34" width="12" height="72" fill="#e0f2fe" stroke="#0284c7"/>
    <rect x="229" y="84" width="12" height="22" fill="#38bdf8"/>
    <rect x="366" y="34" width="12" height="62" fill="#e0f2fe" stroke="#0284c7"/>
    <rect x="366" y="56" width="12" height="40" fill="#38bdf8"/>
    <path d="M36,96 L156,96 L204,106 L266,106 L314,96 L434,96 L434,138 L314,138 L266,128 L204,128 L156,138 L36,138 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="1.8"/>
    <text x="98" y="121" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0c4a6e">P1 Tinggi (v rendah)</text>
    <text x="235" y="121" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">P2 RENDAH (v tinggi)</text>
    <text x="372" y="121" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0c4a6e">P3 Sederhana</text>
    <text x="235" y="158" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">Aras turus tengah paling rendah kerana halaju air paling laju di bahagian sempit.</text>
  </svg>`;
}

function f5B02AerofoilAngkat() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Bentuk aerofoil sayap kapal terbang menjana daya angkat mengikut Prinsip Bernoulli">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Aerofoil Sayap Kapal Terbang &amp; Daya Angkat (Prinsip Bernoulli)</text>
    <path d="M40,68 Q120,42 228,84" fill="none" stroke="#2563eb" stroke-width="1.8"/>
    <path d="M40,84 Q120,54 228,92" fill="none" stroke="#2563eb" stroke-width="1.8"/>
    <path d="M74,94 Q126,64 210,94 L74,94 Z" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
    <path d="M40,108 L228,108" fill="none" stroke="#059669" stroke-width="1.8"/>
    <line x1="138" y1="104" x2="138" y2="46" stroke="#dc2626" stroke-width="2.6"/>
    <polygon points="133,50 138,42 143,50" fill="#dc2626"/>
    <text x="148" y="54" font-size="8.5" font-weight="800" fill="#dc2626">Daya Angkat</text>
    <text x="48" y="48" font-size="7.8" font-weight="700" fill="#1d4ed8">Atas: Laju tinggi, P rendah</text>
    <text x="48" y="124" font-size="7.8" font-weight="700" fill="#065f46">Bawah: Laju perlahan, P tinggi</text>
    <rect x="242" y="38" width="212" height="118" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="348" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Mekanisme Daya Angkat</text>
    <text x="252" y="75" font-size="8.2" fill="#0f172a">1. Permukaan atas lebih melengkung:</text>
    <text x="260" y="88" font-size="8.2" font-weight="700" fill="#1d4ed8">Udara bergerak lebih laju -&gt; P rendah</text>
    <text x="252" y="106" font-size="8.2" fill="#0f172a">2. Permukaan bawah lebih rata:</text>
    <text x="260" y="119" font-size="8.2" font-weight="700" fill="#065f46">Udara lebih perlahan -&gt; P tinggi</text>
    <text x="252" y="138" font-size="8.2" font-weight="800" fill="#b91c1c">3. Perbezaan tekanan + sudut serang</text>
    <text x="260" y="150" font-size="8" fill="#334155">menghasilkan daya angkat ke atas.</text>
  </svg>`;
}

function f5B02AplikasiBernoulli() {
  const rows = [
    ["Penunu Bunsen", "Gas laju melalui jet sempit -&gt; tekanan rendah -&gt; udara luar disedut masuk (nyalaan biru).", 40, "#eff6ff", "#1e3a8a"],
    ["Penyembur Racun", "Udara laju di hujung muncung -&gt; tekanan rendah -&gt; cecair naik dan disembur halus.", 80, "#ecfdf5", "#065f46"],
    ["Garis Kuning Kereta Api", "Kereta api laju kurangkan tekanan udara di antara penumpang dengan gerabak -&gt; risiko tersedut.", 120, "#fef2f2", "#991b1b"]
  ].map(([t, d, y, bg, fg]) =>
    `<rect x="16" y="${y}" width="438" height="33" rx="7" fill="${bg}" stroke="#cbd5e1"/>
     <text x="26" y="${y + 14}" font-size="9" font-weight="800" fill="${fg}">${t}</text>
     <text x="26" y="${y + 27}" font-size="8" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Aplikasi Prinsip Bernoulli dalam penunu Bunsen, penyembur racun dan keselamatan landasan kereta api">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">3 Aplikasi Harian Prinsip Bernoulli</text>
    ${rows}
  </svg>`;
}

export const DIAGRAMS_F5_B02 = {
  "f5-b02-tekanan-cecair": f5B02TekananCecair,
  "f5-b02-barometer-atm": f5B02BarometerAtm,
  "f5-b02-manometer-gas": f5B02ManometerGas,
  "f5-b02-prinsip-pascal": f5B02PrinsipPascal,
  "f5-b02-archimedes-apung": f5B02ArchimedesApung,
  "f5-b02-aplikasi-apung": f5B02AplikasiApung,
  "f5-b02-tiub-venturi": f5B02TiubVenturi,
  "f5-b02-aerofoil-angkat": f5B02AerofoilAngkat,
  "f5-b02-aplikasi-bernoulli": f5B02AplikasiBernoulli
};
