/**
 * config.js
 * Konfigurasi Endpoint Backend (Cloudflare Worker/R2, Supabase) & Tetapan Jualan untuk domain etutor.my.
 */
window.ETUTOR_CONFIG = {
  // Endpoint Utama Cloudflare Worker + R2 untuk Katalog & Muatan Set Soalan Klon/Percubaan (<150ms)
  QUIZ_CLOUDFLARE_WORKER_URL: "https://etutor-quiz-api.hanismathussin96.workers.dev",
  BRAND_NAME: "eTutor.my",

  // Konfigurasi Supabase (Auth + PostgreSQL Cloud Sync & Leaderboard):
  // Kosongkan ("") untuk mod pratonton lokal; isi kedua-duanya untuk aktifkan Supabase serta-merta.
  SUPABASE_URL: "https://ktesekiguardgfdgrmlp.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_-VuEWlM2SSKoAelLidXZyw_et9gDZnW",

  // Endpoint Pelayan Cikgu AI SPM (Utama: Supabase Edge Function -> Sandaran Darurat: Modal GPU Qwen 3.5)
  CIKGU_CHATBOT_ENABLED: true,
  GA4_MEASUREMENT_ID: "",
  CLARITY_PROJECT_ID: "",
  CIKGU_SUPABASE_EDGE_URL: "https://ktesekiguardgfdgrmlp.supabase.co/functions/v1/cikgu-semak",
  CIKGU_MODAL_GPU_URL: "https://hanismathussin96--cikgu-ai-spm.modal.run",
  CIKGU_HF_MODEL_REPO: "https://huggingface.co/BITMH/cikgu-spm-qwen35-gguf",

  // Suis Utama Mod Akses Portal:
  //   true  = Mod Akses Terbuka (Log Masuk OFF & Pakej Harga OFF — pelajar terus masuk Bank Soalan)
  //   false = Mod Langganan Berdaftar (Log Masuk PIN + Had 2 Peranti + Pakej Harga ON)
  // Boleh juga ditukar terus secara langsung melalui Panel Kawalan Admin (#admin) pada tahun hadapan.
  OPEN_ACCESS_MODE: true,

  // Promosi Kemuncak SPM 2026: true = semua 199 bab Nota Interaktif 0 Token (Percuma sehingga 31 Dis 2026);
  // Bermula 1 Jan 2027: Bab 1–3 kekal Percuma (0 Token), Bab 4+ = 1 Token (buka kekal).
  NOTA_FREE_PROMO_MODE: true,
  // Tarikh luput automatik promosi 0 Token Nota Interaktif (waktu Malaysia UTC+08:00).
  NOTA_FREE_PROMO_UNTIL: "2026-12-31T23:59:59+08:00",
  // Peraturan 1 Token Bab 4+ (Nota & Cikgu Ajar) serta kempen 5/hari tanpa had bulanan (Jan 2027):
  CONTENT_TOKEN_RULES_START: "2027-01-01T00:00:00+08:00",
  FREE_CHAPTER_MAX: 3,
  UNLIMITED_MONTHLY_FREE_PROMO_START: "2027-01-01T00:00:00+08:00",
  UNLIMITED_MONTHLY_FREE_PROMO_END: "2027-01-31T23:59:59+08:00",

  // Google Sign-In untuk Cloud Sync (pilihan). Kosongkan = hanya e-mel OTP.
  // Isi dengan OAuth Web Client ID (https://console.cloud.google.com/apis/credentials, Authorized JS origin: https://etutor.my).
  GOOGLE_CLIENT_ID: "610931574453-20o71gsc6fk7brnv9evgcb5tr4i4p289.apps.googleusercontent.com",

  SUPPORT_CONTACT: "Sokongan WhatsApp Admin eTutor.my (013-732 7696)",
  SUPPORT_EMAIL: "support@etutor.my",
  ADMIN_EMAIL: "admin@etutor.my",
  ADMIN_WHATSAPP_DISPLAY: "013-732 7696",

  // Tetapan Penutupan Jualan & Sokongan Langsung WhatsApp Admin (format antarabangsa tanpa '+'):
  SALES_WHATSAPP: "60137327696",
  PAYMENT_URL: "",

  // Polisi Gedung Aplikasi (Apple Guideline 3.1.1 & 3.1.3(b)):
  // Kekalkan false supaya borang tebus baucar kekal tersembunyi dalam binaan asli Capacitor (App Store / Play Store).
  allowNativeVoucher: false,

  // Senarai Subjek Standard SPM (digabungkan secara dinamik dengan subjek sebenar di Google Drive)
  DEFAULT_SUBJECTS: [
    "Bahasa Melayu",
    "Bahasa Inggeris",
    "Sejarah",
    "Matematik",
    "Sains",
    "Pendidikan Islam",
    "Pendidikan Moral",
    "Prinsip Perakaunan",
    "Perniagaan",
    "Ekonomi",
    "Sains Komputer",
    "Geografi",
    "Tasawwur Islam",
    "Biologi",
    "Fizik",
    "Kimia",
    "Matematik Tambahan",
    "Sains Sukan",
    "Sains Rumah Tangga",
    "Pendidikan Al-Quran dan As-Sunnah",
    "Reka Cipta",
    "Usul al-Din",
    "Bahasa Arab"
  ],

  PRICING_PLANS: {
    tokenStarter: {
      code: "PEK_CUBA_45",
      name: "Pek Cuba — 65 Token AI (45 + 20 Bonus)",
      price: "RM 5",
      tokens: 65,
      period: "Bonus +20 Token • Tiada Tarikh Luput (T1–T5)"
    },
    tokenFocus: {
      code: "PEK_FOKUS_160",
      name: "Pek Fokus — 220 Token AI (160 + 60 Bonus)",
      price: "RM 15",
      tokens: 220,
      period: "Bonus +60 Token • Tiada Tarikh Luput (T1–T5)"
    },
    tokenSprint: {
      code: "PEK_PECUTAN_500",
      name: "Pek Pecutan — 700 Token AI (500 + 200 Bonus)",
      price: "RM 39",
      tokens: 700,
      period: "Bonus +200 Token • 5.6 sen / token • Tiada Tarikh Luput"
    }
  }
};
