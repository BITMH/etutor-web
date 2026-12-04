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
      if (Array.isArray(c.facts)) extras.push("Fakta: " + c.facts.map((f) => `${f.lead || ""} ${f.text || ""}`.trim()).join(" | "));
      if (Array.isArray(c.events)) extras.push("Garis Masa: " + c.events.map((e) => `${e.year} ${e.label}: ${e.detail}`).join(" | "));
      if (Array.isArray(c.meta)) extras.push("Profil: " + c.meta.map((m) => `${m.label}: ${m.value}`).join(" | "));
      if (Array.isArray(c.clauses)) extras.push("Sumber: " + c.clauses.map((cl) => `${cl.clause}: ${cl.text}`).join(" | "));
      if (c.q) extras.push("Soalan: " + c.q);
      if (Array.isArray(c.takeaways)) extras.push("Rumusan: " + c.takeaways.join(" | "));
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
            raw += tok;
            botEl.textContent = raw;
            this.els.messages.scrollTop = this.els.messages.scrollHeight;
          }
        }
      );
      if (raw.trim()) {
        this.history.push(
          { role: "user", content: question.slice(0, 350) },
          { role: "assistant", content: raw.trim().slice(0, 600) }
        );
      }
    } catch (err) {
      botEl.textContent = err && err.message ? err.message : "Maaf, pelayan Cikgu AI sibuk sebentar. Cuba lagi sebentar lagi.";
    } finally {
      this.busy = false;
      this.els.sendBtn.disabled = false;
    }
  }
}
