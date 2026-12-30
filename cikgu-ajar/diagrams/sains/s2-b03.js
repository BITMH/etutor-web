const box = (x, y, w, h, fill, stroke, rx = 8) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;

const txt = (x, y, s, size = 9.5, fill = "#0f172a", weight = 700, anchor = "middle") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const arrow = (x1, y1, x2, y2, stroke = "#2563eb", w = 1.8) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"/>`;

function s2B03KelasMakanan() {
  const items = [
    ["Karbohidrat", "Tenaga utama (nasi)", "#eff6ff", "#2563eb"],
    ["Protein", "Tumbesaran / baiki sel", "#fef2f2", "#dc2626"],
    ["Lemak", "Tenaga simpan &amp; penebat", "#fffbeb", "#d97706"],
    ["Vitamin", "Cegah skurvi, riket", "#ecfdf5", "#059669"],
    ["Mineral", "Kalsium, besi, iodin", "#f5f3ff", "#7c3aed"],
    ["Pelawas", "Rangsang peristalsis", "#f0fdf4", "#16a34a"],
    ["Air", "Pelarut &amp; kawal suhu", "#e0f2fe", "#0284c7"]
  ];
  const cards = items.map((it, i) => {
    const col = i < 4 ? i : i - 4;
    const x = i < 4 ? 14 + col * 112 : 70 + col * 112;
    const y = i < 4 ? 34 : 98;
    return box(x, y, 106, 56, it[2], it[3], 8) +
      txt(x + 53, y + 21, it[0], 9.5, it[3], 800) +
      txt(x + 53, y + 40, it[1], 8, "#334155", 600);
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tujuh kelas makanan dan fungsi utama masing-masing">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Tujuh Kelas Makanan dalam Pemakanan Seimbang", 11, "#0f172a", 800)}
    ${cards}
  </svg>`;
}

function s2B03UjianMakanan() {
  const rows = [
    ["Kanji", "Larutan Iodin", "Perang -&gt; Biru tua", "#eff6ff", "#1e3a8a"],
    ["Glukosa", "Larutan Benedict (+haba)", "Biru -&gt; Mendakan merah bata", "#fef2f2", "#991b1b"],
    ["Protein", "Reagen Millon (+haba)", "Putih -&gt; Mendakan merah", "#fffbeb", "#92400e"],
    ["Lemak", "Ujian Emulsi (Etanol+Air)", "Emulsi keruh putih", "#ecfdf5", "#065f46"]
  ];
  const tr = rows.map((r, i) => {
    const y = 38 + i * 31;
    return box(14, y, 442, 26, r[3], "#cbd5e1", 6) +
      txt(66, y + 17, r[0], 9.5, r[4], 800) +
      txt(206, y + 17, r[1], 9, "#334155", 700) +
      txt(368, y + 17, r[2], 9, r[4], 800);
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Ringkasan empat ujian makanan makmal bagi kanji, glukosa, protein dan lemak">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 23, "Jadual Ujian Makanan Makmal (KSSM Sains Tingkatan 2)", 10.8, "#1e3a8a", 800)}
    ${tr}
  </svg>`;
}

