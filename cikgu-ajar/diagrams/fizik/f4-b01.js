function f4B01KuantitiAsas() {
  const rows = [
    ["Panjang (l)", "meter (m)", 16, 56],
    ["Jisim (m)", "kilogram (kg)", 16, 80],
    ["Masa (t)", "saat (s)", 16, 104],
    ["Suhu termodinamik (T)", "kelvin (K)", 16, 128],
    ["Arus elektrik (I)", "ampere (A)", 242, 56],
    ["Keamatan berluminositi (Iv)", "candela (cd)", 242, 80],
    ["Kuantiti bahan (n)", "mol (mol)", 242, 104]
  ].map(([q, u, x, y]) =>
    `<rect x="${x}" y="${y}" width="212" height="20" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
     <text x="${x + 8}" y="${y + 13}" font-size="8.5" font-weight="800" fill="#1e3a8a">${q}</text>
     <text x="${x + 204}" y="${y + 13}" text-anchor="end" font-size="8.5" font-weight="700" fill="#0f172a">${u}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tujuh kuantiti asas Sistem Antarabangsa Jadual 1.1 serta peranan metrologi SIRIM">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">7 Kuantiti Asas S.I. (Jadual 1.1) &amp; Metrologi SIRIM</text>
    <text x="235" y="38" text-anchor="middle" font-size="8.3" fill="#475569">Sistem Metrik gandaan 10 diselaraskan SIRIM berbanding unit Imperial (psi, kaki, inci)</text>
    ${rows}
    <rect x="242" y="128" width="212" height="28" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="348" y="140" text-anchor="middle" font-size="8" font-weight="800" fill="#92400e">Perangkap SPM:</text>
    <text x="348" y="151" text-anchor="middle" font-size="7.8" fill="#78350f">Jisim = kg (bukan g) | Suhu = K (bukan C)</text>
  </svg>`;
}

function f4B01TerbitanImbuhan() {
  const items = [
    ["Daya (F = ma)", "kg m s^-2 = N", "#fee2e2", "#991b1b", 16, 44],
    ["Tekanan (P = F/A)", "kg m^-1 s^-2 = Pa", "#fef3c7", "#92400e", 16, 72],
    ["Kerja/Tenaga (W = Fs)", "kg m^2 s^-2 = J", "#dcfce7", "#166534", 16, 100],
    ["Cas Elektrik (Q = It)", "A s = C", "#e0f2fe", "#075985", 16, 128]
  ].map(([k, u, bg, fg, x, y]) =>
    `<rect x="${x}" y="${y}" width="220" height="23" rx="5" fill="${bg}" stroke="#cbd5e1"/>
     <text x="${x + 8}" y="${y + 15}" font-size="8.4" font-weight="800" fill="${fg}">${k}</text>
     <text x="${x + 212}" y="${y + 15}" text-anchor="end" font-size="8" font-weight="700" fill="#0f172a">${u}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kuantiti terbitan Jadual 1.3 dalam unit asas S.I. serta imbuhan piawai">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">10 Kuantiti Terbitan (Jadual 1.3) &amp; Imbuhan Piawai</text>
    ${items}
    <rect x="246" y="44" width="208" height="107" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="350" y="61" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">Asas Lain &amp; Imbuhan S.I.</text>
    <text x="256" y="79" font-size="8" fill="#334155">Ketumpatan = m/V (kg m^-3)</text>
    <text x="256" y="94" font-size="8" fill="#334155">Halaju = s/t (m s^-1) | a = (v-u)/t</text>
    <text x="256" y="109" font-size="8" fill="#334155">Momentum p = mv (kg m s^-1)</text>
    <line x1="256" y1="118" x2="444" y2="118" stroke="#cbd5e1"/>
    <text x="350" y="132" text-anchor="middle" font-size="8" font-weight="700" fill="#7c2d12">G(10^9) M(10^6) k(10^3) c(10^-2)</text>
    <text x="350" y="144" text-anchor="middle" font-size="8" font-weight="700" fill="#7c2d12">m(10^-3) u(10^-6) n(10^-9) p(10^-12)</text>
  </svg>`;
}

function f4B01SkalarVektor() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbezaan kuantiti skalar dan kuantiti vektor mengikut Rajah 1.5 dan Jadual 1.4">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Kuantiti Skalar lwn Kuantiti Vektor (Rajah 1.5 &amp; Jadual 1.4)</text>
    <rect x="16" y="36" width="212" height="122" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">SKALAR (Magnitud Sahaja)</text>
    <text x="26" y="72" font-size="8.4" fill="#0f172a">Contoh: Jarak = 50 m (tiada arah)</text>
    <text x="26" y="92" font-size="8.2" fill="#334155">- Jarak, laju, masa, luas, isi padu</text>
    <text x="26" y="109" font-size="8.2" fill="#334155">- Jisim (kg): tetap di mana-mana</text>
    <text x="26" y="126" font-size="8.2" fill="#334155">- Ketumpatan, suhu, kerja, tenaga</text>
    <text x="26" y="145" font-size="8" font-weight="700" fill="#1d4ed8">Nilai berangka + unit sahaja</text>
    <rect x="242" y="36" width="212" height="122" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="348" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">VEKTOR (Magnitud + Arah)</text>
    <text x="252" y="72" font-size="8.4" fill="#0f172a">Contoh: Sesaran = 50 m ke arah pokok</text>
    <text x="252" y="92" font-size="8.2" fill="#334155">- Sesaran, halaju, pecutan</text>
    <text x="252" y="109" font-size="8.2" fill="#334155">- Daya, momentum, impuls</text>
    <text x="252" y="126" font-size="8.2" fill="#334155">- Berat (W = mg, unit N, arah ke bawah)</text>
    <text x="252" y="145" font-size="8" font-weight="700" fill="#047857">Tanda (+/-) mewakili arah berlawanan</text>
  </svg>`;
}

function f4B01EnamPolaGraf() {
  const g = [
    ["1. Berkadar terus", "M 42,66 L88,36", "y ∝ x (c = 0)", 18, 28],
    ["2. Tambah linear", "M 164,58 L210,36", "c > 0 (BUKAN terus)", 140, 28],
    ["3. Kurang linear", "M 286,36 L332,62", "Cerun negatif", 262, 28],
    ["4. Lengkung naik", "M 42,134 Q68,132 88,104", "y bertambah dgn x", 18, 96],
    ["5. Lengkung turun", "M 164,104 Q182,132 210,134", "y berkurang dgn x", 140, 96],
    ["6. Hiperbola 1/x", "M 290,104 Q296,128 332,132", "y ∝ 1/x (linear vs 1/x)", 262, 96]
  ].map(([t, d, s, x, y]) =>
    `<rect x="${x}" y="${y}" width="112" height="62" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
     <text x="${x + 56}" y="${y + 11}" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1e3a8a">${t}</text>
     <line x1="${x + 22}" y1="${y + 14}" x2="${x + 22}" y2="${y + 42}" stroke="#64748b"/>
     <line x1="${x + 22}" y1="${y + 42}" x2="${x + 76}" y2="${y + 42}" stroke="#64748b"/>
     <path d="${d}" fill="none" stroke="#dc2626" stroke-width="2"/>
     <text x="${x + 56}" y="${y + 55}" text-anchor="middle" font-size="7.2" font-weight="700" fill="#334155">${s}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Enam bentuk graf hubungan antara pemboleh ubah y dengan x dalam Rajah 1.8">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="19" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">6 Bentuk Graf Hubungan Pemboleh Ubah (Rajah 1.8)</text>
    ${g}
    <rect x="382" y="28" width="74" height="130" rx="7" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="419" y="50" text-anchor="middle" font-size="8.2" font-weight="800" fill="#991b1b">AMARAN</text>
    <text x="419" y="68" text-anchor="middle" font-size="7.4" fill="#334155">Jika c tidak</text>
    <text x="419" y="80" text-anchor="middle" font-size="7.4" fill="#334155">sifar, JANGAN</text>
    <text x="419" y="92" text-anchor="middle" font-size="7.4" fill="#334155">tulis berkadar</text>
    <text x="419" y="104" text-anchor="middle" font-size="7.4" fill="#334155">terus! Tulis</text>
    <text x="419" y="116" text-anchor="middle" font-size="7.4" font-weight="800" fill="#b91c1c">secara linear.</text>
  </svg>`;
}

function f4B01AnalisisGraf() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima analisis graf eksperimen termasuk segi tiga kecerunan besar, interpolasi dan ekstrapolasi">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">5 Analisis Graf Eksperimen (Rajah 1.9)</text>
    <line x1="40" y1="34" x2="40" y2="148" stroke="#334155" stroke-width="1.5"/>
    <line x1="34" y1="148" x2="225" y2="148" stroke="#334155" stroke-width="1.5"/>
    <line x1="40" y1="126" x2="68" y2="112" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
    <line x1="68" y1="112" x2="210" y2="42" stroke="#2563eb" stroke-width="2.5"/>
    <polygon points="86,103 190,103 190,52" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-dasharray="3 2"/>
    <circle cx="86" cy="103" r="3" fill="#dc2626"/>
    <circle cx="190" cy="52" r="3" fill="#dc2626"/>
    <text x="140" y="116" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1e3a8a">Segi Tiga &gt;= 50%</text>
    <text x="64" y="138" font-size="7.5" font-weight="700" fill="#b45309">Ekstrapolasi (c)</text>
    <text x="135" y="66" font-size="7.5" font-weight="700" fill="#047857">Interpolasi</text>
    <rect x="240" y="34" width="214" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="250" y="51" font-size="8.4" font-weight="800" fill="#1e3a8a">1. Nyatakan hubungan tepat</text>
    <text x="250" y="70" font-size="8.4" font-weight="800" fill="#1e3a8a">2. Kecerunan m = (y2-y1)/(x2-x1)</text>
    <text x="258" y="83" font-size="7.6" fill="#475569">Ambil titik DI ATAS garis lurus</text>
    <text x="250" y="102" font-size="8.4" font-weight="800" fill="#1e3a8a">3. Luas bawah graf (F-x = Kerja)</text>
    <text x="250" y="121" font-size="8.4" font-weight="800" fill="#1e3a8a">4. Interpolasi: baca DALAM julat</text>
    <text x="250" y="140" font-size="8.4" font-weight="800" fill="#b45309">5. Ekstrapolasi: luar julat (pintasan-y)</text>
  </svg>`;
}

function f4B01LuasBawahGraf() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf Daya melawan pemanjangan spring untuk kerja dan transformasi hiperbola kepada garis lurus">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Luas Di Bawah Graf F-x &amp; Meluruskan Hiperbola</text>
    <rect x="16" y="32" width="214" height="128" rx="8" fill="#f0fdf4" stroke="#22c55e"/>
    <text x="123" y="48" text-anchor="middle" font-size="9.2" font-weight="800" fill="#166534">Graf Daya F lwn Pemanjangan x</text>
    <line x1="48" y1="60" x2="48" y2="128" stroke="#334155" stroke-width="1.5"/>
    <line x1="48" y1="128" x2="188" y2="128" stroke="#334155" stroke-width="1.5"/>
    <polygon points="48,128 168,128 168,68" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
    <text x="124" y="114" text-anchor="middle" font-size="8.5" font-weight="800" fill="#14532d">Luas = W = 1/2 F x</text>
    <text x="123" y="149" text-anchor="middle" font-size="8" fill="#334155">Kerja spring = luas segi tiga bawah graf</text>
    <rect x="240" y="32" width="214" height="128" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="347" y="48" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">Transformasi Hiperbola y ∝ 1/x</text>
    <path d="M 262,64 Q 270,114 316,120" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="292" y="135" text-anchor="middle" font-size="7.8" fill="#991b1b">Plot y vs x</text>
    <text x="338" y="96" font-size="11" font-weight="800" fill="#1e3a8a">-></text>
    <line x1="364" y1="120" x2="424" y2="64" stroke="#16a34a" stroke-width="2.2"/>
    <text x="394" y="135" text-anchor="middle" font-size="7.8" font-weight="800" fill="#166534">Plot y vs 1/x</text>
    <text x="347" y="150" text-anchor="middle" font-size="7.8" fill="#334155">Garis lurus melalui asalan (0,0)</text>
  </svg>`;
}

function f4B01RadasBandul() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Susunan radas Eksperimen 1.1 Bandul Ringkas dengan papan lapis, pengapit-G dan satu ayunan lengkap">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Eksperimen 1.1: Susunan Radas Bandul Ringkas</text>
    <line x1="40" y1="152" x2="180" y2="152" stroke="#334155" stroke-width="3"/>
    <line x1="56" y1="34" x2="56" y2="152" stroke="#475569" stroke-width="4"/>
    <line x1="56" y1="42" x2="146" y2="42" stroke="#475569" stroke-width="3"/>
    <rect x="132" y="34" width="18" height="16" rx="2" fill="#f59e0b" stroke="#92400e"/>
    <line x1="141" y1="50" x2="141" y2="124" stroke="#1e293b" stroke-width="1.5"/>
    <line x1="141" y1="50" x2="108" y2="118" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <line x1="141" y1="50" x2="174" y2="118" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <circle cx="108" cy="118" r="8" fill="#cbd5e1" stroke="#64748b"/>
    <circle cx="141" cy="124" r="9" fill="#2563eb" stroke="#1e3a8a"/>
    <circle cx="174" cy="118" r="8" fill="#cbd5e1" stroke="#64748b"/>
    <text x="98" y="136" font-size="8.5" font-weight="800" fill="#1e3a8a">A</text>
    <text x="141" y="143" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">B</text>
    <text x="176" y="136" font-size="8.5" font-weight="800" fill="#1e3a8a">C</text>
    <text x="155" y="42" font-size="7.6" font-weight="700" fill="#92400e">2 papan lapis + pengapit-G</text>
    <rect x="242" y="34" width="212" height="124" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="252" y="52" font-size="8.6" font-weight="800" fill="#1e3a8a">Pemboleh Ubah &amp; Langkah Jitu:</text>
    <text x="252" y="69" font-size="8" fill="#0f172a">PM: Panjang benang l (20 - 70 cm)</text>
    <text x="252" y="84" font-size="8" fill="#0f172a">PB: Tempoh T dan T^2</text>
    <text x="252" y="99" font-size="8" fill="#0f172a">PMa: Jisim ladung, sudut &lt; 10 darjah</text>
    <text x="252" y="116" font-size="8" font-weight="700" fill="#065f46">1 ayunan lengkap: A -> B -> C -> B -> A</text>
    <text x="252" y="132" font-size="8" font-weight="700" fill="#b91c1c">Ukur 20 ayunan (t1, t2); T = t_purata/20</text>
    <text x="252" y="148" font-size="7.7" fill="#334155">Papan lapis: pegang benang di titik tetap</text>
  </svg>`;
}

