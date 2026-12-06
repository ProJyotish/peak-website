import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(__dirname, "../..");
const sha256 = /^(?:[0-9A-F]{2}:){31}[0-9A-F]{2}$/;

const appPaths = [
  "/home",
  "/seek",
  "/plans",
  "/profile",
  "/profile/*",
  "/tools/goals",
  "/tools/japa",
  "/peak",
];

const sitePaths = ["/", "/blog", "/blog/*", "/store", "/store/*", "/pooja", "/pooja/*", "/jyotish", "/jyotish/*", "/tools/*", "/tools/astrocartography", "/product", "/careers", "/checkout", "/request-pooja"];

describe("app link files", () => {
  it("names the Android package and SHA-256 certificates", () => {
    const links = JSON.parse(readFileSync(resolve(root, "public/.well-known/assetlinks.json"), "utf8"));
    expect(links[0].relation).toContain("delegate_permission/common.handle_all_urls");
    expect(links[0].target.namespace).toBe("android_app");
    expect(links[0].target.package_name).toBe("me.peaklife");
    expect(links[0].target.sha256_cert_fingerprints.length).toBeGreaterThan(0);
    for (const fingerprint of links[0].target.sha256_cert_fingerprints) {
      expect(fingerprint).toMatch(sha256);
    }
  });

  it("names the iOS apps and leaves the marketing site in the browser", () => {
    const aasa = JSON.parse(
      readFileSync(resolve(root, "public/.well-known/apple-app-site-association"), "utf8"),
    );
    const details = aasa.applinks.details as { appID: string; paths: string[] }[];
    expect(details.map((detail) => detail.appID)).toEqual([
      "9UCPPT46Z8.com.wrenske.astrojournal",
      "9UCPPT46Z8.com.wrenske.astrojournal.debug",
    ]);
    for (const detail of details) {
      expect(detail.paths).toEqual(details[0].paths);
      for (const path of appPaths) expect(detail.paths).toContain(path);
      for (const path of sitePaths) expect(detail.paths).not.toContain(path);
    }
  });
});
