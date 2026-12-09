function k4B04SejarahJadual() {
  const pioneers = [
    ["1. Lavoisier", "4 kumpulan (silap masuk cahaya & haba)", 16, 40, "#fee2e2", "#991b1b"],
    ["2. Dobereiner", "Triad 3 unsur: Ca-Sr-Ba, Cl-Br-I", 242, 40, "#fef3c7", "#92400e"],
    ["3. Newlands", "Hukum Oktaf (hanya 17 unsur pertama)", 16, 76, "#ecfdf5", "#065f46"],
    ["4. Lothar Meyer", "Graf isi padu atom lwn jisim atom", 242, 76, "#e0f2fe", "#075985"],
    ["5. Mendeleev", "Lajur menegak + ruang kosong ramalan", 16, 112, "#f3e8ff", "#6b21a8"],
    ["6. Henry Moseley", "Sinar-X: tertib menaik nombor proton", 242, 112, "#dbeafe", "#1e3a8a"]
  ].map(([t, d, x, y, bg, fg]) =>
    `<rect x="${x}" y="${y}" width="212" height="30" rx="6" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 8}" y="${y + 13}" font-size="8.4" font-weight="800" fill="${fg}">${t}</text>
     <text x="${x + 8}" y="${y + 24}" font-size="7.5" fill="#0f172a">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Enam perintis perkembangan Jadual Berkala Unsur dari Lavoisier hingga Henry Moseley">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Sejarah Jadual Berkala: Lavoisier hingga Moseley</text>
    ${pioneers}
    <rect x="16" y="147" width="438" height="18" rx="4" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="159" text-anchor="middle" font-size="7.9" font-weight="700" fill="#1e3a8a">4 unsur diramal Moseley: Teknetium (Tc), Prometium (Pm), Hafnium (Hf), Renium (Re)</text>
  </svg>`;
}

function k4B04KumpulanKala() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Penentuan kumpulan dan kala daripada susunan elektron termasuk kes khas helium">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Penentuan Kumpulan (1-18) &amp; Kala (1-7) (Jadual 4.1)</text>
    <rect x="16" y="38" width="212" height="84" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="#1e3a8a">Kumpulan (Lajur Menegak)</text>
    <text x="26" y="73" font-size="8" fill="#0f172a">1 atau 2 e- valens -&gt; Kumpulan 1 atau 2</text>
    <text x="26" y="89" font-size="8" font-weight="700" fill="#1d4ed8">3 hingga 8 e- valens -&gt; (e- valens + 10)</text>
    <text x="26" y="106" font-size="7.8" fill="#334155">Cth: Cl (2.8.7) = 7+10 = Kump. 17</text>
    <rect x="242" y="38" width="212" height="84" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="348" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="#065f46">Kala (Baris Mengufuk)</text>
    <text x="252" y="73" font-size="8" fill="#0f172a">Ditentukan oleh bil. petala berisi e-</text>
    <text x="252" y="89" font-size="8" font-weight="700" fill="#047857">Cth: Li (2.1) = 2 petala -&gt; Kala 2</text>
    <text x="252" y="106" font-size="7.8" fill="#334155">Br (2.8.18.7) = 4 petala -&gt; Kala 4</text>
    <rect x="16" y="128" width="438" height="32" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="235" y="142" text-anchor="middle" font-size="8.4" font-weight="800" fill="#92400e">KES KHAS HELIUM (He, Z = 2): Susunan elektron = 2 (Duplet penuh)</text>
    <text x="235" y="154" text-anchor="middle" font-size="7.9" fill="#0f172a">Diletakkan di KUMPULAN 18 (Gas Adi), Kala 1 — BUKAN Kumpulan 2!</text>
  </svg>`;
}

function k4B04Kumpulan18() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sifat lengai monoatom gas adi Kumpulan 18, trend sifat fizik dan enam kegunaan harian">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Kumpulan 18 (Gas Adi): Lengai, Monoatom &amp; Kegunaan</text>
    <rect x="16" y="38" width="212" height="122" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="122" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="#5b21b6">Sifat Lengai &amp; Trend Ke Bawah</text>
    <text x="26" y="72" font-size="7.9" fill="#0f172a">He (2): duplet; Ne..Rn (8 valens): oktet</text>
    <text x="26" y="87" font-size="7.9" fill="#0f172a">Tak derma/terima/kongsi -&gt; MONOATOM</text>
    <text x="26" y="104" font-size="7.9" font-weight="700" fill="#6b21a8">Menuruni Kumpulan 18 (He -&gt; Rn):</text>
    <text x="26" y="119" font-size="7.8" fill="#334155">Jejari &amp; saiz atom bertambah</text>
    <text x="26" y="133" font-size="7.8" fill="#334155">Daya tarikan antara atom menguat</text>
    <text x="26" y="148" font-size="7.8" font-weight="700" fill="#dc2626">TL, TD &amp; ketumpatan BERTAMBAH</text>
    <rect x="242" y="38" width="212" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="348" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="#1e3a8a">6 Kegunaan Harian (Rajah 4.5)</text>
    <text x="252" y="73" font-size="7.9" fill="#0f172a">He: Belon kaji cuaca &amp; tangki selam</text>
    <text x="252" y="88" font-size="7.9" fill="#0f172a">Ne: Lampu papan iklan berwarna</text>
    <text x="252" y="103" font-size="7.9" fill="#0f172a">Ar: Mentol elektrik &amp; kerja mengimpal</text>
    <text x="252" y="118" font-size="7.9" fill="#0f172a">Kr: Kilat kamera &amp; laser retina mata</text>
    <text x="252" y="133" font-size="7.9" fill="#0f172a">Xe: Lampu rumah api &amp; ubat bius</text>
    <text x="252" y="148" font-size="7.9" fill="#0f172a">Rn: Rawatan kanser terkawal</text>
  </svg>`;
}

