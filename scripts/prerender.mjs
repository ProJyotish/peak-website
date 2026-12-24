/**
 * Build-time SSR for S3 + CloudFront.
 *
 * Vite emits a client bundle and an empty SPA shell. This script renders every
 * known React route to HTML (`dist/<path>/index.html`) so CloudFront's
 * directory rewrite (`/blog/` → `/blog/index.html`) serves real markup.
 * There is no Node origin — prerender only.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createServer } from "vite";
import { inlineCriticalAndDeferCss } from "./critical-css.mjs";
import { fetchPoojaCatalog, poojaEnabled } from "./pooja-catalog.mjs";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const templatePath = resolve(dist, "index.html");
const NOT_FOUND_PATH = "/404";

function applyHead(template, head) {
  let html = template;
  if (!head) return html.replace("<!--app-head-->", "");

  html = html.replace(/<title>[\s\S]*?<\/title>\s*/i, "");
  html = html.replace(/<meta\s+name="description"[^>]*>\s*/i, "");
  html = html.replace(/<meta\s+name="author"[^>]*>\s*/i, "");
  html = html.replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, "");
  html = html.replace(/<meta\s+name="twitter:[^"]+"[^>]*>\s*/gi, "");
  return html.replace("<!--app-head-->", head);
}

/** Query cache the page was rendered with, so the client hydrates without a loading flash. */
function stateScript(state) {
  if (!state) return "";
  const json = JSON.stringify(state).replace(/</g, "\\u003c");
  return `<script>window.__REACT_QUERY_STATE__=${json}</script>`;
}

function distFileForRoute(url) {
  if (url === "/") return resolve(dist, "index.html");
  const trimmed = url.replace(/\/+$/, "");
  return resolve(dist, `${trimmed.slice(1)}/index.html`);
}

const template = readFileSync(templatePath, "utf8");
if (!template.includes("<!--app-head-->")) {
  throw new Error("dist/index.html is missing <!--app-head--> — rebuild the Vite client first.");
}

const vite = await createServer({
  root,
  configFile: resolve(root, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
  mode: "production",
  logLevel: "error",
});

try {
  const poojaCatalog = poojaEnabled() ? await fetchPoojaCatalog() : undefined;
  const { render, collectPrerenderRoutes } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const routes = collectPrerenderRoutes(poojaCatalog ? poojaCatalog.pujas.map((p) => p.slug) : null);

  for (const url of routes) {
    const { html, head, state } = render(url, { poojaCatalog });
    let page = applyHead(template, head).replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>${stateScript(state)}`,
    );
    page = url === "/" ? inlineCriticalAndDeferCss(page) : page.replace("<!--critical-css-->", "");
    const file = distFileForRoute(url);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, page);
    console.log(`✓ SSR ${url === "/" ? "/" : url} → ${file.slice(dist.length + 1)}`);
  }

  const notFound = render(NOT_FOUND_PATH);
  const notFoundHtml = applyHead(template, notFound.head)
    .replace("<!--critical-css-->", "")
    .replace('<div id="root"></div>', `<div id="root">${notFound.html}</div>`);
  writeFileSync(resolve(dist, "404.html"), notFoundHtml);
  console.log("✓ SSR 404.html");
  console.log(`\n✓ Prerendered ${routes.length} routes + 404.html`);
} finally {
  await vite.close();
}
