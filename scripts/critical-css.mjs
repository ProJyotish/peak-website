/**
 * Critical above-the-fold CSS for the homepage (/).
 *
 * Inlined into <head> during prerendering so the hero, nav, and marquee band
 * paint immediately while the full Vite stylesheet loads asynchronously.
 * Keep in sync with src/styles/peak-tokens.css and the top section of
 * src/styles/peak-home.css.
 */

export const CRITICAL_HOME_CSS = [
  '@font-face{font-family:"Fraunces";font-style:normal;font-weight:300 900;font-display:swap;src:url("/fonts/fraunces-normal.woff2") format("woff2")}',
  '@font-face{font-family:"Lato";font-style:normal;font-weight:400;font-display:swap;src:url("/fonts/lato-400.woff2") format("woff2")}',
  '@font-face{font-family:"Lato";font-style:normal;font-weight:700;font-display:swap;src:url("/fonts/lato-700.woff2") format("woff2")}',
  ':root{--peak-gold:#C28D2A;--peak-gold-soft:#D9B26A;--peak-gold-tint:rgba(194,141,42,0.10);--peak-gold-border:rgba(194,141,42,0.35);--peak-cream:#F8EFDB;--peak-bone:#F5ECD9;--peak-bone-deep:#EDE3CC;--peak-bone-darker:#E2D8C0;--peak-parchment:#F3EAD8;--peak-graphite:#2A2418;--peak-ink:#0E1234;--peak-ink-raised:#171E4C;--peak-sky-top:#0B0E2A;--peak-sky-mid:#0E1234;--peak-on-ink:#F1E7D0;--peak-muted:#6F6350;--peak-muted-light:#9A8C74;--peak-rule:#CBBF9F;--surface-body:var(--peak-cream);--surface-recessed:var(--peak-bone-deep);--surface-ink:var(--peak-ink);--text-primary:var(--peak-graphite);--text-muted:var(--peak-muted);--text-faint:var(--peak-muted-light);--text-on-ink:var(--peak-on-ink);--accent:var(--peak-gold);--border-hairline:var(--peak-rule);--font-display:"Fraunces",Georgia,"Times New Roman",serif;--font-body:"Lato",system-ui,-apple-system,sans-serif;--fvs-display:"SOFT" 100,"opsz" 144;--fw-regular:400;--fw-bold:700;--lh-tight:1.12;--lh-body:1.55;--tracking-eyebrow:0.26em;--tracking-label:0.18em;--radius-pill:999px;--space-2:8px;--space-3:12px;--space-4:16px;--space-5:20px;--space-6:24px;--focus-ring:0 0 0 3px rgba(194,141,42,0.12);--fs-web-hero:clamp(2.5rem,6.4vw,4.75rem);--fs-web-lede:clamp(1.0625rem,1.5vw,1.3125rem);--fs-web-body:1.0625rem;--fs-web-caption:0.8125rem;--fs-web-eyebrow:0.6875rem;--space-web-gutter:clamp(1.25rem,4vw,3rem);--measure-web:60ch;--container-web:71.25rem}',
  'body{margin:0;background:var(--surface-body);color:var(--text-primary)}',
  '.peak-home{min-height:100vh;background:var(--surface-body);color:var(--text-primary);font-family:var(--font-body);font-size:var(--fs-web-body);line-height:var(--lh-body);-webkit-font-smoothing:antialiased}',
  '.peak-home *,.peak-home *::before,.peak-home *::after{box-sizing:border-box}',
  '.peak-home img,.peak-home svg{display:block;max-width:100%}',
  '.peak-home .wrap{width:100%;max-width:var(--container-web);margin-inline:auto;padding-inline:var(--space-web-gutter)}',
  '.peak-home h1{margin:0;font-family:var(--font-display);font-variation-settings:var(--fvs-display);font-weight:var(--fw-regular);line-height:var(--lh-tight);letter-spacing:-0.015em;font-size:var(--fs-web-hero)}',
  '.peak-home p{margin:0}',
  '.peak-home .lede{font-size:var(--fs-web-lede);line-height:1.5;color:var(--text-muted);max-width:var(--measure-web)}',
  '.peak-home .mark{display:inline-block;color:var(--peak-gold);flex:none;aspect-ratio:90.778/79.611}',
  '.peak-home .mark svg{display:block;width:100%;height:100%}',
  '.peak-home .wordmark{position:relative;display:block;width:clamp(6.5rem,11vw,8.25rem);line-height:0;text-decoration:none}',
  '.peak-home .wordmark__img{width:100%;height:auto;transition:opacity .25s ease}',
  '.peak-home .wordmark__img--ink{position:absolute;inset:0;opacity:0}',
  '.peak-home .nav.is-stuck .wordmark__img--on-ink{opacity:0}',
  '.peak-home .nav.is-stuck .wordmark__img--ink{opacity:1}',
  '.peak-home .btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--space-2);font-family:var(--font-body);font-size:var(--fs-web-body);font-weight:var(--fw-bold);text-transform:lowercase;text-decoration:none;padding:var(--space-3) var(--space-6);border-radius:var(--radius-pill);border:1px solid transparent;cursor:pointer;transition:background-color .18s ease,color .18s ease,border-color .18s ease}',
  '.peak-home .btn--primary{background:var(--peak-gold);color:var(--peak-ink);border-color:var(--peak-gold)}',
  '.peak-home .btn--on-ink{background:transparent;color:var(--text-on-ink);border-color:rgba(241,231,208,0.32)}',
  '.peak-home .btn-row{display:flex;flex-wrap:wrap;gap:var(--space-3);align-items:center}',
  '.peak-home .nav{position:fixed;top:0;left:0;right:0;z-index:40;background:transparent;border-bottom:1px solid transparent;transition:background-color .25s ease,border-color .25s ease}',
  '.peak-home .nav.is-stuck{background:color-mix(in srgb,var(--surface-body) 96%,transparent);backdrop-filter:blur(12px);border-bottom-color:var(--border-hairline)}',
  '.peak-home .nav__inner{display:flex;align-items:center;justify-content:space-between;gap:var(--space-6);padding-block:var(--space-4)}',
  '.peak-home .nav__links{display:flex;gap:var(--space-6);align-items:center}',
  '.peak-home .nav__links a{font-size:var(--fs-web-caption);font-weight:var(--fw-bold);letter-spacing:var(--tracking-label);text-transform:uppercase;color:rgba(241,231,208,0.72);text-decoration:none;transition:color .18s ease}',
  '@media (max-width:46rem){.peak-home .nav__links{display:none}}',
  '.peak-home .announce{background:var(--peak-gold);color:var(--peak-ink);border-bottom:1px solid var(--peak-ink)}',
  '.peak-home .announce__inner{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:var(--space-2) var(--space-3);padding-block:var(--space-2);font-size:var(--fs-web-caption);font-weight:var(--fw-bold);text-align:center}',
  '.peak-home .announce__label{padding:0 var(--space-2);background:var(--peak-ink);color:var(--peak-gold);border-radius:var(--radius-pill);font-size:var(--fs-web-eyebrow);letter-spacing:var(--tracking-eyebrow);text-transform:uppercase}',
  '.peak-home .hero{position:relative;overflow:hidden;background:linear-gradient(180deg,var(--peak-sky-top) 0%,var(--peak-sky-mid) 55%,var(--peak-ink-raised) 100%);padding-top:clamp(7.5rem,11vw,10rem);padding-bottom:clamp(9rem,17vw,16rem)}',
  '.peak-home.has-announce .hero{padding-top:calc(clamp(7.5rem,11vw,10rem) + 2.5rem)}',
  '.peak-home .hero::after{content:"";position:absolute;left:0;right:0;bottom:0;pointer-events:none;height:clamp(6.5rem,13vw,12rem);background:linear-gradient(180deg,var(--peak-ink-raised) 0%,var(--peak-muted) 44%,var(--peak-bone-darker) 76%,var(--peak-cream) 100%)}',
  '.peak-home .hero__stars{position:absolute;inset:0 0 auto 0;height:60%;pointer-events:none}',
  '.peak-home .hero__stars span{position:absolute;border-radius:var(--radius-pill);background:var(--peak-on-ink)}',
  '.peak-home .hero__inner{position:relative;z-index:1;text-align:center;display:flex;flex-direction:column;align-items:center;gap:var(--space-6)}',
  '.peak-home .hero h1{color:var(--text-on-ink);max-width:18ch}',
  '.peak-home .hero .lede{color:rgba(241,231,208,0.78);max-width:54ch;margin-inline:auto}',
  '.peak-home .hero__mark{width:clamp(2.75rem,5vw,3.75rem);height:auto}',
  '.peak-home .trustbar{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--space-2) var(--space-5);font-size:var(--fs-web-caption);letter-spacing:var(--tracking-label);text-transform:uppercase;color:rgba(241,231,208,0.6);font-weight:var(--fw-bold)}',
  '.peak-home .trustbar .dot{color:var(--accent)}',
  '@media (max-width:40rem){.peak-home .trustbar{flex-direction:column;gap:var(--space-2)}.peak-home .trustbar .dot{display:none}.peak-home .hero .btn-row{flex-direction:column;align-items:stretch;width:100%;max-width:20rem;margin-inline:auto}.peak-home .hero .btn-row .btn{width:100%}}',
  '.peak-home .band{border-block:1px solid var(--border-hairline);background:var(--surface-recessed)}',
  '.peak-home .band__inner{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:var(--space-3) var(--space-6);padding-block:var(--space-5);font-size:var(--fs-web-eyebrow);font-weight:var(--fw-bold);letter-spacing:var(--tracking-eyebrow);text-transform:uppercase;color:var(--text-faint);text-align:center}',
].join("");

/**
 * Inlines critical above-the-fold CSS and converts Vite's emitted stylesheet
 * links to non-render-blocking preload links with a <noscript> fallback.
 */
export function inlineCriticalAndDeferCss(html) {
  let out = html.replace(
    "<!--critical-css-->",
    `<style id="critical-css">${CRITICAL_HOME_CSS}</style>`,
  );
  out = out.replace(
    /<link\s+rel="stylesheet"\s+([^>]*href="([^"]+\.css)"[^>]*)>/gi,
    (_match, attrs, href) =>
      `<link rel="preload" as="style" ${attrs} onload="this.onload=null;this.rel='stylesheet'"><noscript><link rel="stylesheet" href="${href}"></noscript>`,
  );
  return out;
}
