const box = (x, y, w, h, fill, stroke, rx = 8) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;

const txt = (x, y, s, size = 9.5, fill = "#0f172a", weight = 700, anchor = "middle") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const arrow = (x1, y1, x2, y2, stroke = "#059669", w = 1.8) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"/>`;

function s2B02PiramidAliran() {
  const tiers = [
    [135, 34, 150, 24, "#fef2f2", "#dc2626", "Pengguna Tertier (Helang)", "#991b1b"],
    [110, 62, 200, 25, "#fff7ed", "#ea580c", "Pengguna Sekunder (Ular / Katak)", "#9a3412"],
    [82, 91, 256, 26, "#fffbeb", "#d97706", "Pengguna Primer (Herbivor: Tikus)", "#92400e"],
    [52, 121, 316, 30, "#ecfdf5", "#059669", "Pengeluar (Tumbuhan Hijau — Fotosintesis)", "#065f46"]
  ];
  const rows = tiers.map((t) =>
    box(t[0], t[1], t[2], t[3], t[4], t[5], 7) + txt(210, t[1] + 16, t[6], 9, t[7], 800)
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Piramid nombor dan aliran tenaga daripada pengeluar kepada pengguna serta kehilangan haba">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Piramid Nombor &amp; Aliran Tenaga dalam Ekosistem", 11, "#065f46", 800)}
    ${rows}
    ${box(378, 36, 80, 114, "#f5f3ff", "#7c3aed", 8)}
    ${txt(418, 56, "Kehilangan", 8.8, "#5b21b6", 800)}
    ${txt(418, 69, "Tenaga ~90%", 8.8, "#dc2626", 800)}
    ${txt(418, 88, "- Respirasi", 8, "#334155", 600)}
    ${txt(418, 102, "- Haba", 8, "#334155", 600)}
    ${txt(418, 116, "- Perkumuhan", 8, "#334155", 600)}
    ${txt(418, 136, "Pengurai: kulat", 7.8, "#5b21b6", 700)}
    ${txt(235, 164, "Hanya sekitar 10% tenaga dipindahkan ke aras trof seterusnya (Matahari = sumber tenaga utama)", 8.4, "#475569", 700)}
  </svg>`;
}

function s2B02SiratanMakanan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Siratan makanan ekosistem sawah padi yang menggabungkan beberapa rantai makanan">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 21, "Siratan Makanan Sawah Padi (Gabungan Rantai Makanan)", 10.8, "#1e3a8a", 800)}
    ${box(18, 72, 74, 34, "#ecfdf5", "#16a34a", 8)}${txt(55, 93, "Pokok Padi", 9.3, "#14532d", 800)}
    ${arrow(92, 82, 134, 52)}${arrow(92, 89, 134, 89)}${arrow(92, 96, 134, 126)}
    ${box(134, 36, 82, 28, "#fffbeb", "#d97706", 7)}${txt(175, 54, "Belalang", 9, "#92400e", 800)}
    ${box(134, 75, 82, 28, "#fffbeb", "#d97706", 7)}${txt(175, 93, "Tikus", 9, "#92400e", 800)}
    ${box(134, 114, 82, 28, "#fffbeb", "#d97706", 7)}${txt(175, 132, "Burung Pipit", 9, "#92400e", 800)}
    ${arrow(216, 50, 260, 56, "#d97706")}${arrow(216, 89, 260, 114, "#d97706")}${arrow(216, 128, 260, 120, "#d97706")}
    ${box(260, 40, 74, 30, "#eff6ff", "#2563eb", 7)}${txt(297, 59, "Katak", 9.2, "#1e3a8a", 800)}
    ${box(260, 102, 74, 30, "#fff7ed", "#ea580c", 7)}${txt(297, 121, "Ular", 9.2, "#9a3412", 800)}
    ${arrow(334, 55, 372, 80, "#dc2626")}${arrow(334, 117, 372, 92, "#dc2626")}
    ${box(372, 68, 82, 36, "#fef2f2", "#dc2626", 8)}${txt(413, 90, "Burung Helang", 9.2, "#991b1b", 800)}
    ${txt(235, 160, "Anak panah bermaksud dimakan oleh — Pengurai (bakteria &amp; kulat) menguraikan organisma mati", 8.4, "#475569", 700)}
  </svg>`;
}

