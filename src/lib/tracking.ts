// Tracking utilities for Peak website.
// Single source of truth for all third-party analytics/pixels — loaded strictly
// after window.load + idle so they never block FCP, LCP, or React hydration.

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
    _fbq?: any;
    clarity?: (...args: any[]) => void;
    posthog?: any;
    rdt?: (...args: any[]) => void;
  }
}

const GA4_FALLBACK_ID = "G-0E72R2MF9P";
const GTM_FALLBACK_ID = "GTM-TTMK5Q4R";
const POSTHOG_FALLBACK_KEY = "phc_oLS3NpC7X4ZRquh45Simem72w3dknn4kYmZX37yEyZ6d";
const POSTHOG_FALLBACK_HOST = "https://k.peaklife.me";

let trackingInitialized = false;

function cleanEnv(raw: unknown): string | undefined {
  const id = typeof raw === "string" ? raw.replace(/^["']|["']$/g, "").trim() : "";
  if (!id || id.includes("XXXX")) return undefined;
  return id;
}

function ga4MeasurementId(): string | undefined {
  return cleanEnv(import.meta.env.VITE_GA4_ID) ?? GA4_FALLBACK_ID;
}

function gtmContainerId(): string | undefined {
  return cleanEnv(import.meta.env.VITE_GTM_ID) ?? GTM_FALLBACK_ID;
}

function posthogConfig(): { key: string; host: string } {
  const key = cleanEnv(import.meta.env.VITE_POSTHOG_KEY) ?? POSTHOG_FALLBACK_KEY;
  const host = cleanEnv(import.meta.env.VITE_POSTHOG_HOST) ?? POSTHOG_FALLBACK_HOST;
  return { key, host };
}

/** Zero-network stub so early SPA route page_views queue before gtag.js loads. */
function ensureGtagStub() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function () {
      window.dataLayer?.push(arguments);
    };
  }
}

/** Fire a GA4 page_view for the current SPA route (all pages). */
export function trackPageView(path: string = window.location.pathname + window.location.search) {
  const ga4Id = ga4MeasurementId();
  if (!ga4Id || typeof window.gtag !== "function") return;

  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
    send_to: ga4Id,
  });
}

function injectScript(src: string, crossOrigin?: string) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  if (crossOrigin) script.crossOrigin = crossOrigin;
  document.head.appendChild(script);
}