function k4B04Kumpulan1() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Sifat fizik dan punca kenaikan kereaktifan logam alkali menuruni Kumpulan 1">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Kumpulan 1 (Logam Alkali): Trend Fizik &amp; Kereaktifan</text>
    <rect x="16" y="38" width="212" height="122" rx="8" fill="#fef2f2" stroke="#dc2626"/>
    <text x="122" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="#991b1b">Sifat &amp; Trend Fizik (Li -&gt; K)</text>
    <text x="26" y="73" font-size="7.9" fill="#0f172a">Logam lembut, kelabu berkilat, ringan</text>
    <text x="26" y="89" font-size="7.9" fill="#0f172a">Saiz atom naik: Li 0.133 -&gt; K 0.203 nm</text>
    <text x="26" y="105" font-size="7.9" font-weight="700" fill="#b91c1c">Ikatan logam semakin LEMAH</text>
    <text x="26" y="121" font-size="7.9" font-weight="700" fill="#b91c1c">TL &amp; TD MENURUN (Li 186 -&gt; K 64 C)</text>
    <text x="26" y="143" font-size="7.7" fill="#334155">Guna: Bateri Li, lampu Na, baja KNO3</text>
    <rect x="242" y="38" width="212" height="122" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="348" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="#065f46">Kereaktifan NAIK (Li &lt; Na &lt; K)</text>
    <text x="252" y="73" font-size="7.9" fill="#0f172a">1. Bil. petala berisi elektron bertambah</text>
    <text x="252" y="89" font-size="7.9" fill="#0f172a">2. Saiz (jejari) atom semakin besar</text>
    <text x="252" y="105" font-size="7.9" fill="#0f172a">3. Elektron valens jauh dari nukleus</text>
    <text x="252" y="121" font-size="7.9" fill="#0f172a">4. Tarikan nukleus semakin lemah</text>
    <text x="252" y="143" font-size="7.9" font-weight="800" fill="#047857">5. Lebih mudah DERMA 1 e- valens</text>
  </svg>`;
}

function k4B04Eksperimen41() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Persamaan tindak balas Eksperimen 4.1 Kumpulan 1 dan tindak balas halogen Kumpulan 17">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Tindak Balas Kumpulan 1 (Eksp. 4.1) &amp; Kumpulan 17</text>
    <rect x="16" y="38" width="212" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="#1e3a8a">Kumpulan 1: M -&gt; M+ + e-</text>
    <text x="26" y="74" font-size="7.9" font-weight="700" fill="#0f172a">Dengan Air (litmus merah -&gt; biru):</text>
    <text x="26" y="88" font-size="7.8" fill="#1d4ed8">2Li + 2H2O -&gt; 2LiOH + H2</text>
    <text x="26" y="106" font-size="7.9" font-weight="700" fill="#0f172a">Dengan Oksigen (pekali 4!):</text>
    <text x="26" y="120" font-size="7.8" fill="#1d4ed8">4Li + O2 -&gt; 2Li2O (larut air -&gt; LiOH)</text>
    <text x="26" y="138" font-size="7.9" font-weight="700" fill="#0f172a">Dengan Klorin:</text>
    <text x="26" y="152" font-size="7.8" fill="#1d4ed8">2Na + Cl2 -&gt; 2NaCl (pepejal putih)</text>
    <rect x="242" y="38" width="212" height="122" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="348" y="55" text-anchor="middle" font-size="9.3" font-weight="800" fill="#92400e">Kumpulan 17: X + e- -&gt; X-</text>
    <text x="252" y="74" font-size="7.9" font-weight="700" fill="#0f172a">Dengan Air (larutan berasid):</text>
    <text x="252" y="88" font-size="7.8" fill="#b45309">Cl2 + H2O &lt;=&gt; HCl + HOCl</text>
    <text x="252" y="106" font-size="7.9" font-weight="700" fill="#0f172a">Dengan Besi Panas (kebuk wasap):</text>
    <text x="252" y="120" font-size="7.8" fill="#b45309">2Fe + 3Br2 -&gt; 2FeBr3 (pepejal perang)</text>
    <text x="252" y="138" font-size="7.9" font-weight="700" fill="#0f172a">Dengan Alkali NaOH:</text>
    <text x="252" y="152" font-size="7.8" fill="#b45309">I2 + 2NaOH -&gt; NaI + NaOI + H2O</text>
  </svg>`;
}

