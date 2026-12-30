function s5B09LimaOrbit() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Lima jenis orbit satelit mengelilingi Bumi iaitu LEO, MEO, HEO, GSO dan GEO">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#0f172a" stroke="#334155"/>
    <text x="235" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#c7d2fe">Lima Kelas Orbit Satelit Mengelilingi Bumi (Rajah 9.1-9.2)</text>
    <circle cx="114" cy="96" r="16" fill="#2563eb" stroke="#93c5fd" stroke-width="2"/>
    <text x="114" y="99" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff">Bumi</text>
    <circle cx="114" cy="96" r="28" fill="none" stroke="#34d399" stroke-width="1.8"/>
    <ellipse cx="114" cy="96" rx="46" ry="38" fill="none" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 2"/>
    <circle cx="114" cy="96" r="64" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
    <ellipse cx="114" cy="96" rx="64" ry="50" transform="rotate(-24 114 96)" fill="none" stroke="#a78bfa" stroke-width="1.4" stroke-dasharray="3 2"/>
    <ellipse cx="144" cy="96" rx="82" ry="30" fill="none" stroke="#f87171" stroke-width="1.4"/>
    <text x="114" y="65" text-anchor="middle" font-size="7" font-weight="800" fill="#34d399">LEO</text>
    <text x="155" y="72" text-anchor="middle" font-size="7" font-weight="800" fill="#fbbf24">MEO</text>
    <text x="114" y="38" text-anchor="middle" font-size="7" font-weight="800" fill="#38bdf8">GEO</text>
    <text x="216" y="98" text-anchor="middle" font-size="7" font-weight="800" fill="#f87171">HEO</text>
    <rect x="236" y="32" width="220" height="130" rx="9" fill="#1e293b" stroke="#475569"/>
    <text x="246" y="50" font-size="8" font-weight="800" fill="#34d399">1. LEO (180-2 000 km): ISS, RazakSAT</text>
    <text x="246" y="71" font-size="8" font-weight="800" fill="#fbbf24">2. MEO (2 000-35 780 km): GPS (elips)</text>
    <text x="246" y="92" font-size="8" font-weight="800" fill="#f87171">3. HEO (&gt;= 35 780 km): Elips memanjang</text>
    <text x="246" y="113" font-size="8" font-weight="800" fill="#c4b5fd">4. GSO (35 786 km, 24j): Satah condong</text>
    <text x="246" y="134" font-size="8" font-weight="800" fill="#38bdf8">5. GEO (35 786 km, 24j): MEASAT (bulat)</text>
    <text x="246" y="153" font-size="7.5" fill="#cbd5e1">GEO di khatulistiwa; kelihatan pegun</text>
  </svg>`;
}

function s5B09ApogiPerigiHalaju() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kedudukan apogi paling jauh dan perigi paling dekat dalam orbit elips serta hubungan ketinggian dengan halaju satelit">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#0f172a" stroke="#334155"/>
    <text x="235" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#fde047">Apogi, Perigi &amp; Hubungan Ketinggian dengan Halaju</text>
    <ellipse cx="144" cy="94" rx="108" ry="48" fill="none" stroke="#38bdf8" stroke-width="2"/>
    <circle cx="82" cy="94" r="18" fill="#2563eb" stroke="#93c5fd" stroke-width="2"/>
    <text x="82" y="97" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">Bumi</text>
    <circle cx="36" cy="94" r="5" fill="#34d399"/>
    <text x="36" y="116" text-anchor="middle" font-size="8" font-weight="800" fill="#34d399">Perigi</text>
    <text x="36" y="128" text-anchor="middle" font-size="7.2" fill="#6ee7b7">Laju MAKS</text>
    <circle cx="252" cy="94" r="5" fill="#f87171"/>
    <text x="246" y="116" text-anchor="middle" font-size="8" font-weight="800" fill="#f87171">Apogi</text>
    <text x="246" y="128" text-anchor="middle" font-size="7.2" fill="#fca5a5">Laju MIN</text>
    <text x="144" y="156" text-anchor="middle" font-size="7.8" fill="#cbd5e1">Bumi di fokus dekat Perigi (bukan tengah elips)</text>
    <rect x="274" y="34" width="182" height="126" rx="9" fill="#1e293b" stroke="#475569"/>
    <text x="365" y="52" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fde047">Ketinggian vs Halaju</text>
    <text x="284" y="72" font-size="7.8" fill="#e2e8f0">Semakin TINGGI orbit,</text>
    <text x="284" y="85" font-size="7.8" font-weight="700" fill="#38bdf8">semakin RENDAH halaju</text>
    <text x="284" y="98" font-size="7.6" fill="#cbd5e1">(graviti semakin lemah).</text>
    <text x="284" y="118" font-size="7.6" fill="#fca5a5">Terlalu perlahan: jatuh &amp;</text>
    <text x="284" y="130" font-size="7.6" fill="#fca5a5">terbakar di atmosfera.</text>
    <text x="284" y="147" font-size="7.6" fill="#fbbf24">Terlalu laju: terlepas keluar.</text>
  </svg>`;
}

