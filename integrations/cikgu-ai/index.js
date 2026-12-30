/**
 * public-web/integrations/cikgu-ai/index.js
 * Pintu Masuk Tunggal (Plug-and-Play Integration Entrypoint) untuk Cikgu AI.
 * Mengorkestrasi penderia skrin iframe, jambatan penandaan Kertas 2, dan laci sembang Cikgu AI.
 */

import { DAILY_AI_TOKEN_LIMIT, onDailyTokenChange, saveDailyTokenState } from "./config.js";
import { CikguFailoverClient } from "./api/failover-client.js?v=21";
import { WarmupStateMachine } from "./state/warmup-machine.js?v=21";
import { CikguSpeechIO } from "./audio/speech-io.js?v=21";
import { CikguWidgetDrawer } from "./ui/widget-drawer.js?v=29";
import {
  resolveStudentLoginName,
  installExamIframeSensorHook,
  detectSubjectFromText,
  readMainWebsiteFallbackContext
} from "./sensor/iframe-screen-sensor.js?v=21";
import {
  postTokenSyncToIframe,
  handlePaper2SubGradeRequest
} from "./grading/paper2-bridge.js?v=22";
import { handlePaper2BatchGradeRequest } from "./grading/paper2-batch-bridge.js?v=22";

export { resolveStudentLoginName };

function injectScopedStylesheet() {
  if (document.getElementById("cikguAiScopedCss")) return;
  const link = document.createElement("link");
  link.id = "cikguAiScopedCss";
  link.rel = "stylesheet";
  link.href = new URL("./ui/cikgu-ai.css?v=28", import.meta.url).href;
  document.head.appendChild(link);
}