function k4B04Kump1VsKump17() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan arah trend takat lebur, takat didih dan kereaktifan antara Kumpulan 1 dengan Kumpulan 17">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Trend Berlawanan: Kumpulan 1 vs Kumpulan 17</text>
    <rect x="16" y="38" width="212" height="122" rx="8" fill="#fee2e2" stroke="#ef4444"/>
    <text x="122" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="#991b1b">Menuruni Kumpulan 1 (Li -&gt; Cs)</text>
    <text x="26" y="75" font-size="8.2" font-weight="700" fill="#dc2626">Takat Lebur &amp; Didih: MENURUN</text>
    <text x="26" y="90" font-size="7.7" fill="#334155">Kerana ikatan logam semakin lemah</text>
    <text x="26" y="112" font-size="8.2" font-weight="700" fill="#15803d">Kereaktifan: BERTAMBAH</text>
    <text x="26" y="127" font-size="7.7" fill="#334155">Elektron valens jauh, mudah diderma</text>
    <text x="26" y="148" font-size="7.8" font-weight="700" fill="#991b1b">Kecergasan: Li &lt; Na &lt; K (ungu)</text>
    <rect x="242" y="38" width="212" height="122" rx="8" fill="#f3e8ff" stroke="#8b5cf6"/>
    <text x="348" y="55" text-anchor="middle" font-size="9.4" font-weight="800" fill="#5b21b6">Menuruni Kumpulan 17 (Cl -&gt; I)</text>
    <text x="252" y="75" font-size="8.2" font-weight="700" fill="#15803d">Takat Lebur &amp; Didih: BERTAMBAH</text>
    <text x="252" y="90" font-size="7.7" fill="#334155">Daya tarikan antara molekul menguat</text>
    <text x="252" y="112" font-size="8.2" font-weight="700" fill="#dc2626">Kereaktifan: BERKURANG</text>
    <text x="252" y="127" font-size="7.7" fill="#334155">Petala valens jauh, sukar tarik 1 e-</text>
    <text x="252" y="148" font-size="7.7" font-weight="700" fill="#5b21b6">Cl2 kuning-hijau | Br2 perang | I2 hitam-ungu</text>
  </svg>`;
}

function k4B04TrendKala3() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Trend sifat fizik unsur Kala 3 dari natrium hingga argon termasuk pengecualian keelektronegatifan argon">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Trend Merentasi Kala 3 (Na -&gt; Ar, Jadual 4.7)</text>
    <rect x="16" y="38" width="438" height="36" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="235" y="53" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Na (2.8.1) -&gt; Mg -&gt; Al -&gt; Si (Metaloid) -&gt; P -&gt; S -&gt; Cl -&gt; Ar (2.8.8)</text>
    <text x="235" y="67" text-anchor="middle" font-size="7.9" fill="#334155">Bilangan petala TETAP 3, tetapi proton (+11 ke +18) meningkatkan cas positif nukleus</text>
    <rect x="16" y="82" width="212" height="78" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="122" y="99" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Jejari Atom BERKURANG</text>
    <text x="26" y="116" font-size="8" fill="#0f172a">Na 0.186 nm -&gt; Cl 0.100 -&gt; Ar 0.094 nm</text>
    <text x="26" y="132" font-size="7.8" fill="#334155">Tarikan nukleus terhadap 3 petala</text>
    <text x="26" y="145" font-size="7.8" fill="#334155">semakin kuat menarik elektron ke dalam</text>
    <rect x="242" y="82" width="212" height="78" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="348" y="99" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Keelektronegatifan MENINGKAT</text>
    <text x="252" y="116" font-size="8" fill="#0f172a">Na 0.9 -&gt; Si 1.8 -&gt; Cl 3.0</text>
    <text x="252" y="133" font-size="7.9" font-weight="800" fill="#dc2626">AWAS: Argon TIADA nilai</text>
    <text x="252" y="146" font-size="7.7" fill="#78350f">kerana petala valens oktet sudah penuh!</text>
  </svg>`;
}

