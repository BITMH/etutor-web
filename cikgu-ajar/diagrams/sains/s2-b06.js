function s2B06SifatAsidAlkali() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan sifat asid dan alkali termasuk ujian litmus dan tindak balas logam">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">6.1 Perbandingan Sifat Asid vs Alkali</text>
    <rect x="14" y="34" width="214" height="126" rx="10" fill="#fef2f2" stroke="#f87171"/>
    <text x="121" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">ASID (pH &lt; 7)</text>
    <line x1="26" y1="62" x2="216" y2="62" stroke="#fca5a5"/>
    <text x="24" y="79" font-size="9.2" fill="#334155">- Rasa masam, mengakis jika pekat</text>
    <text x="24" y="96" font-size="9.2" font-weight="700" fill="#dc2626">- Litmus BIRU jadi MERAH</text>
    <text x="24" y="113" font-size="9.2" fill="#334155">- Bertindak balas dengan logam</text>
    <text x="24" y="126" font-size="9.2" font-weight="700" fill="#b91c1c">  bebaskan gas Hidrogen ('pop')</text>
    <text x="24" y="146" font-size="8.8" fill="#475569">Cth: Cuka, jus limau, asid hidroklorik</text>
    <rect x="242" y="34" width="214" height="126" rx="10" fill="#eff6ff" stroke="#60a5fa"/>
    <text x="349" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">ALKALI (pH &gt; 7)</text>
    <line x1="254" y1="62" x2="444" y2="62" stroke="#93c5fd"/>
    <text x="252" y="79" font-size="9.2" fill="#334155">- Rasa pahit, licin seperti sabun</text>
    <text x="252" y="96" font-size="9.2" font-weight="700" fill="#2563eb">- Litmus MERAH jadi BIRU</text>
    <text x="252" y="113" font-size="9.2" fill="#334155">- Tidak bertindak balas dengan</text>
    <text x="252" y="126" font-size="9.2" fill="#334155">  logam reaktif (tiada gas H2)</text>
    <text x="252" y="146" font-size="8.8" fill="#475569">Cth: Sabun, ubat gigi, natrium hidroksida</text>
  </svg>`;
}

function s2B06PerananAir() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Eksperimen menunjukkan air diperlukan untuk asid dan alkali menunjukkan sifatnya">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">6.1 Peranan Air: Kering vs Berair</text>
    <rect x="18" y="36" width="206" height="122" rx="10" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="121" y="55" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">Tanpa Air (Kering)</text>
    <rect x="46" y="68" width="52" height="36" rx="4" fill="#fff" stroke="#64748b"/>
    <text x="72" y="90" text-anchor="middle" font-size="8.5" fill="#334155">Asid Kering</text>
    <rect x="122" y="74" width="76" height="18" rx="3" fill="#3b82f6"/>
    <text x="160" y="86" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Kekal Biru</text>
    <text x="121" y="124" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">TIADA perubahan warna litmus!</text>
    <text x="121" y="142" text-anchor="middle" font-size="8.5" fill="#475569">Asid/alkali tidak mengion tanpa air</text>
    <rect x="246" y="36" width="206" height="122" rx="10" fill="#ecfdf5" stroke="#34d399"/>
    <text x="349" y="55" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Dengan Kehadiran Air</text>
    <rect x="272" y="68" width="56" height="36" rx="4" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="300" y="90" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0369a1">Akueus</text>
    <rect x="348" y="74" width="78" height="18" rx="3" fill="#ef4444"/>
    <text x="387" y="86" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Jadi Merah</text>
    <text x="349" y="124" text-anchor="middle" font-size="9" font-weight="700" fill="#059669">Sifat keasidan/alkali DITUNJUKKAN</text>
    <text x="349" y="142" text-anchor="middle" font-size="8.5" fill="#334155">Air membolehkan pengionan bahan</text>
  </svg>`;
}

