function k4B01SektorKimia() {
  const sectors = [
    ["Makanan", "Pengawet, perisa, pengantioksida", 16, 56, "#fef3c7", "#d97706"],
    ["Perubatan", "Antibiotik, analgesik, antiseptik", 242, 56, "#fee2e2", "#dc2626"],
    ["Pertanian", "Baja, herbisid, fungisid, hormon", 16, 102, "#dcfce7", "#16a34a"],
    ["Industri", "Polimer, aloi, kaca, seramik, cat", 242, 102, "#dbeafe", "#2563eb"]
  ].map(([t, d, x, y, bg, bd]) =>
    `<rect x="${x}" y="${y}" width="212" height="38" rx="7" fill="${bg}" stroke="${bd}" stroke-width="1.4"/>
     <text x="${x + 10}" y="${y + 15}" font-size="9.5" font-weight="800" fill="#0f172a">${t}</text>
     <text x="${x + 10}" y="${y + 29}" font-size="8" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Definisi kimia dan empat sektor bahan kimia harian serta nanokimia">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Ilmu Kimia (al-kimiya) &amp; 4 Sektor Bahan Harian</text>
    <text x="235" y="38" text-anchor="middle" font-size="8.2" fill="#475569">Kajian struktur, sifat, komposisi &amp; interaksi antara jirim (Rajah 1.2)</text>
    ${sectors}
    <rect x="16" y="146" width="438" height="18" rx="5" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="235" y="158" text-anchor="middle" font-size="8" font-weight="700" fill="#5b21b6">Nanokimia (10^-9 m): gabungan kimia, biologi, fizik, matematik &amp; bioteknologi</text>
  </svg>`;
}

function k4B01KaedahSaintifik() {
  const steps = [
    ["1-3 Awal", "Pemerhatian -> Inferens -> Masalah", "#eff6ff", "#1e3a8a", 40],
    ["4-6 Kawal", "Hipotesis -> Kenal pasti & Kawal PU", "#ecfdf5", "#065f46", 70],
    ["7-9 Uji", "Rancang -> Kumpul Data -> Tafsir Data", "#fffbeb", "#92400e", 100],
    ["10-11 Akhir", "Kesimpulan (Terima/Tolak) -> Laporan", "#faf5ff", "#5b21b6", 130]
  ].map(([k, d, bg, fg, y]) =>
    `<rect x="16" y="${y}" width="222" height="24" rx="5" fill="${bg}" stroke="#cbd5e1"/>
     <text x="24" y="${y + 15}" font-size="8.3" font-weight="800" fill="${fg}">${k}:</text>
     <text x="82" y="${y + 15}" font-size="8" fill="#0f172a">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sebelas langkah kaedah saintifik dan tiga pemboleh ubah Eksperimen 1.1 garam">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">11 Langkah Kaedah Saintifik &amp; Eksperimen 1.1</text>
    ${steps}
    <rect x="250" y="40" width="204" height="114" rx="8" fill="#f8fafc" stroke="#64748b"/>
    <text x="352" y="56" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">Pemboleh Ubah Eksp. 1.1</text>
    <text x="260" y="74" font-size="8" font-weight="700" fill="#1d4ed8">Dimanipulasi: Suhu air</text>
    <text x="260" y="86" font-size="7.8" fill="#334155">(10.0 C, 30.0 C, 80.0 C)</text>
    <text x="260" y="104" font-size="8" font-weight="700" fill="#15803d">Bergerak balas:</text>
    <text x="260" y="116" font-size="7.8" fill="#334155">Keterlarutan garam dalam air</text>
    <text x="260" y="134" font-size="8" font-weight="700" fill="#b45309">Dimalarkan: 50.0 cm^3 air,</text>
    <text x="260" y="146" font-size="7.8" fill="#334155">40.0 g garam, masa 2 minit</text>
  </svg>`;
}

function k4B01KerjayaEksperimen() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan lima bidang kerjaya kimia dan hasil Eksperimen 1.1 pada suhu 10, 30 dan 80 darjah Celsius">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">5 Bidang Kerjaya Kimia &amp; Pemerhatian Eksp. 1.1</text>
    <rect x="16" y="38" width="214" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="123" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">5 Bidang Kerjaya (Rajah 1.4)</text>
    <text x="26" y="72" font-size="8" fill="#0f172a">1. Bioteknologi: penyelidik bioteknologi</text>
    <text x="26" y="90" font-size="8" fill="#0f172a">2. Farmaseutikal: ahli farmasi, doktor</text>
    <text x="26" y="108" font-size="8" fill="#0f172a">3. Kosmetik: ahli kimia kosmetik</text>
    <text x="26" y="126" font-size="8" fill="#0f172a">4. Nanoteknologi: jurutera nano</text>
    <text x="26" y="144" font-size="8" fill="#0f172a">5. Teknologi Hijau: kimia lestari</text>
    <rect x="240" y="38" width="214" height="122" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="347" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Hasil Eksp. 1.1 (40 g Garam)</text>
    <text x="250" y="74" font-size="8.2" font-weight="700" fill="#1e40af">10.0 C: Banyak baki tak larut</text>
    <text x="250" y="94" font-size="8.2" font-weight="700" fill="#b45309">30.0 C: Sebahagian garam larut</text>
    <text x="250" y="114" font-size="8.2" font-weight="700" fill="#15803d">80.0 C: Semua larut (larutan jernih)</text>
    <rect x="250" y="124" width="194" height="28" rx="5" fill="#fff"/>
    <text x="347" y="136" text-anchor="middle" font-size="7.8" font-weight="700" fill="#991b1b">Kesimpulan: Suhu air tinggi,</text>
    <text x="347" y="147" text-anchor="middle" font-size="7.8" fill="#334155">kadar keterlarutan garam meningkat</text>
  </svg>`;
}

function k4B01PpeKebuk() {
  const ppe = [
    ["Gogal / Kaca Mata", "Elak percikan mata", 16, 46],
    ["Topeng Muka", "Elak serbuk & wasap", 16, 68],
    ["Sarung Tangan", "Lindung kulit tangan", 16, 90],
    ["Baju Makmal", "Lindung badan & baju", 16, 112],
    ["Kasut Makmal", "Elak kaca & tumpahan", 16, 134]
  ].map(([t, d, x, y]) =>
    `<rect x="${x}" y="${y}" width="206" height="19" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
     <text x="${x + 8}" y="${y + 13}" font-size="8.4" font-weight="800" fill="#1e3a8a">${t}</text>
     <text x="${x + 198}" y="${y + 13}" text-anchor="end" font-size="7.7" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima PPE murid dan lima peralatan keselamatan makmal termasuk enam bahan kebuk wasap">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="119" y="26" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">5 PPE Murid (Rajah 1.9)</text>
    <text x="348" y="26" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">5 Peralatan Makmal (Rajah 1.10)</text>
    <line x1="232" y1="16" x2="232" y2="160" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    ${ppe}
    <rect x="242" y="46" width="212" height="46" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="348" y="61" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">Kebuk Wasap (6 Bahan Wajib m.s.12):</text>
    <text x="348" y="74" text-anchor="middle" font-size="7.6" fill="#334155">H2SO4 pekat, Cl2, NH3, Br2,</text>
    <text x="348" y="85" text-anchor="middle" font-size="7.6" fill="#334155">alkohol dan benzena</text>
    <rect x="242" y="98" width="212" height="56" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="252" y="114" font-size="8" font-weight="700" fill="#065f46">Shower: bilas badan / padam api</text>
    <text x="252" y="128" font-size="8" font-weight="700" fill="#065f46">Eyewash: bilas percikan pada mata</text>
    <text x="252" y="142" font-size="8" font-weight="700" fill="#065f46">Pemadam Api &amp; Pencuci Tangan</text>
  </svg>`;
}

function k4B01SimbolBahaya() {
  const syms = [
    ["Mudah Meletup", "Bahan tidak stabil", "#fee2e2", "#991b1b", 16, 42],
    ["Mudah Menyala", "Alkohol, eter, benzena", "#ffedd5", "#9a3412", 166, 42],
    ["Pengoksida", "KMnO4, H2O2 pekat", "#fef3c7", "#92400e", 316, 42],
    ["Mengakis", "Asid & alkali pekat", "#fce7f3", "#9d174d", 16, 82],
    ["Beracun", "Merkuri, KCN, Cl2", "#f3e8ff", "#6b21a8", 166, 82],
    ["Bahaya Kesihatan", "Karsinogen, mutagen", "#e0e7ff", "#3730a3", 316, 82],
    ["Merengsa", "Iritasi kulit & mata", "#dbeafe", "#1e40af", 16, 122],
    ["Gas Bertekanan", "Silinder gas termampat", "#e0f2fe", "#075985", 166, 122],
    ["Bahaya Sekitar", "Logam berat akuatik", "#dcfce7", "#166534", 316, 122]
  ].map(([t, d, bg, fg, x, y]) =>
    `<rect x="${x}" y="${y}" width="138" height="33" rx="6" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 69}" y="${y + 14}" text-anchor="middle" font-size="8.6" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 69}" y="${y + 26}" text-anchor="middle" font-size="7.4" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sembilan simbol bahaya bahan kimia rasmi di makmal">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">9 Simbol Bahaya Bahan Kimia &amp; Peraturan Makmal</text>
    ${syms}
  </svg>`;
}

function k4B01UjianRadas() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat stesen radas Aktiviti 1.5 serta ujian gas oksigen, hidrogen dan bacaan meniskus buret">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">4 Stesen Radas (Aktiviti 1.5): Ujian Gas &amp; Pentitratan</text>
    <rect x="16" y="38" width="214" height="58" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="123" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Ujian Gas Oksigen (O2)</text>
    <text x="26" y="70" font-size="8" fill="#0f172a">Guna kayu uji BERBARA</text>
    <text x="26" y="84" font-size="8" font-weight="700" fill="#b45309">Hasil: Kayu uji berbara MENYALA semula</text>
    <rect x="240" y="38" width="214" height="58" rx="8" fill="#fee2e2" stroke="#ef4444"/>
    <text x="347" y="54" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">Ujian Gas Hidrogen (H2)</text>
    <text x="250" y="70" font-size="8" fill="#0f172a">Guna kayu uji MENYALA</text>
    <text x="250" y="84" font-size="8" font-weight="700" fill="#b91c1c">Hasil: Bunyi 'pop' terhasil</text>
    <rect x="16" y="104" width="214" height="56" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="123" y="120" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Pentitratan Jitu (Buret)</text>
    <text x="26" y="135" font-size="7.9" fill="#0f172a">Aras mata selari BAWAH meniskus</text>
    <text x="26" y="149" font-size="7.9" fill="#0f172a">Jubin putih di bawah &amp; kira purata</text>
    <rect x="240" y="104" width="214" height="56" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="347" y="120" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Stesen 1 &amp; 2 (Aktiviti 1.5)</text>
    <text x="250" y="135" font-size="7.9" fill="#0f172a">1. Penimbangan &amp; pemanasan pepejal</text>
    <text x="250" y="149" font-size="7.9" fill="#0f172a">2. Penurasan &amp; penyulingan campuran</text>
  </svg>`;
}