function k4B04OksidaKala3() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Eksperimen 4.2 perubahan sifat oksida Kala 3 daripada bes kepada amfoterik kepada asid serta semikonduktor silikon">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Eksperimen 4.2: Sifat Oksida Kala 3 &amp; Metaloid Si</text>
    <rect x="16" y="38" width="136" height="78" rx="7" fill="#dbeafe" stroke="#2563eb"/>
    <text x="84" y="55" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Oksida Bes</text>
    <text x="84" y="70" text-anchor="middle" font-size="8" font-weight="700" fill="#0f172a">Na2O, MgO</text>
    <text x="84" y="86" text-anchor="middle" font-size="7.5" fill="#334155">Larut dlm ASID sahaja</text>
    <text x="84" y="101" text-anchor="middle" font-size="7.3" fill="#1d4ed8">MgO+2HNO3-&gt;Mg(NO3)2+H2O</text>
    <rect x="167" y="38" width="136" height="78" rx="7" fill="#f3e8ff" stroke="#8b5cf6" stroke-width="1.8"/>
    <text x="235" y="55" text-anchor="middle" font-size="9" font-weight="800" fill="#5b21b6">Oksida Amfoterik</text>
    <text x="235" y="70" text-anchor="middle" font-size="8" font-weight="700" fill="#0f172a">Al2O3 (Aluminium)</text>
    <text x="235" y="86" text-anchor="middle" font-size="7.5" fill="#334155">Larut ASID &amp; ALKALI</text>
    <text x="235" y="101" text-anchor="middle" font-size="7.3" fill="#6b21a8">Al2O3+2NaOH-&gt;2NaAlO2+H2O</text>
    <rect x="318" y="38" width="136" height="78" rx="7" fill="#fee2e2" stroke="#dc2626"/>
    <text x="386" y="55" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">Oksida Asid</text>
    <text x="386" y="70" text-anchor="middle" font-size="8" font-weight="700" fill="#0f172a">SiO2, P4O10, SO2</text>
    <text x="386" y="86" text-anchor="middle" font-size="7.5" fill="#334155">Larut ALKALI sahaja</text>
    <text x="386" y="101" text-anchor="middle" font-size="7.3" fill="#b91c1c">SiO2+2NaOH-&gt;Na2SiO3+H2O</text>
    <rect x="16" y="124" width="438" height="36" rx="7" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="139" text-anchor="middle" font-size="8.4" font-weight="800" fill="#065f46">Metaloid / Separa Logam: Silikon (Si) &amp; Germanium (Ge)</text>
    <text x="235" y="152" text-anchor="middle" font-size="7.8" fill="#0f172a">Konduktor baik pada suhu tinggi -&gt; Semikonduktor mikrocip komputer &amp; telefon</text>
  </svg>`;
}

function k4B04UnsurPeralihan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat ciri istimewa unsur peralihan Kumpulan 3 hingga 12 termasuk warna ion dan mangkin industri">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Unsur Peralihan (Kump. 3-12): 4 Ciri Istimewa &amp; HOSP</text>
    <rect x="16" y="38" width="212" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="55" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">Warna Ion &amp; Ciri Istimewa</text>
    <text x="26" y="72" font-size="7.9" font-weight="700" fill="#15803d">Fe2+ Hijau | Cr3+ Hijau</text>
    <text x="26" y="87" font-size="7.9" font-weight="700" fill="#b45309">Fe3+ Perang | Cr2O7^2- Jingga</text>
    <text x="26" y="102" font-size="7.9" font-weight="700" fill="#1d4ed8">Cu2+ Biru | MnO4- Ungu | Mn2+ Pink</text>
    <text x="26" y="120" font-size="7.8" fill="#0f172a">No. pengoksidaan pelbagai: Fe(+2,+3)</text>
    <text x="26" y="135" font-size="7.8" fill="#0f172a">Ion kompleks: [Cu(NH3)4]2+</text>
    <text x="26" y="150" font-size="7.8" fill="#0f172a">Aloi Nitinol (Ni + Ti) ingat bentuk</text>
    <rect x="242" y="38" width="212" height="122" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="348" y="55" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">4 Mangkin Industri (HOSP)</text>
    <text x="252" y="74" font-size="8" fill="#0f172a">H - Haber: Ferum (Fe) -&gt; NH3</text>
    <text x="252" y="92" font-size="8" fill="#0f172a">O - Ostwald: Platinum (Pt) -&gt; HNO3</text>
    <text x="252" y="110" font-size="8" fill="#0f172a">S - Sentuh: V2O5 -&gt; Asid sulfurik</text>
    <text x="252" y="128" font-size="8" fill="#0f172a">P - Penghidrogenan: Ni/Pt -&gt; Marjerin</text>
    <text x="252" y="148" font-size="7.6" font-weight="700" fill="#b45309">Permata: Delima(Cr), Nilam(Fe,Ti)</text>
  </svg>`;
}

export const DIAGRAMS_K4_B04 = {
  "k4-b04-sejarah-jadual": k4B04SejarahJadual,
  "k4-b04-kumpulan-kala": k4B04KumpulanKala,
  "k4-b04-kumpulan-18": k4B04Kumpulan18,
  "k4-b04-kumpulan-1": k4B04Kumpulan1,
  "k4-b04-eksperimen-41": k4B04Eksperimen41,
  "k4-b04-kump1-vs-kump17": k4B04Kump1VsKump17,
  "k4-b04-trend-kala3": k4B04TrendKala3,
  "k4-b04-oksida-kala3": k4B04OksidaKala3,
  "k4-b04-unsur-peralihan": k4B04UnsurPeralihan
};
