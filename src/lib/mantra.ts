import type { Pooja, PoojaVariant } from "@/lib/pooja";

/** Same slug as the API `toMantraId`: NFD, drop marks, kebab-case. Idempotent on an existing slug. */
export function toMantraId(text?: string | null): string {
  if (!text) return "";
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Japa product whose option is the mantra list (one Shopify variant per catalog mantra). */
export function mantraProduct<T extends { optionName?: string | null }>(products: T[]): T | undefined {
  return products.find((p) => (p.optionName ?? "").trim().toLowerCase() === "mantra");
}

function skuMantraId(sku: string | null): string {
  if (!sku) return "";
  const raw = sku.trim().toLowerCase();
  const body = raw.startsWith("japa-") ? raw.slice("japa-".length) : raw;
  return toMantraId(body);
}

/** Letters only, with a leading aum treated as om. Remedy copy and catalog titles differ that way. */
function foldMantra(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .replace(/^aum/, "om");
}

function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = new Array<number>(b.length + 1);
  const next = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    next[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      next[j] = Math.min(next[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = next[j];
  }
  return prev[b.length];
}

/**
 * Variant a remedy CTA asked for. `mantra_id` is the catalog slug (also the
 * variant SKU, `JAPA-<SLUG>`). `mantra` is the display text. A near spelling
 * still matches when one catalog mantra is clearly closer than the rest
 * (`aum`/`om`, a missing leading `om`, `rāmachandra`/`rāmacandra`).
 */
export function matchMantraVariant(
  variants: PoojaVariant[],
  hint: { mantraId?: string | null; mantra?: string | null },
): PoojaVariant | null {
  const id = toMantraId(hint.mantraId) || toMantraId(hint.mantra);
  if (!id && !hint.mantra?.trim()) return null;
  if (id) {
    const exact =
      variants.find((v) => skuMantraId(v.sku) === id) ?? variants.find((v) => toMantraId(v.title) === id);
    if (exact) return exact;
  }

  const needles = [hint.mantra, hint.mantraId].map((value) => foldMantra(value ?? "")).filter(Boolean);
  if (!needles.length) return null;
  let best: { variant: PoojaVariant; distance: number } | null = null;
  let second = Number.POSITIVE_INFINITY;
  for (const variant of variants) {
    const targets = [foldMantra(variant.title), foldMantra(skuMantraId(variant.sku))].filter(Boolean);
    const distance = Math.min(...needles.flatMap((needle) => targets.map((target) => editDistance(needle, target))));
    if (!best || distance < best.distance) {
      second = best ? best.distance : second;
      best = { variant, distance };
    } else if (distance < second) {
      second = distance;
    }
  }
  if (!best || best.distance > 3) return null;
  if (best.distance > 0 && second - best.distance < 2) return null;
  return best.variant;
}

export function isMantraJapa(puja: Pick<Pooja, "optionName">): boolean {
  return (puja.optionName ?? "").trim().toLowerCase() === "mantra";
}