function s5B09PindahHohmann() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Orbit Pindah Hohmann berbentuk separuh elips dengan dua nyalaan enjin dan perbandingan ELV serta RLV">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#0f172a" stroke="#334155"/>
    <text x="235" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#7dd3fc">Orbit Pindah Hohmann &amp; Kenderaan Pelancar ELV vs RLV</text>
    <circle cx="116" cy="96" r="14" fill="#2563eb" stroke="#93c5fd" stroke-width="1.8"/>
    <circle cx="116" cy="96" r="30" fill="none" stroke="#34d399" stroke-width="1.6"/>
    <circle cx="116" cy="96" r="62" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
    <path d="M86,96 A46,42 0 0 1 178,96" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="5 3"/>
    <circle cx="86" cy="96" r="4" fill="#ef4444"/>
    <text x="64" y="90" text-anchor="middle" font-size="7.2" font-weight="800" fill="#fca5a5">Nyalaan 1</text>
    <circle cx="178" cy="96" r="4" fill="#ef4444"/>
    <text x="202" y="90" text-anchor="middle" font-size="7.2" font-weight="800" fill="#fca5a5">Nyalaan 2</text>
    <text x="116" y="146" text-anchor="middle" font-size="7.6" font-weight="700" fill="#fbbf24">Elips Pindah Hohmann</text>
    <text x="116" y="159" text-anchor="middle" font-size="7.3" fill="#cbd5e1">(Jimat bahan api ke orbit tinggi)</text>
    <rect x="234" y="34" width="222" height="126" rx="9" fill="#1e293b" stroke="#475569"/>
    <text x="345" y="51" text-anchor="middle" font-size="8.8" font-weight="800" fill="#c7d2fe">ELV vs RLV (Pelancar)</text>
    <text x="244" y="70" font-size="7.8" font-weight="800" fill="#f87171">ELV (Sekali Guna):</text>
    <text x="244" y="83" font-size="7.6" fill="#e2e8f0">Roket terbakar di atmosfera /</text>
    <text x="244" y="95" font-size="7.6" fill="#e2e8f0">jatuh ke laut -&gt; tambah space junk.</text>
    <text x="244" y="116" font-size="7.8" font-weight="800" fill="#34d399">RLV (Guna Semula, cth Falcon 9):</text>
    <text x="244" y="129" font-size="7.6" fill="#e2e8f0">Kembali mendarat di Bumi,</text>
    <text x="244" y="142" font-size="7.6" fill="#e2e8f0">jimat kos &amp; kurangkan sisa orbit.</text>
  </svg>`;
}

function s5B09IssSifarGraviti() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Stesen Angkasa Antarabangsa ISS, lima agensi rakan kongsi, sifar graviti dan ancaman bahan buangan angkasa">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#0f172a" stroke="#334155"/>
    <text x="235" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#6ee7b7">Stesen Angkasa Antarabangsa (ISS), Sifar Graviti &amp; Space Junk</text>
    <rect x="16" y="34" width="212" height="126" rx="9" fill="#1e293b" stroke="#475569"/>
    <text x="122" y="51" text-anchor="middle" font-size="8.8" font-weight="800" fill="#7dd3fc">ISS di Orbit LEO (~408 km)</text>
    <text x="24" y="70" font-size="7.6" fill="#e2e8f0">5 Agensi: NASA, Roscosmos,</text>
    <text x="24" y="82" font-size="7.6" fill="#e2e8f0">JAXA, ESA, CSA (Radio 145.80 MHz)</text>
    <text x="24" y="100" font-size="7.6" font-weight="700" fill="#fde047">Dato Dr Sheikh Muszaphar (2007):</text>
    <text x="24" y="112" font-size="7.6" fill="#e2e8f0">Soyuz TMA-11 (~11 hari di ISS).</text>
    <text x="24" y="130" font-size="7.6" font-weight="700" fill="#34d399">Kekerapan = 86 400 s / T (~15.5/hari)</text>
    <text x="24" y="147" font-size="7.4" fill="#cbd5e1">T = 2pi(h + R) / v | R = 6.37x10^6 m</text>
    <rect x="242" y="34" width="212" height="126" rx="9" fill="#1e293b" stroke="#475569"/>
    <text x="348" y="51" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fbbf24">Sifar Graviti &amp; Space Junk</text>
    <text x="250" y="70" font-size="7.6" font-weight="700" fill="#6ee7b7">Keadaan Sifar Graviti:</text>
    <text x="250" y="83" font-size="7.5" fill="#e2e8f0">Tiada kesan ketara daya graviti</text>
    <text x="250" y="95" font-size="7.5" fill="#e2e8f0">dirasai (jatuh bebas berterusan,</text>
    <text x="250" y="107" font-size="7.5" fill="#e2e8f0">analog terjun udara dalaman).</text>
    <text x="250" y="126" font-size="7.6" font-weight="700" fill="#f87171">Space Junk (95% objek di LEO):</text>
    <text x="250" y="139" font-size="7.5" fill="#e2e8f0">Satelit mati &amp; sisa ELV; paksa</text>
    <text x="250" y="151" font-size="7.5" fill="#e2e8f0">satelit GOES ubah orbit elak langgar.</text>
  </svg>`;
}