function s2B06SkalaPh() {
  const colors = [
    "#dc2626", "#ea580c", "#f97316", "#f59e0b", "#eab308",
    "#84cc16", "#4ade80", "#16a34a", "#14b8a6", "#06b6d4",
    "#0284c7", "#2563eb", "#4f46e5", "#6d28d9", "#581c87"
  ];
  const boxes = colors.map((c, i) => {
    const x = 19 + i * 28.8;
    return `<rect x="${x.toFixed(1)}" y="54" width="26.8" height="30" rx="4" fill="${c}"/><text x="${(x + 13.4).toFixed(1)}" y="73" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">${i}</text>`;
  }).join("");
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Skala pH dari kosong hingga empat belas dengan warna penunjuk semesta">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">6.1 Skala pH (0–14) &amp; Kekuatan Asid/Alkali</text>
    <text x="115" y="44" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">Asid Kuat &lt;--- Asid Lemah</text>
    <text x="235" y="44" text-anchor="middle" font-size="9.5" font-weight="800" fill="#16a34a">Neutral</text>
    <text x="355" y="44" text-anchor="middle" font-size="9.5" font-weight="800" fill="#4f46e5">Alkali Lemah ---&gt; Alkali Kuat</text>
    ${boxes}
    <line x1="235" y1="88" x2="235" y2="104" stroke="#16a34a" stroke-width="2"/>
    <text x="19" y="114" font-size="8.8" font-weight="700" fill="#b91c1c">pH 0-2: Asid bateri, jus gastrik</text>
    <text x="19" y="131" font-size="8.8" fill="#b45309">pH 3-6: Jus lemon, cuka, kopi</text>
    <text x="235" y="114" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">pH 7: Air tulen</text>
    <text x="235" y="131" text-anchor="middle" font-size="8.8" fill="#166534">Larutan garam</text>
    <text x="451" y="114" text-anchor="end" font-size="8.8" font-weight="700" fill="#4f46e5">pH 12-14: Peluntur, NaOH</text>
    <text x="451" y="131" text-anchor="end" font-size="8.8" fill="#0369a1">pH 8-11: Ubat gigi, sabun</text>
    <text x="235" y="155" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">Makin kecil nilai pH = makin berasid | Makin besar nilai pH = makin beralkali</text>
  </svg>`;
}

function s2B06Pentitratan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Susunan radas pentitratan asid dan alkali untuk tindak balas peneutralan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">6.2 Kaedah Pentitratan &amp; Peneutralan</text>
    <line x1="42" y1="36" x2="42" y2="156" stroke="#334155" stroke-width="3"/>
    <line x1="28" y1="156" x2="152" y2="156" stroke="#334155" stroke-width="3"/>
    <rect x="86" y="34" width="12" height="58" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
    <rect x="82" y="92" width="20" height="6" rx="2" fill="#475569"/>
    <polygon points="88,98 96,98 92,107" fill="#dc2626"/>
    <text x="116" y="56" font-size="9" font-weight="800" fill="#dc2626">Buret (Asid)</text>
    <text x="116" y="69" font-size="8.2" fill="#475569">Asid hidroklorik</text>
    <polygon points="84,114 100,114 120,152 64,152" fill="#fce7f3" stroke="#be185d" stroke-width="1.8"/>
    <text x="128" y="130" font-size="9" font-weight="800" fill="#be185d">Kelalang kon</text>
    <text x="128" y="143" font-size="8.2" fill="#475569">Alkali + Fenolftalein</text>
    <rect x="228" y="36" width="226" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="341" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Persamaan Umum Peneutralan</text>
    <rect x="240" y="64" width="202" height="24" rx="6" fill="#ede9fe"/>
    <text x="341" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">Asid + Alkali -&gt; Garam + Air</text>
    <text x="238" y="106" font-size="8.8" fill="#334155">1. Fenolftalein dalam alkali: MERAH JAMBU</text>
    <text x="238" y="122" font-size="8.8" fill="#059669">2. Takat akhir neutral (pH 7): TANPA WARNA</text>
    <text x="238" y="140" font-size="8.5" font-weight="700" fill="#1e3a8a">Cth: Asid hidroklorik + NaOH -&gt; NaCl + Air</text>
  </svg>`;
}

function s2B06AplikasiPeneutralan() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Enam aplikasi peneutralan asid dan alkali dalam kehidupan harian">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">6.2 Aplikasi Peneutralan Dalam Kehidupan</text>
    <rect x="14" y="33" width="142" height="58" rx="8" fill="#f0f9ff" stroke="#38bdf8"/>
    <text x="85" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Penjagaan Gigi</text>
    <text x="85" y="65" text-anchor="middle" font-size="8.4" fill="#334155">Ubat gigi (alkali)</text>
    <text x="85" y="78" text-anchor="middle" font-size="8.4" fill="#334155">neutralkan asid bakteria</text>
    <rect x="164" y="33" width="142" height="58" rx="8" fill="#fef2f2" stroke="#f87171"/>
    <text x="235" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">Rawatan Gastrik</text>
    <text x="235" y="65" text-anchor="middle" font-size="8.4" fill="#334155">Antasid / Susu magnesia</text>
    <text x="235" y="78" text-anchor="middle" font-size="8.4" fill="#334155">neutralkan asid perut</text>
    <rect x="314" y="33" width="142" height="58" rx="8" fill="#f0fdf4" stroke="#4ade80"/>
    <text x="385" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">Pertanian Tanah</text>
    <text x="385" y="65" text-anchor="middle" font-size="8.4" fill="#334155">Kapur mati (alkali)</text>
    <text x="385" y="78" text-anchor="middle" font-size="8.4" fill="#334155">rawat tanah berasid</text>
    <rect x="14" y="100" width="142" height="58" rx="8" fill="#fffbeb" stroke="#fbbf24"/>
    <text x="85" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">Sengatan Serangga</text>
    <text x="85" y="132" text-anchor="middle" font-size="8.4" fill="#334155">Lebah (asid): soda penaik</text>
    <text x="85" y="145" text-anchor="middle" font-size="8.4" fill="#334155">Tebuan (alkali): cuka</text>
    <rect x="164" y="100" width="142" height="58" rx="8" fill="#f5f3ff" stroke="#a78bfa"/>
    <text x="235" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6d28d9">Penjagaan Rambut</text>
    <text x="235" y="132" text-anchor="middle" font-size="8.4" fill="#334155">Syampu (alkali lemah)</text>
    <text x="235" y="145" text-anchor="middle" font-size="8.4" fill="#334155">diimbang perapi (asid)</text>
    <rect x="314" y="100" width="142" height="58" rx="8" fill="#ecfeff" stroke="#22d3ee"/>
    <text x="385" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0e7490">Efluen Kilang</text>
    <text x="385" y="132" text-anchor="middle" font-size="8.4" fill="#334155">Sisa kilang berasid</text>
    <text x="385" y="145" text-anchor="middle" font-size="8.4" fill="#334155">dirawat sebelum dilepas</text>
  </svg>`;
}

export const DIAGRAMS_S2_B06 = {
  "s2-b06-sifat-asid-alkali": s2B06SifatAsidAlkali,
  "s2-b06-peranan-air": s2B06PerananAir,
  "s2-b06-skala-ph": s2B06SkalaPh,
  "s2-b06-pentitratan": s2B06Pentitratan,
  "s2-b06-aplikasi-peneutralan": s2B06AplikasiPeneutralan
};
