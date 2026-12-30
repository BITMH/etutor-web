(function (root) {
  "use strict";

  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var i = 0; i < 256; i++) {
      var c = i;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function u16(v) { return [v & 0xff, (v >>> 8) & 0xff]; }
  function u32(v) { return [v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff]; }

  function buildZip(entries) {
    var enc = new TextEncoder();
    var localParts = [];
    var centralParts = [];
    var offset = 0;
    for (var i = 0; i < entries.length; i++) {
      var nameBytes = enc.encode(entries[i].name);
      var dataBytes = enc.encode(entries[i].data);
      var crc = crc32(dataBytes);
      var lf = new Uint8Array(30 + nameBytes.length);
      lf.set([0x50, 0x4b, 0x03, 0x04, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0], 0);
      lf.set(u32(crc), 14);
      lf.set(u32(dataBytes.length), 18);
      lf.set(u32(dataBytes.length), 22);
      lf.set(u16(nameBytes.length), 26);
      lf.set(u16(0), 28);
      lf.set(nameBytes, 30);
      localParts.push(lf, dataBytes);

      var cd = new Uint8Array(46 + nameBytes.length);
      cd.set([0x50, 0x4b, 0x01, 0x02, 20, 0, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0], 0);
      cd.set(u32(crc), 16);
      cd.set(u32(dataBytes.length), 20);
      cd.set(u32(dataBytes.length), 24);
      cd.set(u16(nameBytes.length), 28);
      cd.set(u32(offset), 42);
      cd.set(nameBytes, 46);
      centralParts.push(cd);
      offset += lf.length + dataBytes.length;
    }
    var cdSize = centralParts.reduce(function (s, p) { return s + p.length; }, 0);
    var eocd = new Uint8Array(22);
    eocd.set([0x50, 0x4b, 0x05, 0x06, 0, 0, 0, 0], 0);
    eocd.set(u16(entries.length), 8);
    eocd.set(u16(entries.length), 10);
    eocd.set(u32(cdSize), 12);
    eocd.set(u32(offset), 16);

    var total = offset + cdSize + 22;
    var out = new Uint8Array(total);
    var pos = 0;
    localParts.concat(centralParts, [eocd]).forEach(function (part) {
      out.set(part, pos);
      pos += part.length;
    });
    return out;
  }

  function escXml(s) {
    return String(s == null ? "" : s)
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, " ")
      .replace(/[\uFFFE\uFFFF]/g, "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  }

  function wPara(text, opts) {
    var o = opts || {};
    var pPr = o.center ? '<w:pPr><w:jc w:val="center"/></w:pPr>' : "";
    var rPr = "<w:rPr>" + (o.bold ? "<w:b/>" : "") + (o.size ? '<w:sz w:val="' + o.size + '"/>' : '<w:sz w:val="20"/>') + "</w:rPr>";
    var lines = String(text || "-").split(/\r?\n/);
    var runs = lines.map(function (ln, idx) {
      return (idx > 0 ? "<w:br/>" : "") + "<w:t xml:space=\"preserve\">" + escXml(ln) + "</w:t>";
    }).join("");
    return "<w:p>" + pPr + "<w:r>" + rPr + runs + "</w:r></w:p>";
  }

  function wCell(innerXml, widthDxa, shade) {
    var sh = shade ? '<w:shd w:val="clear" w:color="auto" w:fill="' + shade + '"/>' : "";
    return '<w:tc><w:tcPr><w:tcW w:w="' + widthDxa + '" w:type="dxa"/>' + sh + "</w:tcPr>" + innerXml + "</w:tc>";
  }

  function wTable(rowsXml) {
    var borders = '<w:tblBorders><w:top w:val="single" w:sz="6" w:color="334155"/><w:left w:val="single" w:sz="6" w:color="334155"/><w:bottom w:val="single" w:sz="6" w:color="334155"/><w:right w:val="single" w:sz="6" w:color="334155"/><w:insideH w:val="single" w:sz="4" w:color="94A3B8"/><w:insideV w:val="single" w:sz="4" w:color="94A3B8"/></w:tblBorders>';
    return '<w:tbl><w:tblPr><w:tblW w:w="9600" w:type="dxa"/>' + borders + '<w:tblCellMar><w:top w:w="90" w:type="dxa"/><w:left w:w="120" w:type="dxa"/><w:bottom w:w="90" w:type="dxa"/><w:right w:w="120" w:type="dxa"/></w:tblCellMar></w:tblPr>' + rowsXml + "</w:tbl>";
  }

  function formDisplay(code, isEn) {
    var c = String(code || "").toUpperCase();
    if (c.indexOf("THN") === 0) return (isEn ? "Year " : "Tahun ") + c.replace(/\D/g, "");
    return (isEn ? "Form " : "Tingkatan ") + (c.replace(/\D/g, "") || "5");
  }

  function buildDocumentXml(rec, profile) {
    var isEn = rec.languageMode === "en";
    var isPrak = rec.templateMode === "praktikum_lengkap";
    var c = rec.rphContent || {};
    var ref = rec.reflectionData || {};
    var prof = profile || {};
    var skTxt = (rec.selectedSk || []).map(function (s) { return s.code + " " + s.title; }).join("\n") || "-";
    var spTxt = (rec.selectedSp || []).map(function (s) { return s.code + " " + s.text; }).join("\n") || "-";
    var obj = c.objektif_pembelajaran || {};
    var objTxt = isPrak
      ? ("Kognitif: " + (obj.kognitif || "-") + "\nPsikomotor: " + (obj.psikomotor || "-") + "\nAfektif: " + (obj.afektif || "-"))
      : ((obj.umum || []).map(function (x, i) { return (i + 1) + ". " + x; }).join("\n") || "-");
    var critTxt = (c.kriteria_kejayaan || []).map(function (x, i) { return (i + 1) + ". " + x; }).join("\n") || "-";
    var timeTxt = (rec.startTime && rec.endTime) ? (rec.startTime + " - " + rec.endTime + " (" + rec.durationMinutes + " min)") : (rec.durationMinutes + " minit");

    var title = isPrak
      ? (isEn ? "DAILY LESSON PLAN (PRACTICUM / FULL FORMAT)" : "RANCANGAN PENGAJARAN HARIAN (FORMAT LENGKAP / PENCERAPAN)")
      : (isEn ? "DAILY LESSON PLAN (MOE e-RPH 2025)" : "RANCANGAN PENGAJARAN HARIAN (e-RPH KPM 2025)");

    var metaRows = [
      [isEn ? "Week / Date" : "Minggu / Tarikh", "Minggu " + (rec.weekNo || 1) + " • " + (rec.lessonDate || "-")],
      [isEn ? "Subject / Curriculum" : "Mata Pelajaran / Kurikulum", (rec.subject || "-") + " (" + (rec.curriculum || "KSSM") + " • " + formDisplay(rec.formCode, isEn) + ")"],
      [isEn ? "Class / Time" : "Kelas / Masa", (rec.className || "-") + " • " + timeTxt],
      [isEn ? "Topic / Theme" : "Tema / Bidang / Tajuk", (c.tema_bidang || rec.topicTitle || "-")],
      [isEn ? "Content Standard" : "Standard Kandungan", skTxt],
      [isEn ? "Learning Standard" : "Standard Pembelajaran", spTxt],
      [isEn ? "Learning Objectives" : "Objektif Pembelajaran", objTxt],
      [isEn ? "Success Criteria" : "Kriteria Kejayaan", critTxt],
      [isEn ? "Prior Knowledge / KBAT" : "Pengetahuan Sedia Ada / KBAT", (c.pengetahuan_sedia_ada || "-") + "\nKBAT: " + (c.kemahiran_berfikir_kbat || "-")],
      [isEn ? "EMK / Values / BBM" : "EMK / Nilai Murni / BBM", "EMK: " + ((c.emk || []).join(", ") || "-") + "\nBBM: " + ((c.bbm || []).join(", ") || "-")]
    ].map(function (r) {
      return "<w:tr>" + wCell(wPara(r[0], { bold: true }), 2600, "F1F5F9") + wCell(wPara(r[1]), 7000, "") + "</w:tr>";
    }).join("");

    var steps = Array.isArray(c.aktiviti_pdp) ? c.aktiviti_pdp : [];
    var actHdr = "<w:tr>" +
      wCell(wPara(isEn ? "Stage / Time" : "Peringkat / Masa", { bold: true }), 1500, "E2E8F0") +
      wCell(wPara(isEn ? "Teacher Activity" : "Aktiviti Guru", { bold: true }), 3000, "E2E8F0") +
      wCell(wPara(isEn ? "Pupil Activity" : "Aktiviti Murid", { bold: true }), 3000, "E2E8F0") +
      wCell(wPara(isEn ? "BBM / Org" : "BBM / Org", { bold: true }), 2100, "E2E8F0") +
      "</w:tr>";
    var actRows = steps.map(function (st) {
      return "<w:tr>" +
        wCell(wPara(st.peringkat + "\n(" + st.minit + " min)", { bold: true }), 1500, "") +
        wCell(wPara(st.tajuk_langkah + "\n" + st.aktiviti_guru), 3000, "") +
        wCell(wPara(st.aktiviti_murid), 3000, "") +
        wCell(wPara((st.bbm || "-") + "\n[" + (st.organisasi_kelas || "-") + "]"), 2100, "") +
        "</w:tr>";
    }).join("");

    var reflTxt = isPrak
      ? ("Pemerhatian: " + (ref.pemerhatian || "-") + "\nPenilaian: " + (ref.penilaian || "-") + "\nTindakan Jangka Pendek: " + (ref.tindakanPendek || "-") + "\nTindakan Jangka Panjang: " + (ref.tindakanPanjang || "-"))
      : ((ref.refleksi || (c.templat_refleksi && c.templat_refleksi.draf_refleksi) || "-") + "\nIntervensi: " + (ref.intervensi || (c.templat_refleksi && c.templat_refleksi.draf_intervensi) || "-"));
    var pbdTxt = c.pentaksiran_pbd ? (c.pentaksiran_pbd.kaedah + " (Sasaran: " + c.pentaksiran_pbd.sasaran_tp + ")") : "-";
    var footRows =
      "<w:tr>" + wCell(wPara(isEn ? "PBD Assessment" : "Pentaksiran (PBD)", { bold: true }), 2600, "F1F5F9") + wCell(wPara(pbdTxt), 7000, "") + "</w:tr>" +
      "<w:tr>" + wCell(wPara(isEn ? "Reflection & Intervention" : "Refleksi & Intervensi", { bold: true }), 2600, "F1F5F9") + wCell(wPara(reflTxt), 7000, "") + "</w:tr>";

    var signLine = "\nDisediakan oleh: " + (prof.displayName || "Guru Mata Pelajaran") + " (" + (prof.schoolName || "Sekolah") + ")     |     Disemak oleh: Pentadbir / Penyelia";

    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
      wPara(title, { bold: true, center: true, size: 24 }) +
      wPara((prof.schoolName || "eTutor.my e-RPH") + " • " + (prof.displayName || ""), { center: true, size: 18 }) +
      wTable(metaRows) +
      wPara(isEn ? "Teaching & Learning Activities" : "Aktiviti Pengajaran dan Pembelajaran (PdP)", { bold: true, size: 22 }) +
      wTable(actHdr + actRows) +
      wTable(footRows) +
      wPara(signLine, { size: 18 }) +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720"/></w:sectPr>' +
      "</w:body></w:document>";
  }

  function buildDocxUint8Array(rec, profile) {
    var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
    return buildZip([
      { name: "[Content_Types].xml", data: contentTypes },
      { name: "_rels/.rels", data: rels },
      { name: "word/document.xml", data: buildDocumentXml(rec, profile) }
    ]);
  }

  function downloadDocx(rec, profile) {
    var bytes = buildDocxUint8Array(rec, profile);
    var blob = new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
    var slug = function (s) { return String(s || "RPH").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 28); };
    var fname = "MINGGU_" + (rec.weekNo || 1) + "_RPH_" + slug(rec.className || rec.formCode) + "_" + slug(rec.subject) + "_" + (rec.lessonDate || String(new Date().getFullYear())) + ".docx";
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    return fname;
  }

  function buildDelimaCopyText(rec) {
    var isPrak = rec.templateMode === "praktikum_lengkap";
    var c = rec.rphContent || {};
    var ref = rec.reflectionData || {};
    var objPemb = c.objektif_pembelajaran || {};
    var obj = isPrak
      ? ("Kognitif: " + (objPemb.kognitif || "-") + "; Psikomotor: " + (objPemb.psikomotor || "-") + "; Afektif: " + (objPemb.afektif || "-"))
      : ((objPemb.umum || []).join("; ") || "-");
    var acts = (c.aktiviti_pdp || []).map(function (s) {
      return s.peringkat + " (" + s.minit + "m): " + s.aktiviti_guru + " / " + s.aktiviti_murid;
    }).join(" | ");
    var reflTxt = isPrak
      ? ("Pemerhatian: " + (ref.pemerhatian || "-") + "; Penilaian: " + (ref.penilaian || "-"))
      : (ref.refleksi || (c.templat_refleksi && c.templat_refleksi.draf_refleksi) || "-");
    var intvTxt = isPrak
      ? ("Tindakan Jangka Pendek: " + (ref.tindakanPendek || "-") + "; Tindakan Jangka Panjang: " + (ref.tindakanPanjang || "-"))
      : (ref.intervensi || (c.templat_refleksi && c.templat_refleksi.draf_intervensi) || "-");
    return [
      "MINGGU: " + (rec.weekNo || 1) + " | TARIKH: " + (rec.lessonDate || "-"),
      "SUBJEK: " + (rec.subject || "-") + " | KELAS: " + (rec.className || "-") + " | MASA: " + (rec.durationMinutes || 60) + " minit",
      "TEMA/TAJUK: " + (c.tema_bidang || rec.topicTitle || "-"),
      "SK: " + ((rec.selectedSk || []).map(function (s) { return s.code + " " + s.title; }).join("; ") || "-"),
      "SP: " + ((rec.selectedSp || []).map(function (s) { return s.code + " " + s.text; }).join("; ") || "-"),
      "OBJEKTIF: " + obj,
      "AKTIVITI PdP: " + (acts || "-"),
      "BBM/KBAT: " + ((c.bbm || []).join(", ") || "-") + " | KBAT: " + (c.kemahiran_berfikir_kbat || "-"),
      "REFLEKSI: " + reflTxt,
      "INTERVENSI: " + intvTxt
    ].join("\n");
  }

  var api = { buildDocxUint8Array: buildDocxUint8Array, downloadDocx: downloadDocx, buildDelimaCopyText: buildDelimaCopyText };
  root.ETGuruRphDocx = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
