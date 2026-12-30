(function () {
  "use strict";

  var cache = {};
  var IMG_SRC_RE = /^(?:data:image\/(?:png|jpeg|jpg|webp|gif|svg\+xml);base64,|https:\/\/)/i;

  function extractJsonArray(html, varName) {
    var re = new RegExp("(?:const|let|var)\\s+" + varName + "\\s*=\\s*\\[");
    var m = re.exec(html);
    if (!m) return null;
    var start = m.index + m[0].length - 1;
    var depth = 0, inStr = false, q = "", esc = false;
    for (var i = start; i < html.length; i++) {
      var ch = html[i];
      if (inStr) {
        if (esc) { esc = false; continue; }
        if (ch === "\\") { esc = true; continue; }
        if (ch === q) inStr = false;
        continue;
      }
      if (ch === '"' || ch === "'") { inStr = true; q = ch; continue; }
      if (ch === "[") depth++;
      else if (ch === "]") {
        depth--;
        if (depth === 0) return html.slice(start, i + 1);
      }
    }
    return null;
  }

  function parseArrSafe(html, varName) {
    var raw = extractJsonArray(html, varName);
    if (!raw) return [];
    try {
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function extractMediaFromHtml(chunks) {
    var joined = chunks.filter(Boolean).join(" ");
    if (!joined || !/<(?:img|svg)\b/i.test(joined)) return [];
    var doc = new DOMParser().parseFromString(joined, "text/html");
    var out = [], seen = {};
    doc.querySelectorAll("img, svg").forEach(function (el) {
      if (out.length >= 4) return;
      if (el.tagName === "IMG") {
        var src = String(el.getAttribute("src") || "").trim();
        if (!IMG_SRC_RE.test(src) || seen[src]) return;
        seen[src] = true;
        out.push({ kind: "img", src: src, alt: String(el.getAttribute("alt") || "Rajah soalan").slice(0, 120) });
        return;
      }
      if (el.tagName === "svg" && !el.closest("svg svg")) {
        var clone = el.cloneNode(true);
        clone.querySelectorAll("script, foreignObject, iframe, object, embed, use, animate, set, animateTransform, animateMotion").forEach(function (n) { n.remove(); });
        clone.querySelectorAll("*").forEach(function (n) {
          Array.prototype.slice.call(n.attributes).forEach(function (a) {
            var lowName = a.name.toLowerCase();
            if (/^on/i.test(a.name) || lowName === "style" || ((lowName === "href" || lowName === "xlink:href") && !/^#/.test(String(a.value || "").trim()))) {
              n.removeAttribute(a.name);
            }
          });
        });
        Array.prototype.slice.call(clone.attributes).forEach(function (a) {
          var lowName = a.name.toLowerCase();
          if (/^on/i.test(a.name) || lowName === "style" || ((lowName === "href" || lowName === "xlink:href") && !/^#/.test(String(a.value || "").trim()))) {
            clone.removeAttribute(a.name);
          }
        });
        var ser = clone.outerHTML;
        if (ser && !seen[ser]) { seen[ser] = true; out.push({ kind: "svg", html: ser }); }
      }
    });
    return out;
  }

  function buildIndex(html) {
    var k1 = {}, k2 = {};
    parseArrSafe(html, "OBJECTIVE_QUESTIONS").forEach(function (oq, idx) {
      if (!oq) return;
      var media = extractMediaFromHtml([oq.stimulus_html, oq.context_html, oq.stimulus, oq.question, oq.stem_html, oq.stem, oq.prompt_html, oq.prompt]);
      if (!media.length) return;
      if (oq.id != null) k1[String(oq.id)] = media;
      k1["idx:" + String(oq.number || (idx + 1))] = media;
    });
    parseArrSafe(html, "SUBJECTIVE_QUESTIONS").forEach(function (sq, idx) {
      if (!sq) return;
      var chunks = [sq.context_html, sq.context, sq.stimulus_html];
      (Array.isArray(sq.subquestions) ? sq.subquestions : []).forEach(function (sb) {
        if (sb) chunks.push(sb.sub_stimulus_html, sb.label, sb.question, sb.prompt);
      });
      var media = extractMediaFromHtml(chunks);
      if (!media.length) return;
      if (sq.id != null) k2[String(sq.id)] = media;
      k2["idx:" + String(sq.number || (idx + 1))] = media;
    });
    return { k1: k1, k2: k2 };
  }

  function getAuthHeaders(isLocal) {
    var headers = { "Content-Type": isLocal ? "text/plain;charset=utf-8" : "application/json" };
    if (isLocal || !window.ETGuruApi || typeof window.ETGuruApi.getSb !== "function") {
      return Promise.resolve(headers);
    }
    var sb = window.ETGuruApi.getSb();
    if (!sb || !sb.auth || typeof sb.auth.getSession !== "function") {
      return Promise.resolve(headers);
    }
    return sb.auth.getSession().then(function (sessRes) {
      var jwt = sessRes && sessRes.data && sessRes.data.session ? sessRes.data.session.access_token : "";
      if (jwt) headers.Authorization = "Bearer " + jwt;
      return headers;
    }).catch(function () {
      return headers;
    });
  }

  function fetchQuizDiagrams(fileId) {
    var fid = String(fileId || "").trim();
    if (!fid) return Promise.resolve({ k1: {}, k2: {} });
    if (cache[fid]) return cache[fid];
    var cfg = window.ETUTOR_CONFIG || {};
    var host = (window.location && window.location.hostname) || "";
    var isLocal = /^(localhost|127\.0\.0\.1)$/i.test(host);
    var endpoint = isLocal ? "/api" : String(cfg.QUIZ_CLOUDFLARE_WORKER_URL || "").trim();
    if (!endpoint) return Promise.resolve({ k1: {}, k2: {} });

    var reqPromise = getAuthHeaders(isLocal).then(function (headers) {
      return fetch(endpoint, {
        method: "POST",
        headers: headers,
        body: JSON.stringify({ action: "getQuizHtml", fileId: fid, resetStart: false, autoResume: false })
      });
    }).then(function (r) {
      if (!r || !r.ok) return null;
      return r.json();
    }).then(function (data) {
      if (!data || !data.ok || !data.html) {
        if (cache[fid] === reqPromise) delete cache[fid];
        return { k1: {}, k2: {} };
      }
      return buildIndex(String(data.html));
    }).catch(function () {
      if (cache[fid] === reqPromise) delete cache[fid];
      return { k1: {}, k2: {} };
    });

    cache[fid] = reqPromise;
    return reqPromise;
  }

  function hydrateContainer(rootEl, fileId) {
    if (!rootEl || !fileId) return Promise.resolve();
    rootEl.setAttribute("data-diag-file", fileId);
    return fetchQuizDiagrams(fileId).then(function (map) {
      if (rootEl.getAttribute("data-diag-file") !== fileId) return;
      rootEl.querySelectorAll(".js-g-diag[data-paper]").forEach(function (slot) {
        var paper = slot.getAttribute("data-paper") === "k1" ? map.k1 : map.k2;
        var qid = slot.getAttribute("data-qid") || "";
        var qidx = slot.getAttribute("data-qidx") || "";
        var list = paper[qid] || (qidx ? paper["idx:" + qidx] : null);
        if (!list || !list.length) return;
        slot.textContent = "";
        list.forEach(function (m) {
          if (m.kind === "img") {
            var img = document.createElement("img");
            img.src = m.src;
            img.alt = m.alt || "Rajah soalan";
            slot.appendChild(img);
          } else if (m.kind === "svg") {
            var doc = new DOMParser().parseFromString(m.html, "text/html");
            var svg = doc.body.firstElementChild;
            if (svg && svg.tagName.toLowerCase() === "svg") slot.appendChild(document.importNode(svg, true));
          }
        });
        if (slot.childNodes.length) slot.hidden = false;
      });
    });
  }

  window.ETGuruDiagrams = { fetchQuizDiagrams: fetchQuizDiagrams, hydrateContainer: hydrateContainer };
})();
