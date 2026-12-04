import { describe, expect, it } from "vitest";
import { parseFrontmatter } from "@/lib/frontmatter";
import { parseHeadTags, parseJsonLd } from "@/lib/page-head";

describe("parseHeadTags", () => {
  it("keeps meta and link tags and drops everything else", () => {
    const tags = parseHeadTags(
      [
        '<meta name="author" content="Abhimanyu Singh Rana">',
        '<link rel="author" href="https://peaklife.me/">',
        '<meta http-equiv="content-language" content="en">',
        "<script>alert(1)</script>",
        '<meta name="x" content="y" onload="alert(1)">',
      ].join("\n"),
    );
    expect(tags).toEqual([
      { tag: "meta", attrs: { name: "author", content: "Abhimanyu Singh Rana" } },
      { tag: "link", attrs: { rel: "author", href: "https://peaklife.me/" } },
      { tag: "meta", attrs: { "http-equiv": "content-language", content: "en" } },
      { tag: "meta", attrs: { name: "x", content: "y" } },
    ]);
  });
});

describe("parseJsonLd", () => {
  it("accepts one object or an array of objects", () => {
    expect(parseJsonLd('{"@type":"Article","headline":"Aquarius"}')).toEqual([
      { "@type": "Article", headline: "Aquarius" },
    ]);
    expect(parseJsonLd('[{"@type":"Article"},{"@type":"FAQPage"}]')).toEqual([
      { "@type": "Article" },
      { "@type": "FAQPage" },
    ]);
  });

  it("ignores invalid JSON", () => {
    expect(parseJsonLd("not json")).toEqual([]);
    expect(parseJsonLd("")).toEqual([]);
  });

  it("reads a multiline schema block from frontmatter", () => {
    const raw = [
      "---",
      "title: Aquarius",
      "head: |",
      '  <meta name="author" content="Abhimanyu Singh Rana">',
      "schema: |",
      "  {",
      '    "@type": "Article",',
      '    "headline": "Aquarius"',
      "  }",
      "---",
      "",
      "Body.",
    ].join("\n");
    const { data } = parseFrontmatter(raw);
    expect(parseHeadTags(data.head)).toEqual([
      { tag: "meta", attrs: { name: "author", content: "Abhimanyu Singh Rana" } },
    ]);
    expect(parseJsonLd(data.schema)).toEqual([{ "@type": "Article", headline: "Aquarius" }]);
  });
});