function k4B01SimpanKimia() {
  const rows = [
    ["1. Logam Reaktif (Li, Na, K)", "Simpan dalam minyak parafin (elak wap air & udara)", "#fef3c7", "#92400e"],
    ["2. Hidrokarbon & Pelarut Organik", "Tempat teduh, jauh daripada cahaya & sumber haba", "#ffedd5", "#9a3412"],
    ["3. Bahan Terurai Cahaya (Botol Gelap)", "HNO3 pekat, H2O2, AgNO3, cecair Br2 & cecair Cl2", "#e0e7ff", "#3730a3"],
    ["4. Bahan Mengakis (pH < 5 / > 9)", "Simpan dalam kabinet penyimpanan khas berkunci", "#fee2e2", "#991b1b"],
    ["5. Logam Berat & Bahan Toksik", "Bekas khas berlabel di bilik berkunci tanpa haba", "#f3e8ff", "#6b21a8"]
  ].map(([k, d, bg, fg], i) => {
    const y = 36 + i * 25;
    return `<rect x="16" y="${y}" width="438" height="21" rx="5" fill="${bg}" stroke="#cbd5e1"/>
      <text x="24" y="${y + 14}" font-size="8.2" font-weight="800" fill="${fg}">${k}:</text>
      <text x="220" y="${y + 14}" font-size="7.9" fill="#0f172a">${d}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima kategori penyimpanan bahan kimia di makmal mengikut sifatnya">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">5 Kaedah Penyimpanan Bahan Kimia (m.s. 14)</text>
    ${rows}
  </svg>`;
}

function k4B01PelupusanSisa() {
  const cats = [
    ["1. Hidrogen Peroksida", "Cair terus singki; pekat cair + Na2SO3", 16, 40, "#eff6ff", "#1e3a8a"],
    ["2. Sisa Pepejal", "Kaca, getah ke dalam bekas khas", 242, 40, "#f1f5f9", "#334155"],
    ["3. Pelarut & Hidrokarbon", "Simpan dalam bekas khas kaca/plastik", 16, 82, "#fffbeb", "#92400e"],
    ["4. Bahan pH <5 / >9", "Bekas khas bertutup & berlabel", 242, 82, "#fee2e2", "#991b1b"],
    ["5. Logam Berat & Toksik", "Beg plastik -> sejat kebuk wasap -> tong khas", 16, 124, "#f3e8ff", "#6b21a8"],
    ["6. Bahan Meruap", "Alkohol, NH3, Br2: tutup rapat jauh haba", 242, 124, "#ecfdf5", "#065f46"]
  ].map(([t, d, x, y, bg, fg]) =>
    `<rect x="${x}" y="${y}" width="212" height="35" rx="6" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 8}" y="${y + 14}" font-size="8.6" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 8}" y="${y + 27}" font-size="7.6" fill="#0f172a">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Enam kategori pelupusan sisa bahan kimia di makmal">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">6 Kategori Pelupusan Sisa Bahan Kimia (m.s. 15)</text>
    ${cats}
  </svg>`;
}

function k4B01TumpahanMerkuri() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan prosedur operasi standard tumpahan bahan kimia am dengan tumpahan merkuri">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">SOP Tumpahan Kimia Am vs Tumpahan Merkuri</text>
    <rect x="16" y="38" width="212" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Tumpahan Bahan Kimia Am</text>
    <text x="26" y="74" font-size="8.2" fill="#0f172a">1. Maklumkan guru / pembantu</text>
    <text x="26" y="91" font-size="8.2" fill="#0f172a">2. Jadikan kawasan larangan</text>
    <text x="26" y="108" font-size="8.2" font-weight="800" fill="#1d4ed8">3. Sekat rebakan dengan PASIR</text>
    <text x="26" y="125" font-size="8.2" fill="#0f172a">4. Kaut dan bersihkan tumpahan</text>
    <text x="26" y="142" font-size="8.2" fill="#0f172a">5. Lupus mengikut prosedur</text>
    <rect x="242" y="38" width="212" height="122" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="348" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Tumpahan Merkuri (Raksa)</text>
    <text x="252" y="74" font-size="8.2" fill="#0f172a">1. Maklumkan guru / pembantu</text>
    <text x="252" y="91" font-size="8.2" fill="#0f172a">2. Jadikan kawasan larangan</text>
    <text x="252" y="108" font-size="8.2" font-weight="800" fill="#b91c1c">3. Tabur SERBUK SULFUR</text>
    <text x="252" y="125" font-size="8.2" font-weight="800" fill="#b91c1c">4. Hubungi JABATAN BOMBA</text>
    <text x="252" y="144" font-size="7.6" fill="#7f1d1d">Keracunan: loya, muntah, sesak -> hospital</text>
  </svg>`;
}

export const DIAGRAMS_K4_B01 = {
  "k4-b01-sektor-kimia": k4B01SektorKimia,
  "k4-b01-kaedah-saintifik": k4B01KaedahSaintifik,
  "k4-b01-kerjaya-eksperimen": k4B01KerjayaEksperimen,
  "k4-b01-ppe-kebuk": k4B01PpeKebuk,
  "k4-b01-simbol-bahaya": k4B01SimbolBahaya,
  "k4-b01-ujian-radas": k4B01UjianRadas,
  "k4-b01-simpan-kimia": k4B01SimpanKimia,
  "k4-b01-pelupusan-sisa": k4B01PelupusanSisa,
  "k4-b01-tumpahan-merkuri": k4B01TumpahanMerkuri
};
