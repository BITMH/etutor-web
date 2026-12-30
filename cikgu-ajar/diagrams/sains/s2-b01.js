const box = (x, y, w, h, fill, stroke, rx = 8) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;

const txt = (x, y, s, size = 9.5, fill = "#0f172a", weight = 700, anchor = "middle") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const line = (x1, y1, x2, y2, stroke = "#64748b", w = 1.5, dash = "") =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;

function s2B01Kepelbagaian() {
  const pillars = [
    ["Genetik", "Variasi gen dalam", "spesies sama", "#eff6ff", "#2563eb", "#1e3a8a"],
    ["Spesies", "Pelbagai haiwan,", "tumbuhan &amp; mikrob", "#ecfdf5", "#059669", "#065f46"],
    ["Ekosistem", "Hutan hujan, laut,", "paya bakau, gua", "#fffbeb", "#d97706", "#92400e"]
  ];
  const cards = pillars.map((p, i) => {
    const x = 18 + i * 148;
    return line(235, 42, x + 69, 64, "#94a3b8", 1.4) +
      box(x, 64, 138, 56, p[3], p[4], 9) +
      txt(x + 69, 82, p[0], 10.5, p[5], 800) +
      txt(x + 69, 97, p[1], 8.5, "#334155", 600) +
      txt(x + 69, 110, p[2], 8.5, "#334155", 600);
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Tiga aras biodiversiti iaitu genetik, spesies dan ekosistem serta contoh spesies endemik Malaysia">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${box(145, 14, 180, 28, "#f0fdf4", "#16a34a", 8)}
    ${txt(235, 32, "BIODIVERSITI (3 ARAS)", 11, "#14532d", 800)}
    ${cards}
    ${box(18, 130, 434, 32, "#fef2f2", "#ef4444", 8)}
    ${txt(235, 144, "Malaysia Negara Megabiodiversiti — Spesies Endemik (Unik di Kawasan Tertentu):", 9, "#991b1b", 800)}
    ${txt(235, 156, "Bunga Pakma (Rafflesia), Orang Utan, Harimau Malaya, Periuk Kera, Penyu Belimbing", 8.8, "#7f1d1d", 700)}
  </svg>`;
}

function s2B01Kepentingan() {
  const items = [
    [16, 36, "1. Sumber Makanan &amp; Ubatan", "Padi, ikan, herba tongkat ali, ubat", "#ecfdf5", "#10b981", "#065f46"],
    [244, 36, "2. Keseimbangan Alam", "Kitar karbon, oksigen, air &amp; pendebungaan", "#eff6ff", "#3b82f6", "#1e3a8a"],
    [16, 102, "3. Bahan Mentah &amp; Ekonomi", "Balak, rotan, getah, eko-pelancongan", "#fffbeb", "#f59e0b", "#92400e"],
    [244, 102, "4. Pendidikan &amp; Penyelidikan", "Kajian bioteknologi &amp; warisan sains", "#f5f3ff", "#8b5cf6", "#5b21b6"]
  ];
  const cells = items.map((it) =>
    box(it[0], it[1], 210, 56, it[4], it[5], 9) +
    txt(it[0] + 105, it[1] + 22, it[2], 10, it[6], 800) +
    txt(it[0] + 105, it[1] + 40, it[3], 8.8, "#334155", 600)
  ).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Empat kepentingan utama biodiversiti kepada manusia dan alam sekitar">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 24, "Kepentingan Biodiversiti kepada Manusia &amp; Alam", 11.5, "#0f172a", 800)}
    ${cells}
  </svg>`;
}

function s2B01Pemuliharaan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan pemuliharaan in-situ di habitat asal dan ex-situ di luar habitat asal">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Pengurusan Biodiversiti: Pemuliharaan In-Situ vs Ex-Situ", 11, "#1e3a8a", 800)}
    ${box(14, 32, 214, 96, "#ecfdf5", "#059669", 10)}
    ${txt(121, 50, "Pemuliharaan IN-SITU", 10.5, "#065f46", 800)}
    ${txt(121, 66, "Mengekalkan spesies di habitat asal", 9, "#334155", 700)}
    ${txt(121, 84, "Taman Negara Pahang", 9, "#047857", 700)}
    ${txt(121, 98, "Hutan Simpan &amp; Taman Laut", 9, "#047857", 700)}
    ${txt(121, 113, "Pusat Konservasi Tuntung", 9, "#047857", 700)}
    ${box(242, 32, 214, 96, "#eff6ff", "#2563eb", 10)}
    ${txt(349, 50, "Pemuliharaan EX-SITU", 10.5, "#1e3a8a", 800)}
    ${txt(349, 66, "Memelihara spesies di luar habitat asal", 9, "#334155", 700)}
    ${txt(349, 84, "Zoo Negara &amp; Taman Botani", 9, "#1d4ed8", 700)}
    ${txt(349, 98, "Bank Benih &amp; Akuarium", 9, "#1d4ed8", 700)}
    ${txt(349, 113, "Pusat Rehabilitasi Sepilok", 9, "#1d4ed8", 700)}
    ${box(14, 136, 442, 26, "#fffbeb", "#d97706", 7)}
    ${txt(235, 153, "Langkah Tambahan: Akta Pemuliharaan Hidupan Liar, pengharaman pembalakan haram, kempen kesedaran", 8.6, "#92400e", 700)}
  </svg>`;
}

function s2B01Vertebrata() {
  const cols = [
    ["Ikan", "Poikilo", "Insang", "Sisik", "Luar", "#eff6ff", "#2563eb"],
    ["Amfibia", "Poikilo", "Peparu+Kulit", "Kulit lembap", "Luar", "#ecfdf5", "#059669"],
    ["Reptilia", "Poikilo", "Peparu", "Sisik kering", "Dalam", "#fffbeb", "#d97706"],
    ["Burung", "Homoio", "Peparu", "Bulu pelepah", "Dalam", "#f5f3ff", "#7c3aed"],
    ["Mamalia", "Homoio", "Peparu", "Bulu/rambut", "Dalam", "#fef2f2", "#dc2626"]
  ];
  const cards = cols.map((c, i) => {
    const x = 14 + i * 89;
    return box(x, 34, 84, 128, c[5], c[6], 8) +
      txt(x + 42, 52, c[0], 10, c[6], 800) +
      line(x + 8, 59, x + 76, 59, c[6], 1) +
      txt(x + 42, 75, c[1], 8.5, "#1e293b", 700) +
      txt(x + 42, 95, c[2], 8.3, "#334155", 600) +
      txt(x + 42, 116, c[3], 8.3, "#334155", 600) +
      txt(x + 42, 137, "Persenyawaan", 7.8, "#64748b", 600) +
      txt(x + 42, 150, c[4], 8.5, c[6], 800);
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan lima kumpulan haiwan vertebrata iaitu ikan, amfibia, reptilia, burung dan mamalia">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Lima Kumpulan Haiwan Vertebrata (Bertulang Belakang)", 11, "#0f172a", 800)}
    ${cards}
  </svg>`;
}

