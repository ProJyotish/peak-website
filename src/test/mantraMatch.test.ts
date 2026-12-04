import { describe, expect, it } from "vitest";
import { matchMantraVariant, toMantraId } from "@/lib/mantra";
import type { PoojaVariant } from "@/lib/pooja";

const variants: PoojaVariant[] = [
  {
    id: "gid://shopify/ProductVariant/1",
    numericId: "1",
    title: "om vakratuṇḍāya namaḥ",
    price: 1650,
    sku: "JAPA-OM-VAKRATUNDAYA-NAMAH",
  },
  {
    id: "gid://shopify/ProductVariant/2",
    numericId: "2",
    title: "om namaḥ śivāya",
    price: 1650,
    sku: "JAPA-OM-NAMAH-SIVAYA",
  },
];

describe("toMantraId", () => {
  it("strips IAST marks and is stable on an existing slug", () => {
    expect(toMantraId("om vakratuṇḍāya namaḥ")).toBe("om-vakratundaya-namah");
    expect(toMantraId("om-vakratundaya-namah")).toBe("om-vakratundaya-namah");
  });
});

describe("matchMantraVariant", () => {
  it("preselects the SKU from a remedy mantra_id", () => {
    expect(matchMantraVariant(variants, { mantraId: "om-vakratundaya-namah" })?.id).toBe(
      "gid://shopify/ProductVariant/1",
    );
  });

  it("matches display text when the link only carries the mantra", () => {
    expect(matchMantraVariant(variants, { mantra: "om namaḥ śivāya" })?.sku).toBe("JAPA-OM-NAMAH-SIVAYA");
  });

  it("returns null when the link names nothing in the catalog", () => {
    expect(matchMantraVariant(variants, { mantraId: "not-a-mantra" })).toBeNull();
    expect(matchMantraVariant(variants, {})).toBeNull();
  });

  it("accepts the remedy spelling when one catalog mantra is clearly closest", () => {
    const list: PoojaVariant[] = [
      ...variants,
      {
        id: "gid://shopify/ProductVariant/3",
        numericId: "3",
        title: "om kṣauṁ namo bhagavate nṛsiṁhāya",
        price: 1650,
        sku: "JAPA-OM-KSAUM-NAMO-BHAGAVATE-NRSIMHAYA",
      },
      {
        id: "gid://shopify/ProductVariant/4",
        numericId: "4",
        title: "om namaḥ śivāya namo rāmeśvarāya",
        price: 1650,
        sku: "JAPA-OM-NAMAH-SIVAYA-NAMO-RAMESVARAYA",
      },
    ];
    expect(matchMantraVariant(list, { mantra: "aum̐ kṣauṁ namo bhagavate nṛsiṁhāya" })?.id).toBe(
      "gid://shopify/ProductVariant/3",
    );
    expect(matchMantraVariant(list, { mantra: "namaḥ śivāya namo rāmeśvarāya" })?.id).toBe(
      "gid://shopify/ProductVariant/4",
    );
    expect(matchMantraVariant(list, { mantra: "vakratuṇḍāya huṁ" })).toBeNull();
  });
});
