export type HeadTag = {
  tag: "meta" | "link";
  attrs: Record<string, string>;
};

const TAG_RE = /<(meta|link)\b([^>]*?)\/?>/gi;
const ATTR_RE =
  /([A-Za-z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;

const REACT_ATTR: Record<string, string> = {
  charset: "charSet",
  crossorigin: "crossOrigin",
  hreflang: "hrefLang",
  "http-equiv": "httpEquiv",
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** JSON-LD from a frontmatter `schema` value: one object, or an array of objects. */
export function parseJsonLd(raw: string | undefined): unknown[] {
  const text = raw?.trim();
  if (!text) return [];
  try {
    const value = JSON.parse(text) as unknown;
    if (Array.isArray(value)) return value.filter(isPlainObject);
    return isPlainObject(value) ? [value] : [];
  } catch {
    return [];
  }
}

/**
 * Extra `<meta>` and `<link>` tags from a frontmatter `head` block.
 * Other tags, and attributes whose names start with `on`, are dropped.
 */
export function parseHeadTags(raw: string | undefined): HeadTag[] {
  const text = raw?.trim();
  if (!text) return [];
  const tags: HeadTag[] = [];
  for (const match of text.matchAll(TAG_RE)) {
    const tag = match[1].toLowerCase() as "meta" | "link";
    const attrs: Record<string, string> = {};
    for (const attr of (match[2] ?? "").matchAll(ATTR_RE)) {
      const name = attr[1].toLowerCase();
      if (!/^[a-z][a-z0-9:-]*$/.test(name) || name.startsWith("on")) continue;
      attrs[name] = attr[2] ?? attr[3] ?? attr[4] ?? "";
    }
    if (tag === "meta" && attrs.charset == null && attrs.content == null) continue;
    if (tag === "link" && attrs.href == null && attrs.rel == null) continue;
    tags.push({ tag, attrs });
  }
  return tags;
}

/** Map HTML attribute names onto the React props Helmet expects. */
export function headTagProps(attrs: Record<string, string>): Record<string, string> {
  const props: Record<string, string> = {};
  for (const [name, value] of Object.entries(attrs)) {
    props[REACT_ATTR[name] ?? name] = value;
  }
  return props;
}
