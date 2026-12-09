function m2CentralTendency() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Perbandingan mod, median dan min bagi data tak terkumpul">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">3 Sukatan Kecenderungan Memusat (Data Tak Terkumpul)</text>
    <rect x="18" y="42" width="138" height="114" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="87" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">MOD</text>
    <text x="87" y="88" text-anchor="middle" font-size="9.5" fill="#0f172a">Nilai kekerapan</text>
    <text x="87" y="104" text-anchor="middle" font-size="9.5" fill="#0f172a">paling tinggi</text>
    <text x="87" y="134" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">Boleh tiada / &gt;1 mod</text>
    <rect x="166" y="42" width="138" height="114" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="235" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">MEDIAN</text>
    <text x="235" y="88" text-anchor="middle" font-size="9.5" fill="#0f172a">Nilai tengah selepas</text>
    <text x="235" y="104" text-anchor="middle" font-size="9.5" fill="#0f172a">susun tertib menaik</text>
    <text x="235" y="134" text-anchor="middle" font-size="9" font-weight="700" fill="#059669">Genap: purata 2 tengah</text>
    <rect x="314" y="42" width="138" height="114" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="383" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">MIN</text>
    <text x="383" y="88" text-anchor="middle" font-size="9.5" fill="#0f172a">Jumlah semua nilai</text>
    <text x="383" y="104" text-anchor="middle" font-size="9.5" fill="#0f172a">bahagi bilangan data</text>
    <text x="383" y="134" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706">Peka nilai ekstrem</text>
  </svg>`;
}

function m2OutlierFrequency() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Jadual kekerapan dan kesan nilai ekstrem terhadap min berbanding median">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">Jadual Kekerapan &amp; Kesan Nilai Ekstrem</text>
    <rect x="20" y="40" width="206" height="116" rx="10" fill="#f5f3ff" stroke="#c4b5fd"/>
    <text x="123" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Rumus Jadual Kekerapan</text>
    <text x="123" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Min = Jumlah(f x) / Jumlah(f)</text>
    <text x="123" y="108" text-anchor="middle" font-size="9.5" fill="#334155">Mod: nilai f paling tinggi</text>
    <text x="123" y="128" text-anchor="middle" font-size="9.5" fill="#334155">Median: semak kekerapan longgokan</text>
    <rect x="242" y="40" width="210" height="116" rx="10" fill="#fff1f2" stroke="#fda4af"/>
    <text x="347" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Memilih Sukatan Terbaik</text>
    <text x="347" y="86" text-anchor="middle" font-size="9.5" fill="#059669">Tiada nilai ekstrem -&gt; Guna MIN</text>
    <text x="347" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">Ada nilai ekstrem -&gt; Guna MEDIAN</text>
    <text x="347" y="130" text-anchor="middle" font-size="9.5" fill="#1e3a8a">Data kategori / laris -&gt; Guna MOD</text>
  </svg>`;
}

function m2ProbabilitySample() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Skala kebarangkalian dari sifar hingga satu serta ruang sampel">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Kebarangkalian Eksperimen, Ruang Sampel &amp; Teori</text>
    <line x1="46" y1="68" x2="424" y2="68" stroke="#334155" stroke-width="2.6"/>
    <circle cx="46" cy="68" r="5" fill="#dc2626"/>
    <circle cx="235" cy="68" r="5" fill="#d97706"/>
    <circle cx="424" cy="68" r="5" fill="#059669"/>
    <text x="46" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">0 (Mustahil)</text>
    <text x="235" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">0.5 (Sama Boleh Jadi)</text>
    <text x="424" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">1 (Pasti)</text>
    <rect x="26" y="92" width="202" height="64" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="127" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Kebarangkalian Eksperimen</text>
    <text x="127" y="136" text-anchor="middle" font-size="9.5" fill="#0f172a">P(A) = Kekerapan A / Bil. cubaan</text>
    <rect x="242" y="92" width="202" height="64" rx="9" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="343" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Kebarangkalian Teori</text>
    <text x="343" y="136" text-anchor="middle" font-size="9.5" fill="#0f172a">P(A) = n(A) / n(S), 0 &lt;= P(A) &lt;= 1</text>
  </svg>`;
}

function m2ComplementEvent() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Gambar rajah Venn peristiwa A dan peristiwa pelengkap A prima dalam ruang sampel S">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d9488">Peristiwa Pelengkap (A') dalam Ruang Sampel S</text>
    <rect x="28" y="38" width="196" height="116" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
    <text x="42" y="56" font-size="11" font-weight="800" fill="#0f172a">S</text>
    <circle cx="118" cy="96" r="38" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.2"/>
    <text x="118" y="100" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">A</text>
    <text x="184" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">Luar = A'</text>
    <rect x="244" y="38" width="204" height="116" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="346" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Rumus Peristiwa Pelengkap</text>
    <text x="346" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">P(A) + P(A') = 1</text>
    <text x="346" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">P(A') = 1 - P(A)</text>
    <text x="346" y="136" text-anchor="middle" font-size="9" fill="#334155">Guna untuk soalan "bukan A"</text>
  </svg>`;
}

function m2ProbabilityApps() {
  return `<svg viewBox="0 0 470 175" role="img" aria-label="Rumus penyelesaian masalah bilangan unsur dan kekerapan jangkaan">
    <rect x="4" y="4" width="462" height="167" rx="12" fill="#fff" stroke="#cbd5e1"/>
    <text x="235" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#d97706">Aplikasi &amp; Masalah Kebarangkalian Mudah</text>
    <rect x="22" y="42" width="136" height="112" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="90" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Cari Bil. Unsur</text>
    <text x="90" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">n(A) = P(A) x n(S)</text>
    <text x="90" y="118" text-anchor="middle" font-size="9" fill="#334155">atau n(S) = n(A) / P(A)</text>
    <rect x="167" y="42" width="136" height="112" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="235" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Jangkaan Kekerapan</text>
    <text x="235" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Jangkaan = P(A) x N</text>
    <text x="235" y="118" text-anchor="middle" font-size="9" fill="#334155">N = jumlah cubaan</text>
    <rect x="312" y="42" width="136" height="112" rx="10" fill="#fff1f2" stroke="#fda4af"/>
    <text x="380" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Kemas Kini Sampel</text>
    <text x="380" y="90" text-anchor="middle" font-size="9.5" fill="#0f172a">Tambah / keluar item:</text>
    <text x="380" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">ubah n(A) &amp; n(S)</text>
  </svg>`;
}

export const DIAGRAMS_M2_B12_B13 = {
  "m2-central-tendency": m2CentralTendency,
  "m2-outlier-frequency": m2OutlierFrequency,
  "m2-probability-sample": m2ProbabilitySample,
  "m2-complement-event": m2ComplementEvent,
  "m2-probability-apps": m2ProbabilityApps
};
