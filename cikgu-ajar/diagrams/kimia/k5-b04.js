function k5B04PengelasanPolimer() {
  const s = [
    ["Semula Jadi", "Kanji & Selulosa -> Glukosa", "#ecfdf5", "#065f46", 16],
    ["(Alam)", "Protein -> Asid amino; Getah -> Isoprena", "#ecfdf5", "#065f46", 16],
    ["Sintetik", "Polietena (Etena); PVC (Vinil klorida)", "#eff6ff", "#1e3a8a", 242],
    ["(Buatan)", "Polipropena, Polistirena, Nilon, Bakelit", "#eff6ff", "#1e3a8a", 242]
  ];
  const k = [
    ["1. Termoplastik", "Melebur bila dipanaskan, boleh diacu & dikitar semula (Polietena, PVC, Nilon)", "#eff6ff", "#1d4ed8", 92],
    ["2. Termoset", "Hangus/terurai bila dipanaskan, rangkai silang kekal, gagal diacu (Melamina, Bakelit)", "#fef2f2", "#b91c1c", 116],
    ["3. Elastomer", "Elastik tinggi, diregang & kembali ke bentuk asal (Poliuretana, Getah SBR)", "#fef3c7", "#92400e", 140]
  ].map(([t, d, bg, fg, y]) =>
    `<rect x="16" y="${y}" width="438" height="20" rx="5" fill="${bg}" stroke="#cbd5e1"/>
     <text x="24" y="${y + 13}" font-size="8.2" font-weight="800" fill="${fg}">${t}</text>
     <text x="114" y="${y + 13}" font-size="7.8" fill="#334155">${d}</text>`
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pengelasan polimer mengikut sumber semula jadi atau sintetik serta termoplastik, termoset dan elastomer">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Pengelasan Polimer: Sumber &amp; Kelakuan Haba (Jadual 4.1)</text>
    <rect x="16" y="32" width="212" height="50" rx="7" fill="#ecfdf5" stroke="#10b981"/>
    <text x="122" y="47" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Polimer Semula Jadi</text>
    <text x="24" y="61" font-size="7.7" fill="#0f172a">${s[0][1]}</text>
    <text x="24" y="74" font-size="7.7" fill="#0f172a">${s[1][1]}</text>
    <rect x="242" y="32" width="212" height="50" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="348" y="47" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Polimer Sintetik</text>
    <text x="250" y="61" font-size="7.7" fill="#0f172a">${s[2][1]}</text>
    <text x="250" y="74" font-size="7.7" fill="#0f172a">${s[3][1]}</text>
    ${k}
  </svg>`;
}

function k5B04PempolimeranPenambahan() {
  const rows = [
    ["Etena (CH2=CH2)", "Polietena", "Beg plastik & botol", "#eff6ff"],
    ["Propena", "Polipropena", "Alat makmal, mainan", "#f0fdf4"],
    ["Kloroetena (Vinil klorida)", "PVC", "Paip air & penebat", "#fffbeb"],
    ["Stirena (ada fenil -C6H5)", "Polistirena", "Bekas makanan & penebat", "#faf5ff"]
  ].map(([m, p, u, bg], i) => {
    const y = 78 + i * 21;
    return `<rect x="16" y="${y}" width="438" height="18" rx="4" fill="${bg}"/>
      <text x="24" y="${y + 12}" font-size="8" font-weight="700" fill="#1e3a8a">${m}</text>
      <text x="198" y="${y + 12}" font-size="8" font-weight="800" fill="#065f46">-&gt; ${p}</text>
      <text x="446" y="${y + 12}" text-anchor="end" font-size="7.8" fill="#334155">${u}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pempolimeran penambahan membuka ikatan ganda dua C=C monomer membentuk rantai polimer panjang">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Pempolimeran Penambahan (Wajib Ikatan C=C, Jadual 4.2)</text>
    <rect x="16" y="32" width="166" height="36" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="99" y="47" text-anchor="middle" font-size="8.6" font-weight="800" fill="#92400e">n (CH2 = CHX)</text>
    <text x="99" y="60" text-anchor="middle" font-size="7.4" fill="#78350f">Monomer tak tepu (ada C=C)</text>
    <line x1="186" y1="50" x2="232" y2="50" stroke="#dc2626" stroke-width="2.2"/>
    <polygon points="227,46 235,50 227,54" fill="#dc2626"/>
    <text x="209" y="43" text-anchor="middle" font-size="7.2" font-weight="700" fill="#dc2626">Buka C=C</text>
    <rect x="238" y="32" width="216" height="36" rx="7" fill="#dcfce7" stroke="#16a34a"/>
    <text x="346" y="47" text-anchor="middle" font-size="8.6" font-weight="800" fill="#166534">-(CH2 - CHX)n-</text>
    <text x="346" y="60" text-anchor="middle" font-size="7.4" fill="#14532d">Rantai polimer panjang (tiada hasil sampingan)</text>
    ${rows}
  </svg>`;
}

function k5B04PenambahanVsKondensasi() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan pempolimeran penambahan dan pempolimeran kondensasi Terilena serta Nilon serta kelestarian plastik">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Penambahan vs Kondensasi &amp; Kelestarian Polimer</text>
    <rect x="16" y="34" width="212" height="90" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="122" y="50" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">Pempolimeran Penambahan</text>
    <text x="24" y="66" font-size="7.9" fill="#0f172a">Monomer: 1 jenis ada ikatan C=C</text>
    <text x="24" y="81" font-size="7.9" fill="#0f172a">Hasil sampingan: TIADA</text>
    <text x="24" y="96" font-size="7.9" fill="#0f172a">Contoh: Polietena, PVC, Polistirena</text>
    <text x="24" y="111" font-size="7.7" font-weight="700" fill="#1d4ed8">Hidrokarbon tepu GAGAL bertindak balas</text>
    <rect x="242" y="34" width="212" height="90" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="348" y="50" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">Pempolimeran Kondensasi</text>
    <text x="250" y="66" font-size="7.9" fill="#0f172a">Monomer: 2 jenis (dwikumpulan berfungsi)</text>
    <text x="250" y="81" font-size="7.9" font-weight="800" fill="#b91c1c">Hasil sampingan: H2O atau HCl</text>
    <text x="250" y="96" font-size="7.9" fill="#0f172a">Terilena (poliester) + H2O</text>
    <text x="250" y="111" font-size="7.9" fill="#0f172a">Nilon 4A (poliamida) + HCl (guna NaOH)</text>
    <rect x="16" y="130" width="438" height="32" rx="7" fill="#ecfdf5" stroke="#10b981"/>
    <text x="235" y="144" text-anchor="middle" font-size="8.2" font-weight="800" fill="#065f46">Isu &amp; Kelestarian: Botol plastik ~450 tahun terurai | Mikroplastik rantaian makanan</text>
    <text x="235" y="156" text-anchor="middle" font-size="7.8" fill="#14532d">Solusi 3R + Plastik Biodegradasi (bakteria) &amp; Fotodegradasi (cahaya matahari)</text>
  </svg>`;
}

function k5B04KoloidLateks() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Struktur koloid lateks dengan zarah polimer poliisoprena diselaputi membran protein bercas negatif yang saling menolak">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Getah Asli: Poliisoprena &amp; Koloid Lateks Segar</text>
    <rect x="16" y="34" width="218" height="126" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="125" y="51" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">Zarah Koloid Lateks (Tolak-Menolak)</text>
    <circle cx="82" cy="102" r="24" fill="#fef3c7" stroke="#dc2626" stroke-width="2.2"/>
    <text x="82" y="105" text-anchor="middle" font-size="7.6" font-weight="800" fill="#92400e">Polimer Getah</text>
    <text x="64" y="80" font-size="9" font-weight="800" fill="#dc2626">-</text>
    <text x="102" y="80" font-size="9" font-weight="800" fill="#dc2626">-</text>
    <text x="64" y="130" font-size="9" font-weight="800" fill="#dc2626">-</text>
    <text x="102" y="130" font-size="9" font-weight="800" fill="#dc2626">-</text>
    <circle cx="168" cy="102" r="24" fill="#fef3c7" stroke="#dc2626" stroke-width="2.2"/>
    <text x="168" y="105" text-anchor="middle" font-size="7.6" font-weight="800" fill="#92400e">Polimer Getah</text>
    <text x="148" y="80" font-size="9" font-weight="800" fill="#dc2626">-</text>
    <text x="186" y="80" font-size="9" font-weight="800" fill="#dc2626">-</text>
    <line x1="110" y1="102" x2="140" y2="102" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 2"/>
    <text x="125" y="148" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1e3a8a">Membran protein negatif (-) saling menolak</text>
    <rect x="246" y="34" width="208" height="126" rx="9" fill="#f0fdf4" stroke="#22c55e"/>
    <text x="350" y="51" text-anchor="middle" font-size="9.2" font-weight="800" fill="#166534">Monomer &amp; 7 Ciri (Jadual 4.3)</text>
    <text x="256" y="69" font-size="8" font-weight="800" fill="#0f172a">Monomer: Isoprena</text>
    <text x="256" y="82" font-size="7.8" font-weight="700" fill="#15803d">IUPAC: 2-metilbut-1,3-diena</text>
    <text x="256" y="98" font-size="7.7" fill="#334155">- Lembut, kenyal, kalis air, penebat elektrik</text>
    <text x="256" y="113" font-size="7.7" fill="#334155">- Tidak tahan haba (lembut &amp; melekit)</text>
    <text x="256" y="128" font-size="7.7" fill="#b91c1c">- Mudah teroksida (ada ikatan C=C)</text>
    <text x="256" y="143" font-size="7.7" fill="#334155">- Reaktif terhadap asid, alkali &amp; pelarut</text>
  </svg>`;
}

function k5B04PenggumpalanLateks() {
  const b = [
    ["Bikar A: + Asid (CH3COOH)", "Ion H+ neutralkan cas (-) membran protein -> zarah berlanggar, pecah &amp; MENGGUMPAL pantas.", "#fee2e2", "#991b1b", 16],
    ["Bikar B: + Ammonia (NH3)", "Ion OH- neutralkan asid bakteria -> membran kekal bercas (-) &amp; tolak-menolak -> KEKAL CECAIR.", "#dcfce7", "#166534", 164],
    ["Bikar C: Kawalan (Udara)", "Bakteria udara membiak &amp; rembes asid laktik -> neutralkan membran -> MENGGUMPAL lambat.", "#fef3c7", "#92400e", 312]
  ].map(([t, d, bg, fg, x]) => {
    const p = d.split("->");
    return `<rect x="${x}" y="34" width="142" height="90" rx="8" fill="${bg}" stroke="#cbd5e1"/>
      <text x="${x + 71}" y="51" text-anchor="middle" font-size="8.4" font-weight="800" fill="${fg}">${t}</text>
      <line x1="${x + 8}" y1="58" x2="${x + 134}" y2="58" stroke="#cbd5e1"/>
      <text x="${x + 71}" y="73" text-anchor="middle" font-size="7.3" fill="#0f172a">${p[0].trim()}</text>
      <text x="${x + 71}" y="90" text-anchor="middle" font-size="7.3" fill="#334155">${(p[1] || "").trim()}</text>
      <text x="${x + 71}" y="109" text-anchor="middle" font-size="7.6" font-weight="800" fill="${fg}">${(p[2] || "").trim()}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Eksperimen 4A penggumpalan lateks oleh asid etanoik, pencegahan oleh ammonia dan tindakan bakteria">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Eksperimen 4A: Penggumpalan Lateks (Asid H+ vs Ammonia OH-)</text>
    ${b}
    <rect x="16" y="130" width="438" height="32" rx="7" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="235" y="144" text-anchor="middle" font-size="8" font-weight="800" fill="#1e3a8a">Aktiviti 4E: Penggumpal (Asid formik, Cuka, Asid etanoik) | Antigumpal (NH3, Ba(OH)2, Formaldehid)</text>
    <text x="235" y="156" text-anchor="middle" font-size="7.6" fill="#334155">Asid lemah dipilih supaya rantai polimer getah tidak rosak dan lebih selamat.</text>
  </svg>`;
}

function k5B04PemvulkananSulfur() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan getah tak tervulkan dengan getah tervulkan yang mempunyai rangkai silang sulfur">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Pemvulkanan Sulfur (S2Cl2) &amp; Jadual 4.4</text>
    <rect x="16" y="34" width="212" height="84" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="122" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">Getah Tak Tervulkan</text>
    <path d="M36,68 Q76,58 116,68 T208,68" fill="none" stroke="#64748b" stroke-width="2.6"/>
    <path d="M36,86 Q76,76 116,86 T208,86" fill="none" stroke="#64748b" stroke-width="2.6"/>
    <text x="122" y="106" text-anchor="middle" font-size="7.7" fill="#7f1d1d">Tiada rangkai silang -&gt; mudah gelincir, lembut,</text>
    <text x="122" y="115" text-anchor="middle" font-size="7.7" fill="#7f1d1d">tak tahan haba &amp; mudah teroksida (banyak C=C)</text>
    <rect x="242" y="34" width="212" height="84" rx="8" fill="#ecfdf5" stroke="#16a34a"/>
    <text x="348" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">Getah Tervulkan (Rangkai Silang S)</text>
    <path d="M262,68 Q302,58 342,68 T434,68" fill="none" stroke="#0f172a" stroke-width="2.6"/>
    <path d="M262,86 Q302,76 342,86 T434,86" fill="none" stroke="#0f172a" stroke-width="2.6"/>
    <line x1="304" y1="64" x2="304" y2="82" stroke="#d97706" stroke-width="3"/>
    <line x1="392" y1="64" x2="392" y2="82" stroke="#d97706" stroke-width="3"/>
    <text x="312" y="77" font-size="7.5" font-weight="800" fill="#b45309">-S-S-</text>
    <text x="400" y="77" font-size="7.5" font-weight="800" fill="#b45309">-S-S-</text>
    <text x="348" y="106" text-anchor="middle" font-size="7.7" fill="#14532d">Rangkai silang halang gelinciran -&gt; lebih kenyal,</text>
    <text x="348" y="115" text-anchor="middle" font-size="7.7" fill="#14532d">keras, kuat, tahan haba &amp; tahan oksida (&lt; C=C)</text>
    <rect x="16" y="124" width="438" height="38" rx="7" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="235" y="139" text-anchor="middle" font-size="8" font-weight="800" fill="#92400e">Makmal: Kepingan lateks kering dicelup S2Cl2 dalam metilbenzena (C7H8)</text>
    <text x="235" y="153" text-anchor="middle" font-size="7.7" fill="#78350f">Alternatif Tanpa Sulfur (Rajah 4.10): Peroksida, Penyinaran (sinaran bertenaga) &amp; Oksida logam</text>
  </svg>`;
}

