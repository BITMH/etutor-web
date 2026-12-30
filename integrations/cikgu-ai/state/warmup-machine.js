/**
 * public-web/integrations/cikgu-ai/state/warmup-machine.js
 * Mesin Keadaan 4-Fasa untuk Trik UX "Silent Pre-Warm + Hai Cikgu".
 * Menghapuskan persepsi menunggu cold-start kontena dengan memulakan pemanasan senyap
 * sebaik halaman dibuka dan memaparkan dialog naratif guru masuk kelas jika masih sedang bangun.
 */

const NARRATIVE_STEPS = [
  "Sekejap ya, Cikgu tengah melangkah masuk ke kelas...",
  "Cikgu tengah buka Buku Teks KSSM dan rekod pemarkahan LPM...",
  "Menyediakan skema 23 subjek dan pen merah pemeriksa..."
];

export class WarmupStateMachine {
  constructor(client, onStateChange) {
    this.client = client;
    this.onStateChange = onStateChange;
    this.status = "idle"; // idle | warming | ready | offline
    this.narrativeText = "Klik 'Hai Cikgu!' untuk mula menyemak jawapan atau bertanya topik buku teks.";
    this._narrativeTimer = null;
    this._pollTimer = null;
    this._silentPromise = null;
    this._greetPromise = null;
    this._stepIdx = 0;
  }

  _emit(extra = {}) {
    if (this.onStateChange) {
      this.onStateChange({
        status: this.status,
        narrativeText: this.narrativeText,
        tier: this.client.activeTier,
        telemetry: this.client.lastTelemetry,
        ...extra
      });
    }
  }

  async triggerSilentPrewarm() {
    if (this.status === "ready" || this.status === "warming") {
      return this.status === "ready";
    }
    if (this._silentPromise) return this._silentPromise;
    this._silentPromise = (async () => {
      try {
        for (let attempt = 0; attempt < 5; attempt++) {
          if (this.status === "ready" || this.status === "warming") {
            return this.status === "ready";
          }
          const res = await this.client.warmup();
          if (this.status === "ready") return true;
          if (res.ready) {
            this._clearTimers();
            this.status = "ready";
            this.narrativeText =
              "Cikgu dah sedia di meja! Pilih subjek dan hantar soalan atau jawapan kamu.";
            this._emit();
            return true;
          }
          if (this.status === "warming") return false;
          if (!res.waking) break;
          await new Promise((r) => setTimeout(r, 1500));
        }
        return false;
      } finally {
        this._silentPromise = null;
      }
    })();
    return this._silentPromise;
  }

  async greetCikgu() {
    if (this.status === "ready") {
      this._emit();
      return true;
    }
    if (this._greetPromise) return this._greetPromise;

    this._greetPromise = (async () => {
      try {
        this.status = "warming";
        this._stepIdx = 0;
        this.narrativeText = NARRATIVE_STEPS[0];
        this._emit();

        this._clearTimers();
        this._narrativeTimer = setInterval(() => {
          if (this.status === "ready") {
            this._clearTimers();
            return;
          }
          this._stepIdx = (this._stepIdx + 1) % NARRATIVE_STEPS.length;
          this.narrativeText = NARRATIVE_STEPS[this._stepIdx];
          this._emit();
        }, 2400);

        for (let attempt = 0; attempt < 10; attempt++) {
          if (this.status === "ready") {
            this._clearTimers();
            return true;
          }

          const res = await this.client.warmup({
            onFailover: (msg) => {
              if (this.status === "ready") return;
              this.narrativeText = msg;
              this._emit({ failoverNotice: msg });
            }
          });

          if (this.status === "ready") {
            this._clearTimers();
            return true;
          }

          if (res.ready) {
            this._clearTimers();
            this.status = "ready";
            this.narrativeText =
              (res.data && res.data.mesej) ||
              "Cikgu dah sedia di meja! Tulis soalan atau jawapan kamu di bawah.";
            this._emit();
            return true;
          }

          if (res.waking) {
            await new Promise((r) => setTimeout(r, 2500));
            continue;
          }
          break;
        }

        if (this.status === "ready") {
          this._clearTimers();
          return true;
        }

        this._clearTimers();
        this.status = "offline";
        this.narrativeText =
          "Pelayan awan Cikgu AI belum diaktifkan atau sedang tidur nyenyak. Anda boleh menyemak URL pelayan pada ikon ⚙️ Tetapan.";
        this._emit();
        return false;
      } finally {
        this._clearTimers();
        this._greetPromise = null;
      }
    })();

    return this._greetPromise;
  }

  _clearTimers() {
    if (this._narrativeTimer) {
      clearInterval(this._narrativeTimer);
      this._narrativeTimer = null;
    }
    if (this._pollTimer) {
      clearTimeout(this._pollTimer);
      this._pollTimer = null;
    }
  }
}
