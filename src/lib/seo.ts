import { SITE } from "@/lib/site";

/** Shared SEO terms for every product page. */
export const PRODUCT_SEO_KEYWORDS = [
  "daily horoscope",
  "personalized horoscope",
  "kundali",
  "kundli",
  "rashi",
  "birth chart",
  "vedic astrology chart",
  "astrology chat",
  "AI astrology",
  "jyotish",
  "personalized astrology",
  "online kundali",
  "rashi chart",
] as const;

/** Default share image (1200×630) for Open Graph + Twitter cards. */
export const DEFAULT_OG_IMAGE = "/home/og.png";

export type PageSeo = {
  title: string;
  description: string;
  keywords: string[];
  path: string;
  /** Open Graph type — defaults to website */
  type?: "website" | "article" | "product";
  /** Absolute or site-relative image URL for og/twitter cards */
  image?: string;
  noindex?: boolean;
};

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `https://${SITE.domain}${normalized === "/" ? "" : normalized}`;
}

export function absoluteImageUrl(image?: string): string {
  if (!image) return absoluteUrl(DEFAULT_OG_IMAGE);
  if (/^https?:\/\//i.test(image)) return image;
  return absoluteUrl(image);
}

export function keywordsToString(keywords: string[]): string {
  return [...new Set(keywords.map((k) => k.trim()).filter(Boolean))].join(", ");
}

export function productSeoKeywords(...pageTerms: string[]): string[] {
  return [...PRODUCT_SEO_KEYWORDS, ...pageTerms];
}

const organizationId = `${SITE.peakUrl}/#organization`;

/** Play, App Store, and PeakLife profiles. Social profiles sit beside the store links in `sameAs`. */
export const SITE_SAME_AS = [
  SITE.social.instagram,
  SITE.social.linkedin,
  SITE.stores.android,
  SITE.stores.ios,
] as const;

/** Organization + SoftwareApplication JSON-LD for the marketing site. */
export function peakJsonLd(): unknown[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": organizationId,
      name: SITE.name,
      legalName: SITE.legalName,
      url: `${SITE.peakUrl}/`,
      sameAs: [...SITE_SAME_AS],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: SITE.name,
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Android, iOS, Web",
      url: `${SITE.peakUrl}/`,
      installUrl: [SITE.stores.android, SITE.stores.ios],
      publisher: { "@id": organizationId },
    },
  ];
}