function s2B01Tumbuhan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Pengelasan tumbuhan tidak berbunga dan tumbuhan berbunga monokotiledon serta dikotiledon">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 22, "Pengelasan Tumbuhan: Tidak Berbunga vs Berbunga", 11, "#065f46", 800)}
    ${box(14, 34, 146, 128, "#f0fdf4", "#16a34a", 9)}
    ${txt(87, 52, "Tidak Berbunga", 10, "#14532d", 800)}
    ${txt(87, 72, "Lumut (spora, tiada akar", 8.4, "#334155", 600)}
    ${txt(87, 84, "sejati &amp; vaskular)", 8.4, "#334155", 600)}
    ${txt(87, 105, "Paku-pakis (spora, bervaskular)", 8.4, "#1e293b", 700)}
    ${txt(87, 126, "Konifer (kon &amp; biji terdedah)", 8.4, "#1e293b", 700)}
    ${txt(87, 146, "cth: Pokok pain", 8.2, "#15803d", 700)}
    ${box(170, 34, 140, 128, "#eff6ff", "#2563eb", 9)}
    ${txt(240, 52, "Monokotiledon", 10, "#1e3a8a", 800)}
    ${txt(240, 72, "1 kotiledon", 8.6, "#1e293b", 700)}
    ${txt(240, 91, "Daun urat selari", 8.6, "#334155", 600)}
    ${txt(240, 110, "Akar serabut", 8.6, "#334155", 600)}
    ${txt(240, 129, "Batang lembut / tidak berkayu", 8.3, "#334155", 600)}
    ${txt(240, 148, "cth: Padi, jagung, rumput", 8.2, "#1d4ed8", 700)}
    ${box(318, 34, 138, 128, "#fffbeb", "#d97706", 9)}
    ${txt(387, 52, "Dikotiledon", 10, "#92400e", 800)}
    ${txt(387, 72, "2 kotiledon", 8.6, "#1e293b", 700)}
    ${txt(387, 91, "Daun urat jejala", 8.6, "#334155", 600)}
    ${txt(387, 110, "Akar tunjang", 8.6, "#334155", 600)}
    ${txt(387, 129, "Batang berkayu", 8.3, "#334155", 600)}
    ${txt(387, 148, "cth: Bunga raya, rambutan", 8.2, "#b45309", 700)}
  </svg>`;
}

function s2B01Dikotomi() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Contoh kekunci dikotomi bercabang dua untuk mengenal pasti haiwan dan tumbuhan">
    ${box(4, 4, 462, 167, "#ffffff", "#cbd5e1", 12)}
    ${txt(235, 21, "Contoh Kekunci Dikotomi (Dua Pilihan Ciri Bertentangan)", 10.8, "#1e3a8a", 800)}
    ${box(165, 30, 140, 24, "#eff6ff", "#2563eb", 7)}
    ${txt(235, 46, "1. Bertulang belakang?", 9.3, "#1e3a8a", 800)}
    ${line(200, 54, 105, 76, "#2563eb", 1.5)}
    ${line(270, 54, 365, 76, "#dc2626", 1.5)}
    ${txt(140, 68, "Ya (Vertebrata)", 8.3, "#2563eb", 700)}
    ${txt(335, 68, "Tidak (Invertebrata)", 8.3, "#dc2626", 700)}
    ${box(25, 76, 160, 24, "#ecfdf5", "#059669", 7)}
    ${txt(105, 92, "2. Homoioterma?", 9.2, "#065f46", 800)}
    ${box(285, 76, 160, 24, "#fef2f2", "#dc2626", 7)}
    ${txt(365, 92, "Kaki bersendi? (cth: Labah)", 8.8, "#991b1b", 800)}
    ${line(75, 100, 60, 124, "#059669", 1.4)}
    ${line(135, 100, 165, 124, "#d97706", 1.4)}
    ${box(14, 124, 96, 36, "#f0fdf4", "#16a34a", 7)}
    ${txt(62, 139, "Ya: Berbulu?", 8.5, "#14532d", 800)}
    ${txt(62, 152, "Burung / Mamalia", 8.2, "#334155", 600)}
    ${box(118, 124, 110, 36, "#fffbeb", "#d97706", 7)}
    ${txt(173, 139, "Tidak: Poikiloterma", 8.5, "#92400e", 800)}
    ${txt(173, 152, "Ikan / Amfibia / Reptilia", 8.1, "#334155", 600)}
    ${box(250, 124, 204, 36, "#f8fafc", "#64748b", 7)}
    ${txt(352, 139, "Prinsip Kekunci Dikotomi:", 8.8, "#0f172a", 800)}
    ${txt(352, 152, "Setiap langkah beri 2 ciri bertentangan &amp; kekal", 8.2, "#475569", 600)}
  </svg>`;
}

export const DIAGRAMS_S2_B01 = {
  "s2-b01-kepelbagaian": s2B01Kepelbagaian,
  "s2-b01-kepentingan": s2B01Kepentingan,
  "s2-b01-pemuliharaan": s2B01Pemuliharaan,
  "s2-b01-vertebrata": s2B01Vertebrata,
  "s2-b01-tumbuhan": s2B01Tumbuhan,
  "s2-b01-dikotomi": s2B01Dikotomi
};
