import { CikguFailoverClient } from "../integrations/cikgu-ai/api/failover-client.js";

export class ClassroomAiTutor {
  constructor(els) {
    this.els = els;
    this.client = new CikguFailoverClient();
    this.chapter = null;
    this.lesson = null;
    this.zoneNum = 1;
    this.history = [];
    this.busy = false;
    this._contextKey = "";
    this._reqSeq = 0;
    this._bind();
  }

  _bind() {
    this.els.btnClose.addEventListener("click", () => this.close());
    this.els.form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const q = (this.els.input.value || "").trim();
      if (!q || this.busy) return;
      this.els.input.value = "";
      this.ask(q);
    });
    this.els.chips.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-ask]");
      if (!btn || this.busy) return;
      this.ask(btn.getAttribute("data-ask"));
    });
  }

  setContext(chapter, lesson, cardNum) {
    const nextKey = chapter && lesson
      ? `${chapter.chapterId || `${chapter.subject || ""}-${chapter.form || ""}-${chapter.bab || ""}`}:${lesson.id || lesson.code || ""}`
      : "";
    if (nextKey !== this._contextKey) {
      this._contextKey = nextKey;
      this._reqSeq += 1;
      this.history = [];
      if (this.els && this.els.messages) {
        this.els.messages.innerHTML = "";
      }
      this.busy = false;
      if (this.els && this.els.sendBtn) {
        this.els.sendBtn.disabled = false;
      }
    }
    this.chapter = chapter;
    this.lesson = lesson;
    const maxCards = lesson && Array.isArray(lesson.cards) ? lesson.cards.length : 8;
    this.zoneNum = Math.max(1, Math.min(maxCards, Number(cardNum) || 1));
    if (this.els.ctxLabel && chapter && lesson) {
      this.els.ctxLabel.textContent = `${chapter.subject} T${chapter.form} · ${lesson.code} · Kad ${this.zoneNum}`;
    }
  }

  open(cardNum) {
    if (cardNum) this.setContext(this.chapter, this.lesson, cardNum);
    this.els.drawer.hidden = false;
    if (!this.els.messages.children.length && this.lesson) {
      this._appendBubble(
        `Hai! Saya Cikgu AI untuk kelas ${this.lesson.code}: ${this.lesson.title}. Kamu boleh tanya apa sahaja tentang Kad ${this.zoneNum} atau mana-mana langkah di papan.`,
        false
      );
    }
    this.els.input.focus();
  }

  close() {
    this.els.drawer.hidden = true;
  }

  _buildScreenContext() {
    if (!this.chapter || !this.lesson) return "";
    if (Array.isArray(this.lesson.cards)) {
      const c = this.lesson.cards[this.zoneNum - 1] || this.lesson.cards[0];
      if (!c) return "";
      const extras = [];
      if (c.hook) extras.push("Hook: " + c.hook);
      if (Array.isArray(c.objectives) && c.objectives.length) {
        extras.push("Objektif: " + c.objectives.join(" | "));
      }
      if (Array.isArray(c.facts) && c.facts.length) {
        extras.push(
          "Fakta: " +
          c.facts.map((f) => (typeof f === "string" ? f : `${f.lead || ""} ${f.text || ""}`.trim())).join(" | ")
        );
      }
      if (Array.isArray(c.events) && c.events.length) {
        extras.push("Garis Masa: " + c.events.map((e) => `${e.year} ${e.label}: ${e.detail}`).join(" | "));
      }
      if (Array.isArray(c.meta) && c.meta.length) {
        extras.push("Profil: " + c.meta.map((m) => `${m.label}: ${m.value}`).join(" | "));
      }
      if (Array.isArray(c.clauses) && c.clauses.length) {
        extras.push("Sumber: " + c.clauses.map((cl) => `${cl.clause}: ${cl.text}`).join(" | "));
      }
      if (Array.isArray(c.chain) && c.chain.length) {
        extras.push("Sebab & Akibat: " + c.chain.map((it) => `${it.step || ""}: ${it.text || ""}`.trim()).join(" -> "));
      }
      if (Array.isArray(c.rows) && c.rows.length) {
        const cols = Array.isArray(c.columns) && c.columns.length >= 2 ? c.columns : ["Perkara A", "Perkara B"];
        extras.push(
          `Banding Beza (${cols[0]} vs ${cols[1]}): ` +
          c.rows.map((r) => `${r.aspect}: ${r.left} / ${r.right}`).join(" | ")
        );
      }
      if (c.question) {
        extras.push(`Soalan Kertas 2${c.marks ? ` (${c.marks})` : ""}: ${c.question}`);
      }
      if (Array.isArray(c.steps) && c.steps.length) {
        extras.push(
          "Skema/Langkah: " +
          c.steps.map((s) => `[${s.code || "F"}] ${s.label || ""} ${s.text || ""}`.trim()).join(" | ")
        );
      }
      if (c.tip) extras.push("Tip Skor: " + c.tip);
      if (c.q) extras.push("Soalan: " + c.q);
      if (Array.isArray(c.options) && c.options.length) {
        extras.push("Pilihan: " + c.options.map((opt, idx) => `${String.fromCharCode(65 + idx)}. ${opt}`).join(" | "));
      }
      if (Array.isArray(c.takeaways) && c.takeaways.length) extras.push("Rumusan: " + c.takeaways.join(" | "));
      if (c.examReminder) extras.push("Fokus SPM: " + c.examReminder);
      if (c.mnemonic) extras.push("Tip Ingat: " + c.mnemonic);
      if (c.analogy) extras.push("Analogi: " + c.analogy);
      return [
        `Subjek: ${this.chapter.subject} Tingkatan ${this.chapter.form} Bab ${this.chapter.bab}`,
        `Kelas Aktif: ${this.lesson.code} - ${this.lesson.title} (${this.lesson.pages})`,
        `Fokus Kad: Kad ${this.zoneNum} (${c.tag || ""} - ${c.title || ""})`,
        extras.join("\n")
      ].join("\n").slice(0, 4000);
    }
    const zMap = [1, 2, 2, 3, 3, 4, 4, 5];
    const zIdx = zMap[this.zoneNum - 1] || 1;
    const z = this.lesson.zones[`z${zIdx}`] || this.lesson.zones.z2;
    const extras = [];
    if (this.zoneNum === 1 && z.hook) extras.push("Set Induksi: " + z.hook);
    if (this.zoneNum === 2 && z.formulaBox) extras.push("Formula: " + z.formulaBox);
    if (this.zoneNum === 3 && Array.isArray(z.concepts)) extras.push("Konsep: " + z.concepts.map((c) => `${c.term}: ${c.desc}`).join(" | "));
    if ((this.zoneNum === 4 || this.zoneNum === 5) && Array.isArray(z.examples)) {
      const ex = z.examples[this.zoneNum - 4];
      if (ex) extras.push(`Contoh: ${ex.title} -> ${ex.problem} (Jawapan: ${ex.answer})`);
    }
    if ((this.zoneNum === 6 || this.zoneNum === 7) && Array.isArray(z.checks)) {
      const chk = z.checks[this.zoneNum - 6];
      if (chk) extras.push(`Semak Faham: ${chk.q}`);
    }
    if (this.zoneNum === 8 && Array.isArray(z.takeaways)) extras.push("Rumusan: " + z.takeaways.join(" | "));
    return [
      `Subjek: ${this.chapter.subject} Tingkatan ${this.chapter.form} Bab ${this.chapter.bab}`,
      `Kelas Aktif: ${this.lesson.code} - ${this.lesson.title} (${this.lesson.pages})`,
      `Fokus Kad: Kad ${this.zoneNum} (${z.tag} - ${z.title})`,
      extras.join("\n")
    ].join("\n").slice(0, 4000);
  }

  _appendBubble(text, isUser) {
    const div = document.createElement("div");
    div.className = `ca-ai-msg ${isUser ? "is-user" : "is-bot"}`;
    div.textContent = text;
    this.els.messages.appendChild(div);
    this.els.messages.scrollTop = this.els.messages.scrollHeight;
    return div;
  }

  async ask(question) {
    this.open();
    const reqSeq = this._reqSeq;
    this._appendBubble(question, true);
    const botEl = this._appendBubble("Cikgu sedang meneliti papan kelas...", false);
    this.busy = true;
    this.els.sendBtn.disabled = true;

    let raw = "";
    try {
      await this.client.streamSemak(
        {
          subjek: (this.chapter && this.chapter.subject) || "Matematik",
          mod: "bimbing_kerja_sekolah",
          tahap_bimbingan: "bimbing",
          soalan: question,
          jawapan_pelajar: "",
          konteks_skrin: this._buildScreenContext(),
          nama_pelajar: "",
          sesi_sudah_sapa: true,
          sejarah_sembang: this.history.slice(-6),
          markah_penuh: 4
        },
        {
          onToken: (tok) => {
            if (reqSeq !== this._reqSeq) return;
            raw += tok;
            botEl.textContent = raw;
            this.els.messages.scrollTop = this.els.messages.scrollHeight;
          }
        }
      );
      if (reqSeq !== this._reqSeq) return;
      if (raw.trim()) {
        this.history.push(
          { role: "user", content: question.slice(0, 350) },
          { role: "assistant", content: raw.trim().slice(0, 600) }
        );
      } else {
        botEl.textContent = "Maaf, tiada respons diterima daripada Cikgu AI. Sila cuba lagi.";
      }
    } catch (err) {
      if (reqSeq !== this._reqSeq) return;
      botEl.textContent = err && err.message ? err.message : "Maaf, pelayan Cikgu AI sibuk sebentar. Cuba lagi sebentar lagi.";
    } finally {
      if (reqSeq === this._reqSeq) {
        this.busy = false;
        this.els.sendBtn.disabled = false;
      }
    }
  }
}
