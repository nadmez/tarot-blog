import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { tarotCardGroups } from "@/data/tarotCards";
import * as detailsRegistry from "@/data/cardDetails";

const DETAILS_DIR = path.join(process.cwd(), "src", "data", "cardDetails");

const INDEX_SLUGS = tarotCardGroups
  .flatMap((group) => group.cards)
  .map((card) => card.slug);

const FORBIDDEN_STRINGS = [
  "theme song",
  "journaling prompt",
  "keywords",
  "reversed",
  "blessings",
  "thetarotlady",
  "http",
];

function resolveRegistryEntries(registry) {
  const source =
    registry.cardDetails ??
    registry.cards ??
    registry.registry ??
    registry.cardDetailsBySlug ??
    registry.default;

  if (Array.isArray(source)) {
    return source;
  }

  if (source && typeof source === "object") {
    return Object.values(source);
  }

  throw new Error(
    "src/data/cardDetails/index.js must export a cardDetails array or slug-keyed object"
  );
}

const entries = resolveRegistryEntries(detailsRegistry);

function bySlug(slug) {
  return entries.find((entry) => entry.slug === slug);
}

function textFields(entry) {
  return [
    entry.generalMeaning,
    entry.reversed,
    entry.affirmation,
    entry.journalingPrompt,
    entry.attributes,
    ...(Array.isArray(entry.keywords) ? entry.keywords : []),
  ].filter((value) => typeof value === "string");
}

describe("cardDetails registry", () => {
  test("contains one entry per index slug, with no duplicates and no extras", () => {
    expect(entries).toHaveLength(78);

    const slugs = entries.map((entry) => entry.slug);
    expect(new Set(slugs).size).toBe(78);
    expect([...slugs].sort()).toEqual([...INDEX_SLUGS].sort());
  });

  test("has a JSON file for every registry slug", () => {
    entries.forEach((entry) => {
      const filename = path.join(DETAILS_DIR, `${entry.slug}.json`);
      expect(fs.existsSync(filename), `missing ${filename}`).toBe(true);
    });
  });

  test.each(INDEX_SLUGS)("has a content entry for %s", (slug) => {
    expect(bySlug(slug)).toBeDefined();
  });
});

describe("required content fields", () => {
  test("every entry has 3 to 6 distinct, non-empty keywords", () => {
    entries.forEach((entry) => {
      expect(Array.isArray(entry.keywords), `${entry.slug} keywords`).toBe(
        true
      );
      expect(entry.keywords.length).toBeGreaterThanOrEqual(3);
      expect(entry.keywords.length).toBeLessThanOrEqual(6);

      entry.keywords.forEach((keyword) => {
        expect(typeof keyword).toBe("string");
        expect(keyword.trim()).not.toBe("");
      });

      const normalized = entry.keywords.map((keyword) => keyword.trim());
      expect(new Set(normalized).size).toBe(normalized.length);
    });
  });

  test("every entry has a general meaning of at least 200 characters", () => {
    entries.forEach((entry) => {
      expect(typeof entry.generalMeaning).toBe("string");
      expect(entry.generalMeaning.trim().length).toBeGreaterThanOrEqual(200);
    });
  });

  test("every entry has a reversed meaning of at least 100 characters", () => {
    entries.forEach((entry) => {
      expect(typeof entry.reversed).toBe("string");
      expect(entry.reversed.trim().length).toBeGreaterThanOrEqual(100);
    });
  });

  test("every entry has a non-empty affirmation and journaling prompt", () => {
    entries.forEach((entry) => {
      expect(typeof entry.affirmation).toBe("string");
      expect(entry.affirmation.trim()).not.toBe("");

      expect(typeof entry.journalingPrompt).toBe("string");
      expect(entry.journalingPrompt.trim()).not.toBe("");
    });
  });

  test("optional attributes is a non-empty string when present", () => {
    entries.forEach((entry) => {
      if (entry.attributes === undefined || entry.attributes === null) {
        return;
      }

      expect(typeof entry.attributes).toBe("string");
      expect(entry.attributes.trim()).not.toBe("");
    });
  });
});

describe("content uniqueness", () => {
  test.each([
    ["generalMeaning"],
    ["reversed"],
    ["affirmation"],
    ["journalingPrompt"],
  ])("does not repeat %s across cards", (field) => {
    const values = entries.map((entry) => entry[field].trim());
    expect(new Set(values).size).toBe(entries.length);
  });
});

describe("content purity", () => {
  test.each(FORBIDDEN_STRINGS)(
    "contains no %s artifact in any text field",
    (forbidden) => {
      entries.forEach((entry) => {
        const haystack = textFields(entry).join("\n").toLowerCase();
        expect(haystack).not.toContain(forbidden);
      });
    }
  );

  test("all prose is Turkish, not English", () => {
    entries.forEach((entry) => {
      const prose = `${entry.generalMeaning} ${entry.reversed} ${entry.affirmation} ${entry.journalingPrompt}`;

      expect(prose).toMatch(/[çğıöşüÇĞİÖŞÜ]/);
      expect(prose).not.toMatch(
        /\b(the|and|this|that|with|your|you|from|because|when|which|their)\b/i
      );
    });
  });
});