function s2B02KitarAir() {
  const steps = [
    [16, 42, "1. Penyejatan &amp; Transpirasi", "Air laut menguap + tumbuhan", "bebas wap air melalui stoma", "#eff6ff", "#2563eb", "#1e3a8a"],
    [244, 42, "2. Kondensasi di Atmosfera", "Wap air naik, menyejuk dan", "memeluwap membentuk awan", "#f5f3ff", "#7c3aed", "#5b21b6"],
    [244, 106, "3. Kerpasan (Hujan)", "Titisan air awan menjadi", "berat lalu turun sebagai hujan", "#ecfdf5", "#059669", "#065f46"],
    [16, 106, "4. Larian &amp; Resapan Tanah", "Air mengalir ke sungai, tasik", "dan diserap semula oleh akar", "#fffbeb", "#d97706", "#92400e"]
  ];
  const boxes = steps.map((s) =>
    box(s[0], s[1], 210, 52, s[5], s[6], 9) +
    txt(s[0] + 105, s[1] + 18, s[2], 9.5, s[7], 800) +
    txt(s[0] + 105, s[1] + 33, s[3], 8.3, "#334155", 600) +
    txt(s[0] + 105, s[1] + 45, s[4], 8.3, "#334155", 600)
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat peringkat utama dalam kitar air semula jadi">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 24, "Kitar Air Semula Jadi (Penyejatan, Kondensasi &amp; Kerpasan)", 11, "#1e3a8a", 800)}
    ${boxes}
    ${arrow(226, 68, 244, 68, "#2563eb", 2.2)}${arrow(349, 94, 349, 106, "#059669", 2.2)}${arrow(244, 132, 226, 132, "#d97706", 2.2)}${arrow(121, 106, 121, 94, "#7c3aed", 2.2)}
  </svg>`;
}

function s2B02KitarKarbon() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kitar karbon dan oksigen yang menghubungkan fotosintesis, respirasi, pembakaran dan pereputan">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 21, "Kitar Karbon &amp; Kitar Oksigen (Keseimbangan Gas)", 11, "#065f46", 800)}
    ${box(145, 30, 180, 28, "#f8fafc", "#475569", 8)}${txt(235, 48, "Gas di Udara: CO2 dan O2", 9.6, "#0f172a", 800)}
    ${box(18, 76, 198, 78, "#ecfdf5", "#16a34a", 9)}
    ${txt(117, 94, "MENYERAP CO2 &amp; BEBAS O2", 9.3, "#14532d", 800)}
    ${txt(117, 112, "Fotosintesis (Tumbuhan Hijau)", 9, "#065f46", 700)}
    ${txt(117, 128, "Guna cahaya matahari hasilkan", 8.2, "#334155", 600)}
    ${txt(117, 141, "glukosa dan oksigen", 8.2, "#334155", 600)}
    ${box(254, 76, 198, 78, "#fef2f2", "#dc2626", 9)}
    ${txt(353, 94, "MENYERAP O2 &amp; BEBAS CO2", 9.3, "#991b1b", 800)}
    ${txt(353, 112, "1. Respirasi (Semua hidupan)", 8.6, "#334155", 700)}
    ${txt(353, 127, "2. Pembakaran (Bahan api fosil)", 8.6, "#334155", 700)}
    ${txt(353, 142, "3. Pereputan (Bakteria &amp; kulat)", 8.6, "#334155", 700)}
    ${arrow(180, 58, 120, 76, "#16a34a", 2)}${arrow(290, 58, 350, 76, "#dc2626", 2)}
  </svg>`;
}

function s2B02Simbiosis() {
  const cols = [
    ["Mutualisme (+ / +)", "Kedua-dua pihak untung", "Burung tiung &amp; kerbau", "Bakteria Rhizobium &amp;", "pokok kekacang", "#ecfdf5", "#059669", "#065f46"],
    ["Komensalisme (+ / 0)", "Satu untung, satu tidak terjejas", "Ikan remora &amp; jerung", "Paku-pakis langsuyar", "&amp; pokok besar", "#eff6ff", "#2563eb", "#1e3a8a"],
    ["Parasitisme (+ / -)", "Satu untung, perumah rugi", "Cacing pita &amp; manusia", "Rafflesia &amp; pokok", "perumah Tetrastigma", "#fef2f2", "#dc2626", "#991b1b"]
  ];
  const cards = cols.map((c, i) => {
    const x = 14 + i * 150;
    return box(x, 34, 142, 128, c[5], c[6], 9) +
      txt(x + 71, 53, c[0], 9.6, c[7], 800) +
      txt(x + 71, 71, c[1], 8.2, "#334155", 700) +
      line(x + 12, 82, x + 130, 82, c[6], 1) +
      txt(x + 71, 100, c[2], 8.4, "#0f172a", 700) +
      txt(x + 71, 122, c[3], 8.3, "#334155", 600) +
      txt(x + 71, 136, c[4], 8.3, "#334155", 600);
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga jenis simbiosis iaitu mutualisme, komensalisme dan parasitisme">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Tiga Jenis Interaksi Simbiosis Antara Organisma", 11, "#0f172a", 800)}
    ${cards}
  </svg>`;
}

function s2B02KawalanBiologi() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kawalan biologi menggunakan hubungan mangsa-pemangsa untuk mengawal perosak secara mesra alam">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 21, "Mangsa-Pemangsa &amp; Kawalan Biologi (Mesra Alam)", 10.8, "#065f46", 800)}
    ${box(14, 34, 212, 126, "#ecfdf5", "#059669", 9)}
    ${txt(120, 52, "Contoh Kawalan Biologi KSSM", 9.6, "#065f46", 800)}
    ${txt(120, 72, "Burung hantu kawal tikus (ladang sawit)", 8.5, "#1e293b", 700)}
    ${txt(120, 91, "Ikan gapi makan jentik-jentik nyamuk", 8.5, "#1e293b", 700)}
    ${txt(120, 110, "Kumbang kura-kura makan afid", 8.5, "#1e293b", 700)}
    ${txt(120, 129, "Bakteria Bt kawal ulat perosak", 8.5, "#1e293b", 700)}
    ${txt(120, 148, "Konsep: Musuh semula jadi perosak", 8.3, "#047857", 700)}
    ${box(238, 34, 218, 60, "#eff6ff", "#2563eb", 9)}
    ${txt(347, 52, "Kelebihan Kawalan Biologi", 9.5, "#1e3a8a", 800)}
    ${txt(347, 69, "Tidak mencemar alam &amp; lebih murah", 8.4, "#334155", 600)}
    ${txt(347, 83, "Tidak membunuh spesies berguna lain", 8.4, "#334155", 600)}
    ${box(238, 102, 218, 58, "#fffbeb", "#d97706", 9)}
    ${txt(347, 120, "Kekangan Kawalan Biologi", 9.5, "#92400e", 800)}
    ${txt(347, 137, "Tindakan lebih lambat drpd racun kimia", 8.4, "#334155", 600)}
    ${txt(347, 150, "Perlu kajian ekologi supaya tidak terganggu", 8.3, "#334155", 600)}
  </svg>`;
}

function s2B02KomunitiFaktor() {
  const levels = [
    [16, "Spesies", "Organisma sama &amp; membiak"],
    [126, "Populasi", "Sekumpulan spesies sama"],
    [236, "Komuniti", "Pelbagai populasi bersama"],
    [346, "Ekosistem", "Komuniti + alam fizikal"]
  ];
  const row = levels.map((lv, i) =>
    box(lv[0], 34, 102, 46, "#eff6ff", "#2563eb", 8) +
    txt(lv[0] + 51, 52, lv[1], 9.5, "#1e3a8a", 800) +
    txt(lv[0] + 51, 68, lv[2], 7.8, "#334155", 600) +
    (i < 3 ? arrow(lv[0] + 102, 57, lv[0] + 110, 57, "#2563eb", 2) : "")
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Hierarki organisasi ekosistem serta faktor abiosis dan biosis yang mempengaruhi populasi">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Organisasi Ekosistem &amp; Faktor Penentu Saiz Populasi", 10.8, "#0f172a", 800)}
    ${row}
    ${box(16, 92, 214, 68, "#ecfdf5", "#059669", 9)}
    ${txt(123, 110, "Faktor Abiosis (Bukan Hidup)", 9.5, "#065f46", 800)}
    ${txt(123, 128, "Suhu, keamatan cahaya, kelembapan,", 8.4, "#334155", 600)}
    ${txt(123, 143, "nilai pH tanah/air, kemasinan, topografi", 8.4, "#334155", 600)}
    ${box(240, 92, 214, 68, "#fffbeb", "#d97706", 9)}
    ${txt(347, 110, "Faktor Biosis (Komponen Hidup)", 9.5, "#92400e", 800)}
    ${txt(347, 128, "Persaingan, pemangsaan, parasitisme,", 8.4, "#334155", 600)}
    ${txt(347, 143, "penghijrahan, bekalan makanan &amp; penyakit", 8.4, "#334155", 600)}
  </svg>`;
}

function s2B02Kelestarian() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Kesan aktiviti manusia terhadap ekosistem dan langkah pemeliharaan serta pemuliharaan">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Peranan Manusia: Ancaman vs Pemeliharaan &amp; Pemuliharaan", 10.8, "#1e3a8a", 800)}
    ${box(16, 34, 212, 126, "#fef2f2", "#dc2626", 9)}
    ${txt(122, 52, "Kesan Aktiviti Tidak Terkawal", 9.6, "#991b1b", 800)}
    ${txt(122, 72, "Penyahhutanan -&gt; hakisan, banjir kilat", 8.4, "#334155", 600)}
    ${txt(122, 91, "Pembakaran bahan api -&gt; kesan rumah hijau", 8.4, "#334155", 600)}
    ${txt(122, 110, "Sisa toksik &amp; baja -&gt; eutrofikasi air", 8.4, "#334155", 600)}
    ${txt(122, 129, "Penerokaan haram -&gt; kepupusan spesies", 8.4, "#334155", 600)}
    ${txt(122, 148, "Ganggu keseimbangan siratan makanan", 8.2, "#b91c1c", 700)}
    ${box(242, 34, 212, 126, "#ecfdf5", "#059669", 9)}
    ${txt(348, 52, "Langkah Lestari &amp; Pemuliharaan", 9.6, "#065f46", 800)}
    ${txt(348, 72, "Penghutanan semula &amp; kawalan balak", 8.4, "#334155", 600)}
    ${txt(348, 91, "Kuat kuasa Akta Kualiti Alam Sekeliling", 8.4, "#334155", 600)}
    ${txt(348, 110, "Amalkan 5R (Reduce, Reuse, Recycle...)", 8.4, "#334155", 600)}
    ${txt(348, 129, "Guna kawalan biologi &amp; tenaga boleh baharu", 8.4, "#334155", 600)}
    ${txt(348, 148, "Pendidikan alam sekitar generasi muda", 8.2, "#047857", 700)}
  </svg>`;
}

export const DIAGRAMS_S2_B02 = {
  "s2-b02-piramid-aliran": s2B02PiramidAliran,
  "s2-b02-siratan-makanan": s2B02SiratanMakanan,
  "s2-b02-kitar-air": s2B02KitarAir,
  "s2-b02-kitar-karbon": s2B02KitarKarbon,
  "s2-b02-simbiosis": s2B02Simbiosis,
  "s2-b02-kawalan-biologi": s2B02KawalanBiologi,
  "s2-b02-komuniti-faktor": s2B02KomunitiFaktor,
  "s2-b02-kelestarian": s2B02Kelestarian
};
