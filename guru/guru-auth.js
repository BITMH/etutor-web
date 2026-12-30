(function () {
  "use strict";

  var R = window.ETGuruRubric;
  var Api = window.ETGuruApi;
  var pendingEmail = "";

  function setMsg(text, isErr) {
    var el = document.getElementById("guruAuthMsg");
    if (!el) return;
    el.textContent = text || "";
    el.className = isErr ? "g-error-msg" : "g-status-msg";
    el.hidden = !text;
  }

  function renderOnboardingChoices(profile) {
    var stateSel = document.getElementById("onbGuruState");
    var formsBox = document.getElementById("onbFormsGroup");
    var subjsBox = document.getElementById("onbSubjectsGroup");
    if (!stateSel || !formsBox || !subjsBox) return;

    var curState = (profile && profile.teacherState) || "Johor";
    stateSel.innerHTML = R.STATES.map(function (st) {
      return '<option value="' + R.esc(st) + '"' + (st === curState ? " selected" : "") + ">" + R.esc(st) + "</option>";
    }).join("");

    var selForms = (profile && Array.isArray(profile.teacherForms)) ? profile.teacherForms : ["T4", "T5"];
    var formList = R.ALL_FORMS || ["T1", "T2", "T3", "T4", "T5"];
    formsBox.innerHTML = formList.map(function (f) {
      var chk = selForms.indexOf(f) !== -1 ? " checked" : "";
      var lbl = R.formatFormLabel ? R.formatFormLabel(f) : ("Tingkatan " + f.slice(1));
      return '<label class="g-check-chip"><input type="checkbox" name="onbForm" value="' + f + '"' + chk + "><span>" + R.esc(lbl) + "</span></label>";
    }).join("");

    var selSubjs = (profile && Array.isArray(profile.teacherSubjects)) ? profile.teacherSubjects : [];
    subjsBox.innerHTML = R.SUBJECTS.map(function (s) {
      var chk = selSubjs.indexOf(s.name) !== -1 ? " checked" : "";
      return '<label class="g-check-chip"><input type="checkbox" name="onbSubject" value="' + R.esc(s.name) + '"' + chk + "><span>" + R.esc(s.name) + "</span></label>";
    }).join("");

    var nameIn = document.getElementById("onbGuruName");
    var schoolIn = document.getElementById("onbGuruSchool");
    var errEl = document.getElementById("guruOnbError");
    if (nameIn) nameIn.value = (profile && profile.displayName) || "";
    if (schoolIn) schoolIn.value = (profile && profile.schoolName) || "";
    if (errEl) {
      errEl.textContent = "";
      errEl.hidden = true;
    }
  }

  var DEFAULT_HEADER_META = "Kerja Rumah, Ujian Topikal & PBD TP1–TP6";

  function syncVerifyLabel(email) {
    var verifyForm = document.getElementById("guruVerifyOtpForm");
    if (!verifyForm) return;
    var lbl = verifyForm.querySelector('label[for="guruOtpCodeInput"]');
    if (!lbl) return;
    lbl.textContent = email
      ? ("Masukkan Kod 6 Digit dari E-mel (" + email + ")")
      : "Masukkan Kod 6 Digit dari E-mel";
  }

  function resetAuthForms(clearMsg) {
    pendingEmail = "";
    var verifyForm = document.getElementById("guruVerifyOtpForm");
    var emailIn = document.getElementById("guruEmailInput");
    var otpIn = document.getElementById("guruOtpCodeInput");
    if (verifyForm) verifyForm.hidden = true;
    syncVerifyLabel("");
    if (emailIn) emailIn.value = "";
    if (otpIn) otpIn.value = "";
    if (clearMsg) setMsg("");
  }

  function clearAppWorkspaceDom() {
    var nameIn = document.getElementById("onbGuruName");
    var schoolIn = document.getElementById("onbGuruSchool");
    var errEl = document.getElementById("guruOnbError");
    var clsSel = document.getElementById("guruActiveClassSelect");
    var tabIds = ["guruTabClasses", "guruTabTasks", "guruTabGrading", "guruTabReports", "guruTabRph"];
    if (nameIn) nameIn.value = "";
    if (schoolIn) schoolIn.value = "";
    if (errEl) {
      errEl.textContent = "";
      errEl.hidden = true;
    }
    if (clsSel) clsSel.innerHTML = "";
    tabIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = "";
    });
  }

  function setBtnBusy(btn, busy) {
    if (btn) btn.disabled = !!busy;
  }

  function showScreen(name, profile, allowCancel) {
    var loginEl = document.getElementById("guruLoginView");
    var onbEl = document.getElementById("guruOnboardingView");
    var appEl = document.getElementById("guruAppView");
    var editBtn = document.getElementById("guruEditProfileBtn");
    var outBtn = document.getElementById("guruLogoutBtn");
    var cancelBtn = document.getElementById("guruOnbCancelBtn");
    var metaEl = document.getElementById("guruHeaderMeta");

    if (loginEl) loginEl.hidden = name !== "login";
    if (onbEl) onbEl.hidden = name !== "onboarding";
    if (appEl) appEl.hidden = name !== "app";
    if (editBtn) editBtn.hidden = name !== "app";
    if (outBtn) outBtn.hidden = name === "login";
    if (cancelBtn) cancelBtn.hidden = !allowCancel;

    if (name === "login") {
      pendingEmail = "";
      var verifyForm = document.getElementById("guruVerifyOtpForm");
      var otpIn = document.getElementById("guruOtpCodeInput");
      var errEl = document.getElementById("guruOnbError");
      if (verifyForm) verifyForm.hidden = true;
      syncVerifyLabel("");
      if (otpIn) otpIn.value = "";
      if (errEl) {
        errEl.textContent = "";
        errEl.hidden = true;
      }
    }
    if (name === "onboarding") renderOnboardingChoices(profile || {});
    if (metaEl) {
      if (name !== "login" && profile && profile.displayName) {
        metaEl.textContent = profile.displayName + (profile.schoolName ? " • " + profile.schoolName : "");
      } else {
        metaEl.textContent = DEFAULT_HEADER_META;
      }
    }
  }

  function bindAuthEvents(onReadyApp, onLogout) {
    var googleBtn = document.getElementById("guruGoogleBtn");
    var otpForm = document.getElementById("guruOtpForm");
    var sendOtpBtn = document.getElementById("guruSendOtpBtn");
    var emailInput = document.getElementById("guruEmailInput");
    var verifyForm = document.getElementById("guruVerifyOtpForm");
    var verifyOtpBtn = document.getElementById("guruVerifyOtpBtn");
    var otpInput = document.getElementById("guruOtpCodeInput");
    var onbForm = document.getElementById("guruOnbForm");
    var onbSubmitBtn = document.getElementById("guruOnbSubmitBtn");
    var logoutBtn = document.getElementById("guruLogoutBtn");
    var editBtn = document.getElementById("guruEditProfileBtn");
    var cancelBtn = document.getElementById("guruOnbCancelBtn");

    if (otpInput) {
      otpInput.setAttribute("maxlength", "12");
      otpInput.addEventListener("paste", function (ev) {
        var text = ev.clipboardData && ev.clipboardData.getData ? ev.clipboardData.getData("text") : "";
        var digits = String(text || "").replace(/\D/g, "").slice(0, 6);
        if (digits) {
          ev.preventDefault();
          otpInput.value = digits;
        }
      });
      otpInput.addEventListener("input", function () {
        var cleaned = String(otpInput.value || "").replace(/\D/g, "").slice(0, 6);
        if (otpInput.value !== cleaned) otpInput.value = cleaned;
      });
    }

    if (emailInput) {
      emailInput.addEventListener("input", function () {
        var current = String(emailInput.value || "").trim().toLowerCase();
        if (pendingEmail && current !== pendingEmail) {
          pendingEmail = "";
          if (verifyForm) verifyForm.hidden = true;
          syncVerifyLabel("");
          if (otpInput) otpInput.value = "";
        }
      });
    }

    if (googleBtn) {
      googleBtn.addEventListener("click", async function () {
        if (googleBtn.disabled) return;
        var sb = Api.getSb();
        if (!sb) return setMsg("Supabase belum dikonfigurasi.", true);
        setBtnBusy(googleBtn, true);
        try {
          setMsg("Membuka log masuk Google...");
          var redir = window.location.origin + window.location.pathname;
          var res = await sb.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: redir, queryParams: { prompt: "select_account" } }
          });
          if (res && res.error) setMsg(res.error.message || "Gagal membuka log masuk Google.", true);
        } catch (err) {
          setMsg((err && err.message) || "Gagal membuka log masuk Google.", true);
        } finally {
          setBtnBusy(googleBtn, false);
        }
      });
    }

    if (otpForm) {
      otpForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (sendOtpBtn && sendOtpBtn.disabled) return;
        var sb = Api.getSb();
        if (!sb) return setMsg("Supabase belum dikonfigurasi.", true);
        var email = String((emailInput && emailInput.value) || "").trim().toLowerCase();
        if (!email) return setMsg("Masukkan alamat e-mel yang sah.", true);
        pendingEmail = "";
        if (verifyForm) verifyForm.hidden = true;
        syncVerifyLabel("");
        if (otpInput) otpInput.value = "";
        setBtnBusy(sendOtpBtn, true);
        try {
          setMsg("Menghantar kod OTP 6 digit...");
          var res = await sb.auth.signInWithOtp({ email: email, options: { shouldCreateUser: true } });
          if (res && res.error) return setMsg(res.error.message || "Gagal menghantar kod.", true);
          pendingEmail = email;
          syncVerifyLabel(email);
          if (verifyForm) verifyForm.hidden = false;
          setMsg("Kod 6 digit telah dihantar ke " + email + ". Semak juga folder Spam.");
        } catch (err) {
          setMsg((err && err.message) || "Gagal menghantar kod.", true);
        } finally {
          setBtnBusy(sendOtpBtn, false);
        }
      });
    }

    if (verifyForm) {
      verifyForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (verifyOtpBtn && verifyOtpBtn.disabled) return;
        var sb = Api.getSb();
        if (!sb) return setMsg("Supabase belum dikonfigurasi.", true);
        var code = String((otpInput && otpInput.value) || "").replace(/\D/g, "");
        if (!pendingEmail || code.length !== 6) return setMsg("Masukkan kod 6 digit yang sah.", true);
        setBtnBusy(verifyOtpBtn, true);
        try {
          setMsg("Mengesahkan kod...");
          var res = await sb.auth.verifyOtp({ email: pendingEmail, token: code, type: "email" });
          if (!res || res.error || !res.data || !res.data.session) {
            return setMsg((res && res.error && res.error.message) || "Kod tidak sah atau tamat tempoh.", true);
          }
          resetAuthForms(true);
          if (typeof onReadyApp === "function") await onReadyApp();
        } catch (err) {
          setMsg((err && err.message) || "Gagal mengesahkan kod.", true);
        } finally {
          setBtnBusy(verifyOtpBtn, false);
        }
      });
    }

    if (onbForm) {
      onbForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (onbSubmitBtn && onbSubmitBtn.disabled) return;
        var errEl = document.getElementById("guruOnbError");
        if (errEl) {
          errEl.textContent = "";
          errEl.hidden = true;
        }
        setBtnBusy(onbSubmitBtn, true);
        setBtnBusy(cancelBtn, true);
        try {
          var forms = Array.prototype.slice.call(onbForm.querySelectorAll('input[name="onbForm"]:checked')).map(function (x) { return x.value; });
          var subjs = Array.prototype.slice.call(onbForm.querySelectorAll('input[name="onbSubject"]:checked')).map(function (x) { return x.value; });
          var res = await Api.completeOnboarding({
            p_display_name: document.getElementById("onbGuruName").value,
            p_school_name: document.getElementById("onbGuruSchool").value,
            p_teacher_state: document.getElementById("onbGuruState").value,
            p_teacher_forms: forms,
            p_teacher_subjects: subjs
          });
          if (res && res.authExpired) {
            resetAuthForms(false);
            showScreen("login");
            setMsg(res.error || "Sesi tamat. Sila log masuk semula.", true);
            return;
          }
          if (!res || !res.ok) {
            if (errEl) {
              errEl.textContent = (res && res.error) || "Gagal menyimpan profil guru.";
              errEl.hidden = false;
            }
            return;
          }
          if (window.ETGuru && window.ETGuru.toast) window.ETGuru.toast("Profil guru disimpan!");
          if (typeof onReadyApp === "function") await onReadyApp();
        } catch (err) {
          if (errEl) {
            errEl.textContent = (err && err.message) || "Gagal menyimpan profil guru.";
            errEl.hidden = false;
          }
        } finally {
          setBtnBusy(onbSubmitBtn, false);
          setBtnBusy(cancelBtn, false);
        }
      });
    }

    if (editBtn) editBtn.addEventListener("click", function () { showScreen("onboarding", window.ETGuru && window.ETGuru.profile, true); });
    if (cancelBtn) cancelBtn.addEventListener("click", function () { showScreen("app", window.ETGuru && window.ETGuru.profile, false); });
    if (logoutBtn) {
      logoutBtn.addEventListener("click", async function () {
        if (logoutBtn.disabled) return;
        setBtnBusy(logoutBtn, true);
        try {
          var sb = Api.getSb();
          var signOutFailed = false;
          if (sb) {
            try {
              var res = await sb.auth.signOut();
              if (res && res.error) {
                var localRes = await sb.auth.signOut({ scope: "local" });
                if (localRes && localRes.error) signOutFailed = true;
              }
            } catch (_) {
              try {
                var fallbackRes = await sb.auth.signOut({ scope: "local" });
                if (fallbackRes && fallbackRes.error) signOutFailed = true;
              } catch (_2) {
                signOutFailed = true;
              }
            }
          }
          if (signOutFailed) {
            if (window.ETGuru && window.ETGuru.toast) window.ETGuru.toast("Gagal log keluar. Sila cuba lagi.");
            return;
          }
          resetAuthForms(true);
          clearAppWorkspaceDom();
          showScreen("login");
          if (typeof onLogout === "function") await onLogout();
          try {
            if (window.location && typeof window.location.reload === "function") window.location.reload();
          } catch (_) {}
        } finally {
          setBtnBusy(logoutBtn, false);
        }
      });
    }
  }

  window.ETGuruAuth = { showScreen: showScreen, bindAuthEvents: bindAuthEvents };
})();