function f4B01GrafT2L() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Graf T kuasa dua melawan panjang bandul l bagi mengira pecutan graviti g">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Graf T^2 melawan l &amp; Pengiraan Pecutan Graviti (g)</text>
    <line x1="56" y1="36" x2="56" y2="144" stroke="#334155" stroke-width="1.5"/>
    <line x1="56" y1="144" x2="210" y2="144" stroke="#334155" stroke-width="1.5"/>
    <line x1="56" y1="144" x2="196" y2="44" stroke="#dc2626" stroke-width="2.5"/>
    <text x="34" y="46" font-size="9" font-weight="800" fill="#0f172a">T^2</text>
    <text x="200" y="158" font-size="9" font-weight="800" fill="#0f172a">l (m)</text>
    <text x="130" y="76" font-size="8.2" font-weight="800" fill="#991b1b">m = 4 pi^2 / g</text>
    <rect x="232" y="36" width="222" height="120" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="343" y="55" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Rumus Bandul Ringkas</text>
    <text x="343" y="76" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">T = 2 pi punca(l / g)</text>
    <text x="343" y="96" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">T^2 = (4 pi^2 / g) . l</text>
    <line x1="244" y1="106" x2="442" y2="106" stroke="#cbd5e1"/>
    <text x="343" y="124" text-anchor="middle" font-size="8.2" fill="#334155">T^2 berkadar terus dengan l</text>
    <text x="343" y="140" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b91c1c">g = 4 pi^2 / kecerunan m (~9.81 m s^-2)</text>
  </svg>`;
}

function f4B01RalatAmali() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kawalan ralat paralaks dan ralat rawak masa tindak balas manusia dalam Eksperimen 1.1">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Kawalan Ralat Amali Fizik (Kertas 3 SPM)</text>
    <rect x="16" y="36" width="212" height="122" rx="9" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="122" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Ralat Paralaks (Pembaris)</text>
    <text x="26" y="75" font-size="8.2" fill="#0f172a">Punca: Kedudukan mata serong</text>
    <text x="26" y="93" font-size="8.2" fill="#0f172a">semasa melaraskan panjang l.</text>
    <rect x="26" y="106" width="192" height="42" rx="6" fill="#fff"/>
    <text x="122" y="123" text-anchor="middle" font-size="8" font-weight="800" fill="#b45309">Cara Mengatasi:</text>
    <text x="122" y="138" text-anchor="middle" font-size="7.8" fill="#334155">Mata berserenjang dengan skala pembaris</text>
    <rect x="242" y="36" width="212" height="122" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="348" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">Ralat Rawak (Jam Randik)</text>
    <text x="252" y="75" font-size="8.2" fill="#0f172a">Punca: Masa tindak balas manusia</text>
    <text x="252" y="93" font-size="8.2" fill="#0f172a">ketika mula &amp; henti jam randik.</text>
    <rect x="252" y="106" width="192" height="42" rx="6" fill="#fff"/>
    <text x="348" y="123" text-anchor="middle" font-size="8" font-weight="800" fill="#047857">Cara Mengatasi:</text>
    <text x="348" y="138" text-anchor="middle" font-size="7.8" fill="#334155">Ukur 20 ayunan &amp; ulang t1, t2 (purata)</text>
  </svg>`;
}

export const DIAGRAMS_F4_B01 = {
  "f4-b01-kuantiti-asas": f4B01KuantitiAsas,
  "f4-b01-terbitan-imbuhan": f4B01TerbitanImbuhan,
  "f4-b01-skalar-vektor": f4B01SkalarVektor,
  "f4-b01-enam-pola-graf": f4B01EnamPolaGraf,
  "f4-b01-analisis-graf": f4B01AnalisisGraf,
  "f4-b01-luas-bawah-graf": f4B01LuasBawahGraf,
  "f4-b01-radas-bandul": f4B01RadasBandul,
  "f4-b01-graf-t2-l": f4B01GrafT2L,
  "f4-b01-ralat-amali": f4B01RalatAmali
};