function s5B09TigaSegmenGps() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga segmen Sistem Penentu Sejagat GPS iaitu segmen kawalan, segmen angkasa dan segmen pengguna">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#0f172a" stroke="#334155"/>
    <text x="235" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#93c5fd">Sistem Penentu Sejagat (GPS): Tiga Segmen Utama</text>
    <rect x="16" y="34" width="138" height="126" rx="8" fill="#1e293b" stroke="#60a5fa"/>
    <text x="85" y="51" text-anchor="middle" font-size="8.6" font-weight="800" fill="#60a5fa">1. Segmen Kawalan</text>
    <text x="24" y="70" font-size="7.5" fill="#e2e8f0">Stesen kawalan &amp; antena</text>
    <text x="24" y="83" font-size="7.5" fill="#e2e8f0">menghantar:</text>
    <text x="24" y="98" font-size="7.5" fill="#cbd5e1">- Posisi satelit</text>
    <text x="24" y="112" font-size="7.5" fill="#cbd5e1">- Pembetulan waktu jam</text>
    <text x="24" y="126" font-size="7.5" fill="#cbd5e1">- Data atmosfera</text>
    <text x="24" y="140" font-size="7.5" fill="#cbd5e1">- Data almanak</text>
    <rect x="166" y="34" width="138" height="126" rx="8" fill="#1e293b" stroke="#fbbf24"/>
    <text x="235" y="51" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fbbf24">2. Segmen Angkasa</text>
    <text x="174" y="70" font-size="7.5" fill="#e2e8f0">&gt;= 24 satelit komunikasi</text>
    <text x="174" y="84" font-size="7.6" font-weight="700" fill="#fde047">Orbit MEO: 20 000 km</text>
    <text x="174" y="98" font-size="7.6" font-weight="700" fill="#fde047">Tempoh orbit: 12 jam</text>
    <text x="174" y="116" font-size="7.5" fill="#cbd5e1">Memancar posisi satelit</text>
    <text x="174" y="129" font-size="7.5" fill="#cbd5e1">&amp; masa isyarat dihantar</text>
    <text x="174" y="142" font-size="7.5" fill="#cbd5e1">ke permukaan Bumi.</text>
    <rect x="316" y="34" width="138" height="126" rx="8" fill="#1e293b" stroke="#34d399"/>
    <text x="385" y="51" text-anchor="middle" font-size="8.6" font-weight="800" fill="#34d399">3. Segmen Pengguna</text>
    <text x="324" y="70" font-size="7.5" fill="#e2e8f0">Telefon pintar, Waze &amp;</text>
    <text x="324" y="83" font-size="7.5" fill="#e2e8f0">Google Maps.</text>
    <text x="324" y="101" font-size="7.5" font-weight="700" fill="#6ee7b7">Trilaterasi (&gt;= 4 satelit,</text>
    <text x="324" y="114" font-size="7.5" font-weight="700" fill="#6ee7b7">sudut &gt;= 15 deg ufuk).</text>
    <text x="324" y="133" font-size="7.4" fill="#fca5a5">Ukur di kawasan lapang</text>
    <text x="324" y="145" font-size="7.4" fill="#fca5a5">(elak bumbung konkrit)</text>
  </svg>`;
}

function s5B09KoordinatDmsDd() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan format koordinat GPS iaitu Darjah Minit Saat DMS dan Darjah Desimal DD">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#312e81">Format Penulisan Koordinat GPS: DMS vs Darjah Desimal (DD)</text>
    <rect x="16" y="34" width="212" height="126" rx="9" fill="#eef2ff" stroke="#a5b4fc"/>
    <text x="122" y="51" text-anchor="middle" font-size="9" font-weight="800" fill="#3730a3">Format DMS (Darjah, Minit, Saat)</text>
    <text x="24" y="70" font-size="7.8" fill="#1e293b">Guna simbol darjah, minit (&#39;), saat (&quot;)</text>
    <text x="24" y="84" font-size="7.8" font-weight="700" fill="#4338ca">dan arah N / S / E / W:</text>
    <text x="24" y="102" font-size="7.6" fill="#334155">- Latitud: Utara (N) / Selatan (S)</text>
    <text x="24" y="115" font-size="7.6" fill="#334155">  berdasarkan Khatulistiwa (0 deg)</text>
    <text x="24" y="130" font-size="7.6" fill="#334155">- Longitud: Timur (E) / Barat (W)</text>
    <text x="24" y="143" font-size="7.6" fill="#334155">  berdasarkan Garisan Greenwich</text>
    <text x="24" y="155" font-size="7.3" font-weight="700" fill="#1d4ed8">KL: 3°08&#39;22.04&quot;N, 101°41&#39;22.53&quot;E</text>
    <rect x="242" y="34" width="212" height="126" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="348" y="51" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Format DD (Darjah Desimal)</text>
    <text x="250" y="70" font-size="7.8" font-weight="700" fill="#047857">DD = +/-(Darjah + Minit/60 + Saat/3600)</text>
    <text x="250" y="88" font-size="7.8" font-weight="700" fill="#15803d">+ (Positif): Utara (N) &amp; Timur (E)</text>
    <text x="250" y="102" font-size="7.6" fill="#334155">KL: 3.139456, 101.689593</text>
    <text x="250" y="122" font-size="7.8" font-weight="700" fill="#dc2626">- (Negatif): Selatan (S) &amp; Barat (W)</text>
    <text x="250" y="136" font-size="7.6" fill="#334155">Copacabana (S, W):</text>
    <text x="250" y="150" font-size="7.8" font-weight="800" fill="#dc2626">-22.970722, -43.182365</text>
  </svg>`;
}

export const DIAGRAMS_S5_B09 = {
  "s5-b09-lima-orbit": s5B09LimaOrbit,
  "s5-b09-apogi-perigi-halaju": s5B09ApogiPerigiHalaju,
  "s5-b09-pindah-hohmann": s5B09PindahHohmann,
  "s5-b09-iss-sifar-graviti": s5B09IssSifarGraviti,
  "s5-b09-tiga-segmen-gps": s5B09TigaSegmenGps,
  "s5-b09-koordinat-dms-dd": s5B09KoordinatDmsDd
};