export function initCikguAiIntegration() {
  if (typeof window === "undefined" || typeof document === "undefined") return null;
  if (window.__CIKGU_AI_INSTANCE__) return window.__CIKGU_AI_INSTANCE__;

  injectScopedStylesheet();
  installExamIframeSensorHook();

  let latestIframeQuestion = null;
  let pendingResolvers = [];

  const client = new CikguFailoverClient();
  const speechIO = new CikguSpeechIO({ client });
  let drawer = null;

  const warmupMachine = new WarmupStateMachine(client, (state) => {
    if (drawer) drawer.updateWarmupUi(state);
  });

  onDailyTokenChange((st) => postTokenSyncToIframe(st));

  window.addEventListener("etutor:wallet-synced", (ev) => {
    const d = ev && ev.detail;
    if (d && typeof d.remaining === "number") {
      saveDailyTokenState(d.remaining, d.limit || DAILY_AI_TOKEN_LIMIT, {
        paidBalance: Number(d.paidBalance) || 0,
        freeRemaining: typeof d.freeDailyRemaining === "number" ? d.freeDailyRemaining : (typeof d.freeRemaining === "number" ? d.freeRemaining : undefined),
        freeMonthlyRemaining: typeof d.freeMonthlyRemaining === "number" ? d.freeMonthlyRemaining : undefined
      });
    }
  });

  window.addEventListener("message", (ev) => {
    const frame = document.getElementById("examIframe");
    if (!frame || !frame.contentWindow || !ev || ev.source !== frame.contentWindow) return;
    if (ev.origin !== "null" && ev.origin !== window.location.origin) return;
    const d = ev.data;
    if (!d || typeof d !== "object") return;

    if (d.type === "ETUTOR_REQUEST_TOKEN_SYNC") {
      postTokenSyncToIframe();
      return;
    }

    if (d.type === "ETUTOR_OPEN_TOPUP_MODAL") {
      window.dispatchEvent(new CustomEvent("etutor:open-token-wallet"));
      return;
    }

    if (d.type === "ETUTOR_AI_SUB_GRADE_REQ" && d.subId) {
      handlePaper2SubGradeRequest(ev, d, { client, warmupMachine });
      return;
    }

    if (d.type === "ETUTOR_AI_BATCH_GRADE_REQ" && Array.isArray(d.items)) {
      handlePaper2BatchGradeRequest(ev, d);
      return;
    }

    if (d.type !== "CIKGU_AI_ACTIVE_QUESTION" && d.type !== "ETUTOR_ACTIVE_QUESTION") return;
    postTokenSyncToIframe();
    const stageTitle = ((document.getElementById("examStageTitle") || {}).textContent || "").trim();
    const enriched = {
      ...d,
      quizTitle: stageTitle || d.quizTitle || "Kertas Soalan SPM",
      subject: d.subject || detectSubjectFromText(`${stageTitle} ${d.quizTitle}`)
    };
    latestIframeQuestion = enriched;
    if (drawer) drawer.setActiveScreenQuestion(enriched);
    if (pendingResolvers.length) {
      const list = pendingResolvers;
      pendingResolvers = [];
      list.forEach((fn) => fn(enriched));
    }
  });

  async function getLiveScreenSnapshot() {
    const examStage = document.getElementById("examStage");
    const frame = document.getElementById("examIframe");
    if (examStage && !examStage.hidden && frame && frame.contentWindow) {
      const fromPostMessage = await new Promise((resolve) => {
        let timer;
        const resolverFn = (data) => {
          clearTimeout(timer);
          resolve(data);
        };
        timer = setTimeout(() => {
          pendingResolvers = pendingResolvers.filter((r) => r !== resolverFn);
          resolve(null);
        }, 220);
        pendingResolvers.push(resolverFn);
        try {
          frame.contentWindow.postMessage({ type: "ETUTOR_REQUEST_ACTIVE_QUESTION" }, "*");
        } catch {
          clearTimeout(timer);
          pendingResolvers = pendingResolvers.filter((r) => r !== resolverFn);
          resolve(null);
        }
      });
      if (fromPostMessage) return fromPostMessage;
      if (latestIframeQuestion) return latestIframeQuestion;
    }
    return readMainWebsiteFallbackContext();
  }

  const globalCfg = window.ETUTOR_CONFIG || {};
  const chatbotEnabled = globalCfg.CIKGU_CHATBOT_ENABLED !== false;

  if (chatbotEnabled) {
    drawer = new CikguWidgetDrawer({
      client,
      warmupMachine,
      speechIO,
      getLiveScreenSnapshot,
      getStudentName: () =>
        resolveStudentLoginName(latestIframeQuestion && latestIframeQuestion.candidateName)
    });
    drawer.mount();
  }

  const examStageEl = document.getElementById("examStage");
  const syncExamStageBodyClass = () => {
    const isOpen = Boolean(examStageEl && !examStageEl.hidden);
    document.body.classList.toggle("is-exam-stage-open", isOpen);
  };
  syncExamStageBodyClass();

  const syncCikguRootVisibility = () => {
    if (!drawer || !drawer.rootEl) return;
    const isNarrowViewport = Boolean(window.matchMedia && window.matchMedia("(max-width: 767px)").matches) || window.innerWidth <= 767;
    const isPhoneShell =
      document.documentElement.getAttribute("data-phone-app") === "true" ||
      document.documentElement.getAttribute("data-native-store-shell") === "true" ||
      isNarrowViewport;
    const dashEl = document.getElementById("dashboardView");
    const adminEl = document.getElementById("adminView");
    const dashOpen = Boolean(dashEl && !dashEl.hidden);
    const examOpen = Boolean(examStageEl && !examStageEl.hidden);
    const adminOpen = Boolean(adminEl && !adminEl.hidden) || (window.location.hash || "").toLowerCase().startsWith("#admin");
    const show = !adminOpen && ((dashOpen && !isPhoneShell) || examOpen);
    drawer.rootEl.hidden = !show;
    if (!show) {
      const innerDrawer = drawer.rootEl.querySelector("#cikguAiDrawer");
      const innerTip = drawer.rootEl.querySelector("#cikguAiTooltip");
      const fab = drawer.rootEl.querySelector("#cikguAiFab");
      if (innerDrawer) innerDrawer.hidden = true;
      if (innerTip) innerTip.hidden = true;
      if (fab) fab.setAttribute("aria-expanded", "false");
    }
  };
  syncCikguRootVisibility();

  window.addEventListener("hashchange", syncCikguRootVisibility);
  window.addEventListener("resize", syncCikguRootVisibility);
  if (window.MutationObserver) {
    const rootObs = new MutationObserver(() => {
      syncExamStageBodyClass();
      syncCikguRootVisibility();
    });
    rootObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-phone-app", "data-native-store-shell"] });
    ["dashboardView", "examStage", "adminView", "loginView", "landingView"].forEach((id) => {
      const node = document.getElementById(id);
      if (node) rootObs.observe(node, { attributes: true, attributeFilter: ["hidden"] });
    });
  }

  if (examStageEl && window.MutationObserver) {
    const stageObs = new MutationObserver(() => {
      syncExamStageBodyClass();
      syncCikguRootVisibility();
      if (examStageEl.hidden) {
        latestIframeQuestion = null;
        if (drawer) drawer.setActiveScreenQuestion(readMainWebsiteFallbackContext());
      } else {
        installExamIframeSensorHook();
        const tipEl = document.getElementById("cikguAiTooltip");
        if (tipEl) tipEl.hidden = true;
      }
    });
    stageObs.observe(examStageEl, { attributes: true, attributeFilter: ["hidden"] });
  }

  const api = { client, warmupMachine, speechIO, drawer, getLiveScreenSnapshot };
  window.__CIKGU_AI_INSTANCE__ = api;
  return api;
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCikguAiIntegration, { once: true });
  } else {
    initCikguAiIntegration();
  }
}