export function initializeTracking() {
  if (typeof window === "undefined" || trackingInitialized) return;
  trackingInitialized = true;

  const gtmId = gtmContainerId();
  const ga4Id = ga4MeasurementId();
  const metaPixelId = cleanEnv(import.meta.env.VITE_META_PIXEL_ID);
  const clarityId = cleanEnv(import.meta.env.VITE_CLARITY_ID);
  const { key: posthogKey, host: posthogHost } = posthogConfig();
  const redditPixelId = cleanEnv(import.meta.env.VITE_REDDIT_PIXEL_ID);

  // Google Tag Manager (guarded against duplicate injection)
  if (gtmId && !document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${gtmId}"]`)) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    injectScript(`https://www.googletagmanager.com/gtm.js?id=${gtmId}`);
  }

  // Google Analytics 4 (guarded against duplicate injection)
  if (ga4Id && !document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${ga4Id}"]`)) {
    ensureGtagStub();
    window.gtag?.("js", new Date());
    window.gtag?.("config", ga4Id, { send_page_view: false });
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`);
  }

  // Meta Pixel (Facebook)
  if (metaPixelId && !window.fbq) {
    const n: any = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    window.fbq = n;
    if (!window._fbq) window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    injectScript("https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", metaPixelId);
    window.fbq("track", "PageView");
  }

  // Microsoft Clarity
  if (clarityId && !window.clarity) {
    window.clarity = function () {
      ((window.clarity as any).q = (window.clarity as any).q || []).push(arguments);
    };
    injectScript(`https://www.clarity.ms/tag/${clarityId}`);
  }

  // PostHog (guarded against duplicate init)
  if (posthogKey && !(window.posthog && (window.posthog.__loaded || window.posthog.__SV))) {
    const e: any = (window.posthog = window.posthog || []);
    if (!e.__SV) {
      e._i = [];
      e.init = function (i: string, s: any, a?: string) {
        function g(target: any, method: string) {
          const parts = method.split(".");
          if (parts.length === 2) {
            target = target[parts[0]];
            method = parts[1];
          }
          target[method] = function () {
            target.push([method].concat(Array.prototype.slice.call(arguments, 0)));
          };
        }
        injectScript(
          s.api_host.replace(".i.posthog.com", "-assets.i.posthog.com") + "/static/array.js",
          "anonymous",
        );
        const u = typeof a !== "undefined" ? (e[a] = []) : e;
        const name = a ?? "posthog";
        u.people = u.people || [];
        u.toString = (t?: boolean) => (name === "posthog" ? "posthog" : `posthog.${name}`) + (t ? "" : " (stub)");
        u.people.toString = () => u.toString(true) + ".people (stub)";
        const methods =
          "init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setGroupPropertiesForFlags resetGroupPropertiesForFlags resetPersonPropertiesForFlags opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(
            " ",
          );
        for (let idx = 0; idx < methods.length; idx++) g(u, methods[idx]);
        e._i.push([i, s, a]);
      };
      e.__SV = 1;
    }
    window.posthog.init(posthogKey, {
      api_host: posthogHost,
      ui_host: "https://us.posthog.com",
      defaults: "2026-05-30",
      person_profiles: "always",
    });
    if (document.documentElement.getAttribute("data-embed") === "app") {
      window.posthog.register({ surface: "app_webview" });
    }
  }

  // Reddit Pixel
  if (redditPixelId && !window.rdt) {
    const p: any = (window.rdt = function () {
      p.sendEvent ? p.sendEvent.apply(p, arguments) : p.callQueue.push(arguments);
    });
    p.callQueue = [];
    injectScript(`https://www.redditstatic.com/ads/pixel.js?pixel_id=${redditPixelId}`);
    window.rdt("init", redditPixelId);
    window.rdt("track", "PageVisit");
  }
}

/**
 * Sets up the zero-cost gtag queue immediately and defers all third-party
 * tracking scripts until after window.load + browser idle.
 */
export function scheduleTracking() {
  if (typeof window === "undefined") return;
  ensureGtagStub();

  const runWhenIdle = () => {
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
      .requestIdleCallback;
    if (typeof ric === "function") {
      ric(() => initializeTracking(), { timeout: 2000 });
    } else {
      window.setTimeout(initializeTracking, 100);
    }
  };

  if (document.readyState === "complete") {
    runWhenIdle();
  } else {
    window.addEventListener("load", runWhenIdle, { once: true });
  }
}

export type CtaDestination = "onelink" | "app_store" | "play_store" | "web_app" | "whatsapp";

/** Track a website CTA click in PostHog. */
export function trackButtonClick({
  buttonLabel,
  destination,
  source,
}: {
  buttonLabel: string;
  destination: CtaDestination | (string & {});
  source?: string;
}) {
  if (typeof window === "undefined") return;
  const posthog = window.posthog;
  if (typeof posthog?.capture !== "function") return;
  posthog.capture("button_click", {
    button_label: buttonLabel,
    destination,
    platform: "web",
    source: source ?? window.location.pathname,
  });
}

/** Fire a custom GA4 event (no-ops if gtag is unavailable). */
export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {},
) {
  if (typeof window.gtag !== "function") return;
  const ga4Id = ga4MeasurementId();
  window.gtag("event", eventName, {
    ...params,
    ...(ga4Id ? { send_to: ga4Id } : {}),
  });
}

// Helper function for delayed navigation with gtag
export function gtagSendEvent(url: string) {
  const callback = function () {
    if (typeof url === "string") {
      window.open(url, "_blank");
    }
  };
  if (typeof window.gtag === "function") {
    window.gtag("event", "click", { event_callback: callback, event_timeout: 2000 });
  } else {
    callback();
  }
  return false;
}