function k5B04GetahSintetikLgm() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Faktor melebihi 60 peratus industri memilih getah sintetik daripada petroleum serta inovasi LGM Ekoprena dan Pureprena">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Getah Sintetik (&gt;60% Industri) &amp; Inovasi LGM Malaysia</text>
    <rect x="16" y="34" width="224" height="126" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="128" y="52" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">Mengapa &gt;60% Guna Getah Sintetik?</text>
    <text x="26" y="71" font-size="7.9" fill="#0f172a">1. Dihasilkan daripada produk sampingan petroleum</text>
    <text x="26" y="87" font-size="7.9" fill="#0f172a">2. Pengeluaran besar-besaran sepanjang tahun</text>
    <text x="26" y="103" font-size="7.9" fill="#0f172a">3. Tak bergantung cuaca / penyakit pokok getah</text>
    <text x="26" y="119" font-size="7.9" font-weight="700" fill="#1d4ed8">4. Tahan haba tinggi &amp; pengoksidaan (O2/O3)</text>
    <text x="26" y="135" font-size="7.9" font-weight="700" fill="#1d4ed8">5. Tahan minyak, asid &amp; pelarut organik</text>
    <text x="26" y="151" font-size="7.7" fill="#334155">Elastomer buatan manusia sejak awal kurun ke-20</text>
    <rect x="252" y="34" width="202" height="126" rx="9" fill="#ecfdf5" stroke="#10b981"/>
    <text x="353" y="52" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">Inovasi Lembaga Getah Malaysia</text>
    <rect x="264" y="64" width="178" height="38" rx="6" fill="#fff" stroke="#6ee7b7"/>
    <text x="353" y="80" text-anchor="middle" font-size="8.8" font-weight="800" fill="#047857">EKOPRENA</text>
    <text x="353" y="94" text-anchor="middle" font-size="7.5" fill="#334155">Mesra alam, cengkaman &amp; rintangan tinggi</text>
    <rect x="264" y="110" width="178" height="38" rx="6" fill="#fff" stroke="#6ee7b7"/>
    <text x="353" y="126" text-anchor="middle" font-size="8.8" font-weight="800" fill="#047857">PUREPRENA</text>
    <text x="353" y="140" text-anchor="middle" font-size="7.5" fill="#334155">Getah asli berprestasi tinggi aplikasi moden</text>
  </svg>`;
}

function k5B04LimaGetahSintetik() {
  const rows = [
    ["1. Neoprena", "Tahan haba, pengoksidaan &amp; tak mudah terbakar", "Tali sawat, paip petrol, sarung tangan", "#eff6ff"],
    ["2. SBR (Stirena-Butadiena)", "Tahan lelasan &amp; tahan haba tinggi", "Tayar kenderaan &amp; tapak kasut", "#f0fdf4"],
    ["3. Getah Silikon", "Tahan suhu tinggi &amp; lengai kimia", "Implan perubatan, alatan masak, kedap", "#fffbeb"],
    ["4. Tiokol", "Sangat tahan terhadap minyak &amp; pelarut", "Bahan kedap (sealant) tangki", "#faf5ff"],
    ["5. Getah Nitril (NBR)", "Tahan minyak, pelarut &amp; bebas alahan protein", "Sarung tangan pembedahan &amp; makmal", "#fef2f2"]
  ].map(([n, s, u, bg], i) => {
    const y = 36 + i * 25;
    return `<rect x="16" y="${y}" width="438" height="21" rx="5" fill="${bg}" stroke="#e2e8f0"/>
      <text x="24" y="${y + 14}" font-size="8.2" font-weight="800" fill="#1e3a8a">${n}</text>
      <text x="148" y="${y + 14}" font-size="7.6" fill="#0f172a">${s}</text>
      <text x="446" y="${y + 14}" text-anchor="end" font-size="7.6" font-weight="700" fill="#065f46">${u}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual 4.5 lima jenis getah sintetik iaitu Neoprena, SBR, Getah Silikon, Tiokol dan Getah Nitril">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">5 Jenis Getah Sintetik, Ciri &amp; Kegunaan (Jadual 4.5)</text>
    ${rows}
  </svg>`;
}

function k5B04AsliVsSintetikSisa() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan getah asli dengan getah sintetik serta pengurusan lestari tayar kenderaan terpakai">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Getah Asli vs Sintetik &amp; Pengurusan Tayar Terbuang</text>
    <rect x="16" y="34" width="212" height="84" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="122" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">Getah Asli (Poliisoprena)</text>
    <text x="24" y="66" font-size="7.8" fill="#0f172a">Sumber: Pokok Hevea brasiliensis</text>
    <text x="24" y="81" font-size="7.8" fill="#0f172a">Penguraian: Terbiodegradasi lebih cepat</text>
    <text x="24" y="96" font-size="7.8" fill="#0f172a">Kelemahan: Risiko alahan protein lateks,</text>
    <text x="24" y="109" font-size="7.8" fill="#0f172a">kurang tahan minyak jika tak tervulkan</text>
    <rect x="242" y="34" width="212" height="84" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="348" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">Getah Sintetik (cth. Nitril, SBR)</text>
    <text x="250" y="66" font-size="7.8" fill="#0f172a">Sumber: Produk sampingan petroleum</text>
    <text x="250" y="81" font-size="7.8" fill="#0f172a">Penguraian: Sukar terurai secara biologi</text>
    <text x="250" y="96" font-size="7.8" fill="#0f172a">Kelebihan: Tahan kimia/pelarut/haba,</text>
    <text x="250" y="109" font-size="7.8" fill="#0f172a">selamat bagi alergi protein lateks</text>
    <rect x="16" y="124" width="438" height="38" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="235" y="139" text-anchor="middle" font-size="8.1" font-weight="800" fill="#92400e">Pengurusan Lestari Sisa Tayar Terpakai (Elak Pembakaran Terbuka Toksik):</text>
    <text x="235" y="153" text-anchor="middle" font-size="7.7" fill="#78350f">1. Kitar semula serbuk getah (jalan/trek) | 2. Guna semula (taman/pasu) | 3. Bahan api jana elektrik</text>
  </svg>`;
}

export const DIAGRAMS_K5_B04 = {
  "k5-b04-pengelasan-polimer": k5B04PengelasanPolimer,
  "k5-b04-pempolimeran-penambahan": k5B04PempolimeranPenambahan,
  "k5-b04-penambahan-vs-kondensasi": k5B04PenambahanVsKondensasi,
  "k5-b04-koloid-lateks": k5B04KoloidLateks,
  "k5-b04-penggumpalan-lateks": k5B04PenggumpalanLateks,
  "k5-b04-pemvulkanan-sulfur": k5B04PemvulkananSulfur,
  "k5-b04-getah-sintetik-lgm": k5B04GetahSintetikLgm,
  "k5-b04-lima-getah-sintetik": k5B04LimaGetahSintetik,
  "k5-b04-asli-vs-sintetik-sisa": k5B04AsliVsSintetikSisa
};
