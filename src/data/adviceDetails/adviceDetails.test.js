import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { tarotCardGroups } from "@/data/tarotCards";
import { adviceDetails } from "@/data/adviceDetails";

const ADVICE_DETAILS_DIR = path.join(
  process.cwd(),
  "src",
  "data",
  "adviceDetails"
);

const INDEX_SLUGS = tarotCardGroups
  .flatMap((group) => group.cards)
  .map((card) => card.slug);

const FORBIDDEN_PATTERNS = [
  ["thetarotlady", /thetarotlady/i],
  ["The Tarot Lady", /the tarot lady/i],
  ["Blessings", /blessings/i],
  ["Theresa", /\btheresa\b/i],
  ["Theme song", /theme song/i],
  ["Tarot Advice", /tarot advice/i],
  ["English Reversed label", /\breversed\b/i],
  ["English Upright label", /\bupright\b/i],
  ["English Questions label", /\bquestions\b/i],
  ["http:// URL", /http:\/\//i],
  ["https:// URL", /https:\/\//i],
  ["newsletter/signup copy", /\b(newsletter|subscribe|bülten|abone ol)\b/i],
];

function bySlug(slug) {
  return adviceDetails.find((entry) => entry.slug === slug);
}

function textFields(entry) {
  return [
    entry.uprightAdvice,
    entry.reversedAdvice,
    ...(Array.isArray(entry.questions) ? entry.questions : []),
  ].filter((value) => typeof value === "string");
}

describe("adviceDetails registry", () => {
  test("exports an array with one entry per index slug, with no duplicates and no extras", () => {
    expect(Array.isArray(adviceDetails)).toBe(true);
    expect(adviceDetails).toHaveLength(78);

    const slugs = adviceDetails.map((entry) => entry.slug);
    expect(new Set(slugs).size).toBe(78);
    expect([...slugs].sort()).toEqual([...INDEX_SLUGS].sort());
  });

  test("has a matching JSON file for every registry slug", () => {
    adviceDetails.forEach((entry) => {
      const filename = path.join(ADVICE_DETAILS_DIR, `${entry.slug}.json`);
      expect(fs.existsSync(filename), `missing ${filename}`).toBe(true);

      const parsed = JSON.parse(fs.readFileSync(filename, "utf8"));
      expect(parsed.slug).toBe(entry.slug);
    });
  });

  test.each(INDEX_SLUGS)("has a content entry for %s", (slug) => {
    expect(bySlug(slug)).toBeDefined();
  });

  test("does not duplicate or override name, image, or shortAdvice fields", () => {
    adviceDetails.forEach((entry) => {
      expect(entry).not.toHaveProperty("name");
      expect(entry).not.toHaveProperty("image");
      expect(entry).not.toHaveProperty("shortAdvice");
    });
  });
});

describe("required and optional content fields", () => {
  test("every entry has uprightAdvice of at least 200 characters", () => {
    adviceDetails.forEach((entry) => {
      expect(typeof entry.uprightAdvice, `${entry.slug} uprightAdvice`).toBe(
        "string"
      );
      expect(
        entry.uprightAdvice.trim().length,
        `${entry.slug} uprightAdvice length`
      ).toBeGreaterThanOrEqual(200);
    });
  });

  test("every entry has reversedAdvice of at least 100 characters", () => {
    adviceDetails.forEach((entry) => {
      expect(typeof entry.reversedAdvice, `${entry.slug} reversedAdvice`).toBe(
        "string"
      );
      expect(
        entry.reversedAdvice.trim().length,
        `${entry.slug} reversedAdvice length`
      ).toBeGreaterThanOrEqual(100);
    });
  });

  test("optional questions, when present, is an array of distinct non-empty Turkish strings", () => {
    adviceDetails.forEach((entry) => {
      if (entry.questions === undefined) {
        return;
      }

      expect(Array.isArray(entry.questions), `${entry.slug} questions`).toBe(
        true
      );
      entry.questions.forEach((question) => {
        expect(typeof question, `${entry.slug} question type`).toBe("string");
        expect(question.trim(), `${entry.slug} question non-empty`).not.toBe(
          ""
        );
      });

      const normalized = entry.questions.map((question) => question.trim());
      expect(new Set(normalized).size, `${entry.slug} distinct questions`).toBe(
        normalized.length
      );
    });
  });
});

describe("content uniqueness", () => {
  test.each([["uprightAdvice"], ["reversedAdvice"]])(
    "does not repeat %s across cards",
    (field) => {
      const values = adviceDetails.map((entry) => entry[field].trim());
      expect(new Set(values).size).toBe(adviceDetails.length);
    }
  );
});

describe("content purity", () => {
  test.each(FORBIDDEN_PATTERNS)(
    "contains no %s artifact in any text field",
    (_label, pattern) => {
      adviceDetails.forEach((entry) => {
        const haystack = textFields(entry).join("\n");
        expect(haystack, `${entry.slug} matched ${pattern}`).not.toMatch(
          pattern
        );
      });
    }
  );

  test("all prose is natural Turkish, not English", () => {
    adviceDetails.forEach((entry) => {
      const prose = textFields(entry).join(" ");

      expect(prose, `${entry.slug} Turkish chars`).toMatch(/[çğıöşüÇĞİÖŞÜ]/);
      expect(prose, `${entry.slug} English stopwords`).not.toMatch(
        /\b(the|and|this|that|with|your|you|from|because|when|which|their)\b/i
      );
    });
  });
});
