(function () {
  "use strict";

  function buildClientFallbackContent(payload) {
    var isEn = payload.languageMode === "en";
    var dur = Math.max(15, Math.min(300, Math.round(Number(payload.durationMinutes) || 60)));
    var topic = payload.topicTitle || payload.subject;
    var sp0 = (payload.selectedSp && payload.selectedSp[0])
      ? payload.selectedSp[0].code + " " + payload.selectedSp[0].text
      : topic;
    var m1 = Math.max(3, Math.round(dur * 0.1));
    var m4 = Math.max(3, Math.round(dur * 0.15));
    var m2 = Math.max(4, Math.round((dur - m1 - m4) * 0.45));
    var m3 = dur - m1 - m2 - m4;
    return {
      tema_bidang: topic,
      tajuk_ringkas: topic,
      kemahiran_fokus: topic,
      objektif_pembelajaran: {
        umum: [
          (isEn ? "Explain and apply core concepts of " : "Menyatakan dan mengaplikasikan konsep ") + topic + ".",
          (isEn ? "Complete guided exercises for " : "Menyiapkan latihan berfokus bagi ") + sp0.slice(0, 90)
        ],
        kognitif: (isEn ? "Explain concepts of " : "Menjelaskan konsep ") + topic,
        psikomotor: isEn ? "Complete structured practice accurately." : "Menyelesaikan tugasan bertulis mengikut langkah betul.",
        afektif: isEn ? "Participate actively and work cooperatively." : "Menunjukkan sikap kerjasama dan fokus sepanjang sesi PdP."
      },
      kriteria_kejayaan: [isEn ? "Pupils complete at least 80% of practice tasks." : "Murid menyiapkan sekurang-kurangnya 80% latihan dengan tepat."],
      pengetahuan_sedia_ada: (isEn ? "Prior basics in " : "Asas pembelajaran terdahulu bagi ") + payload.subject,
      kemahiran_berfikir_kbat: isEn ? "Applying and analysing concepts in daily situations." : "Mengaplikasi dan menganalisis konsep dalam situasi harian.",
      emk: isEn ? ["Language", "Values"] : ["Bahasa", "Nilai Murni"],
      nilai_murni: isEn ? ["Cooperation", "Diligence"] : ["Kerjasama", "Ketelitian"],
      strategi_pak21: payload.pak21Strategies || ["Think-Pair-Share"],
      bbm: [isEn ? "Textbook & Worksheet" : "Buku Teks & Lembaran Kerja"],
      aktiviti_pdp: [
        { peringkat: isEn ? "Set Induction" : "Set Induksi", minit: m1, tajuk_langkah: isEn ? "Warm-up Hook" : "Imbasan Awal", aktiviti_guru: isEn ? "Teacher asks warm-up questions." : "Guru mengemukakan soalan imbasan.", aktiviti_murid: isEn ? "Pupils respond." : "Murid memberi respons.", bbm: "-", organisasi_kelas: isEn ? "Class" : "Kelas" },
        { peringkat: isEn ? "Activity 1" : "Aktiviti 1", minit: m2, tajuk_langkah: isEn ? "Concept & Modelling" : "Penerangan & Contoh", aktiviti_guru: isEn ? "Teacher explains " + sp0.slice(0, 70) : "Guru menerangkan " + sp0.slice(0, 70), aktiviti_murid: isEn ? "Pupils take notes." : "Murid mencatat nota.", bbm: isEn ? "Textbook" : "Buku Teks", organisasi_kelas: isEn ? "Class" : "Kelas" },
        { peringkat: isEn ? "Activity 2" : "Aktiviti 2", minit: m3, tajuk_langkah: isEn ? "Guided Practice" : "Latihan Berbimbing", aktiviti_guru: isEn ? "Teacher facilitates group tasks." : "Guru membimbing aktiviti kumpulan.", aktiviti_murid: isEn ? "Pupils solve tasks." : "Murid menyiapkan tugasan.", bbm: isEn ? "Worksheet" : "Modul", organisasi_kelas: isEn ? "Group" : "Kumpulan" },
        { peringkat: isEn ? "Closure" : "Penutup", minit: m4, tajuk_langkah: isEn ? "Summary" : "Rumusan", aktiviti_guru: isEn ? "Teacher summarises lesson." : "Guru merumuskan isi pelajaran.", aktiviti_murid: isEn ? "Pupils reflect." : "Murid membuat refleksi.", bbm: "-", organisasi_kelas: isEn ? "Class" : "Kelas" }
      ],
      pentaksiran_pbd: { kaedah: isEn ? "Observation & Practice" : "Pemerhatian & Semakan Latihan", sasaran_tp: "TP3 – TP4" },
      templat_refleksi: { draf_refleksi: "___ / ___ murid menguasai objektif pembelajaran.", draf_intervensi: "___ murid diberikan bimbingan susulan." }
    };
  }

  window.ETGuruRphFallback = { buildClientFallbackContent: buildClientFallbackContent };
})();