function s2B03PingganSihat() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pinggan Sihat Malaysia suku-suku-separuh dan enam faktor keperluan kalori harian">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 21, "Gizi Seimbang: Pinggan Sihat &amp; 6 Faktor Kalori", 10.8, "#065f46", 800)}
    <circle cx="110" cy="96" r="56" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <path d="M110 40 A56 56 0 0 1 110 152 Z" fill="#dcfce7" stroke="#059669" stroke-width="1.3"/>
    <path d="M110 40 A56 56 0 0 0 54 96 L110 96 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
    <path d="M54 96 A56 56 0 0 0 110 152 L110 96 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
    ${txt(138, 92, "1/2", 10.5, "#065f46", 800)}${txt(138, 106, "Sayur/Buah", 7.8, "#065f46", 700)}
    ${txt(84, 72, "1/4", 9.5, "#1e3a8a", 800)}${txt(84, 84, "Nasi/Mi", 7.5, "#1e3a8a", 700)}
    ${txt(84, 114, "1/4", 9.5, "#92400e", 800)}${txt(84, 126, "Ikan/Ayam", 7.5, "#92400e", 700)}
    ${box(196, 36, 258, 124, "#f8fafc", "#64748b", 9)}
    ${txt(325, 55, "6 Faktor Keperluan Kalori Individu", 9.8, "#0f172a", 800)}
    ${txt(325, 75, "1. Umur (kanak-kanak &amp; remaja tinggi/kg)", 8.5, "#334155", 600)}
    ${txt(325, 92, "2. Jantina (lelaki lebih tinggi berbanding wanita)", 8.5, "#334155", 600)}
    ${txt(325, 109, "3. Saiz badan (jisim besar perlu lebih tenaga)", 8.5, "#334155", 600)}
    ${txt(325, 126, "4. Jenis pekerjaan (buruh vs kerja pejabat)", 8.5, "#334155", 600)}
    ${txt(325, 143, "5. Iklim sejuk &amp; 6. Keadaan kesihatan", 8.5, "#334155", 600)}
  </svg>`;
}

function s2B03KaloriMakanan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pengiraan nilai kalori makanan berdasarkan kandungan karbohidrat, protein dan lemak">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Pengiraan Nilai Kalori Hidangan (1 kcal = 4.2 kJ)", 10.8, "#1e3a8a", 800)}
    ${box(14, 34, 142, 46, "#eff6ff", "#2563eb", 8)}${txt(85, 53, "Karbohidrat", 9.4, "#1e3a8a", 800)}${txt(85, 69, "17 kJ / g", 9.2, "#2563eb", 800)}
    ${box(164, 34, 142, 46, "#fef2f2", "#dc2626", 8)}${txt(235, 53, "Protein", 9.4, "#991b1b", 800)}${txt(235, 69, "17 kJ / g", 9.2, "#dc2626", 800)}
    ${box(314, 34, 142, 46, "#fffbeb", "#d97706", 8)}${txt(385, 53, "Lemak (Tertinggi)", 9.4, "#92400e", 800)}${txt(385, 69, "37 kJ / g", 9.2, "#d97706", 800)}
    ${box(14, 90, 442, 70, "#ecfdf5", "#059669", 9)}
    ${txt(235, 108, "Contoh Pengiraan: 100 g Nasi (75 g karbohidrat, 5 g protein, 1 g lemak)", 9.2, "#065f46", 800)}
    ${txt(235, 126, "Tenaga = (75 x 17) + (5 x 17) + (1 x 37) = 1275 + 85 + 37 = 1397 kJ", 9.2, "#0f172a", 700)}
    ${txt(235, 145, "Lebihan kalori -&gt; obesiti &amp; diabetes | Kurang kalori -&gt; malnutrisi / anoreksia", 8.4, "#475569", 700)}
  </svg>`;
}

function s2B03SalurPencernaan() {
  const organs = [
    [14, "Mulut", "Amilase liur"],
    [82, "Esofagus", "Peristalsis"],
    [150, "Perut", "Asid HCl+Pepsin"],
    [226, "Usus Kecil", "Pencernaan+Serap"],
    [310, "Usus Besar", "Serap air"],
    [388, "Rektum", "Simpan tinja"]
  ];
  const row = organs.map((o, i) => {
    const w = i === 3 ? 76 : 62;
    return box(o[0], 42, w, 46, "#eff6ff", "#2563eb", 7) +
      txt(o[0] + w / 2, 60, o[1], 8.7, "#1e3a8a", 800) +
      txt(o[0] + w / 2, 76, o[2], 7.4, "#334155", 600) +
      (i < 5 ? arrow(o[0] + w, 65, organs[i + 1][0], 65, "#2563eb", 1.8) : "");
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Urutan salur pencernaan manusia dari mulut hingga rektum serta organ aksesori">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Alur Salur Pencernaan Manusia &amp; Organ Aksesori", 10.8, "#0f172a", 800)}
    ${row}
    ${box(14, 102, 214, 58, "#fffbeb", "#d97706", 9)}
    ${txt(121, 120, "Pencernaan Fizikal vs Kimia", 9.4, "#92400e", 800)}
    ${txt(121, 137, "Fizikal: Kunyahan gigi, peristalsis, pengemulsian", 8.2, "#334155", 600)}
    ${txt(121, 151, "Kimia: Pemecahan molekul kompleks oleh enzim", 8.2, "#334155", 600)}
    ${box(240, 102, 214, 58, "#ecfdf5", "#059669", 9)}
    ${txt(347, 120, "Organ Aksesori Penting", 9.4, "#065f46", 800)}
    ${txt(347, 137, "Hati hasilkan hempedu (simpan di pundi hempedu)", 8.2, "#334155", 600)}
    ${txt(347, 151, "Pankreas rembes amilase, tripsin &amp; lipase ke duodenum", 8.2, "#334155", 600)}
  </svg>`;
}

function s2B03TindakanEnzim() {
  const rows = [
    ["Mulut (pH ~7)", "Kanji -&gt; Maltosa", "Amilase liur", "#eff6ff", "#1e3a8a"],
    ["Perut (pH ~2)", "Protein -&gt; Polipeptida", "Protease (Pepsin)", "#fef2f2", "#991b1b"],
    ["Usus Kecil (pH ~8)", "Maltosa -&gt; Glukosa | Polipeptida -&gt; Asid amino", "Maltase, Protease", "#ecfdf5", "#065f46"],
    ["Usus Kecil (pH ~8)", "Lemak (diemulsi hempedu) -&gt; Asid lemak + Gliserol", "Lipase", "#fffbeb", "#92400e"]
  ];
  const tr = rows.map((r, i) => {
    const y = 36 + i * 32;
    return box(14, y, 442, 27, r[3], "#cbd5e1", 6) +
      txt(78, y + 17, r[0], 8.6, r[4], 800) +
      txt(245, y + 17, r[1], 8.5, "#0f172a", 700) +
      txt(406, y + 17, r[2], 8.5, r[4], 800);
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual tindakan enzim pencernaan di mulut, perut dan usus kecil">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Tindakan Enzim Pencernaan Mengikut Organ &amp; pH", 10.8, "#1e3a8a", 800)}
    ${tr}
  </svg>`;
}

function s2B03StrukturVilus() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Struktur vilus di usus kecil dengan kapilari darah dan lakteal untuk penyerapan nutrien">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 21, "Struktur Vilus di Usus Kecil &amp; Penyerapan Nutrien", 10.8, "#065f46", 800)}
    <path d="M54 152 L54 78 Q54 38 94 38 Q134 38 134 78 L134 152" fill="#fff1f2" stroke="#e11d48" stroke-width="2.2"/>
    <path d="M72 152 L72 82 Q72 56 94 56 Q116 56 116 82 L116 152" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <rect x="88" y="62" width="12" height="90" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
    ${txt(94, 33, "Epitelium (1 sel)", 8, "#be123c", 800)}
    ${txt(40, 108, "Kapilari", 7.8, "#dc2626", 800)}${txt(148, 108, "Lakteal", 7.8, "#b45309", 800)}
    ${box(176, 34, 278, 60, "#eff6ff", "#2563eb", 8)}
    ${txt(315, 51, "Laluan Penyerapan Nutrien Tercerna", 9.4, "#1e3a8a", 800)}
    ${txt(315, 68, "Kapilari darah: Glukosa, Asid amino, Vitamin B &amp; C, Mineral", 8.2, "#0f172a", 600)}
    ${txt(315, 83, "Lakteal (limfa): Asid lemak, Gliserol, Vitamin A, D, E, K", 8.2, "#92400e", 700)}
    ${box(176, 102, 278, 58, "#ecfdf5", "#059669", 8)}
    ${txt(315, 119, "4 Ciri Penyesuaian Vilus (Penyerapan Maksimum)", 9.2, "#065f46", 800)}
    ${txt(315, 136, "1. Berjuta-juta unjuran (luas permukaan besar)", 8.1, "#334155", 600)}
    ${txt(315, 150, "2. Dinding 1 sel tebal  3. Kaya kapilari  4. Ada lakteal", 8.1, "#334155", 600)}
  </svg>`;
}

function s2B03Penyahtinjaan() {
  const steps = [
    [14, "Usus Kecil -&gt; Usus Besar", "Sisa tidak tercerna + air", "#eff6ff", "#2563eb", "#1e3a8a"],
    [164, "Penyerapan Semula Air", "Air, mineral &amp; vitamin K diserap", "#ecfdf5", "#059669", "#065f46"],
    [314, "Rektum &amp; Dubur", "Tinja disingkir (penyahtinjaan)", "#fffbeb", "#d97706", "#92400e"]
  ];
  const row = steps.map((s, i) =>
    box(s[0], 36, 140, 52, s[3], s[4], 8) +
    txt(s[0] + 70, 56, s[1], 9, s[5], 800) +
    txt(s[0] + 70, 74, s[2], 8.1, "#334155", 600) +
    (i < 2 ? arrow(s[0] + 140, 62, s[0] + 150, 62, "#059669", 2) : "")
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Proses penyerapan semula air di usus besar dan penyahtinjaan melalui dubur">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Penyerapan Semula Air di Usus Besar &amp; Penyahtinjaan", 10.8, "#0f172a", 800)}
    ${row}
    ${box(14, 100, 442, 60, "#fef2f2", "#dc2626", 9)}
    ${txt(235, 118, "Peranan Pelawas &amp; Air Mencegah Sembelit", 9.6, "#991b1b", 800)}
    ${txt(235, 136, "Kurang pelawas + kurang minum air -&gt; tinja keras dan lambat bergerak (sembelit)", 8.5, "#334155", 700)}
    ${txt(235, 151, "Asimilasi: Nutrien diserap dibawa ke sel badan untuk respirasi, tumbuh &amp; baiki tisu", 8.4, "#065f46", 700)}
  </svg>`;
}

export const DIAGRAMS_S2_B03 = {
  "s2-b03-kelas-makanan": s2B03KelasMakanan,
  "s2-b03-ujian-makanan": s2B03UjianMakanan,
  "s2-b03-pinggan-sihat": s2B03PingganSihat,
  "s2-b03-kalori-makanan": s2B03KaloriMakanan,
  "s2-b03-salur-pencernaan": s2B03SalurPencernaan,
  "s2-b03-tindakan-enzim": s2B03TindakanEnzim,
  "s2-b03-struktur-vilus": s2B03StrukturVilus,
  "s2-b03-penyahtinjaan": s2B03Penyahtinjaan
};
