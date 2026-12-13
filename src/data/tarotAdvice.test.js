import { describe, expect, test } from "vitest";
import { tarotCardGroups } from "@/data/tarotCards";
import { tarotAdviceBySlug } from "@/data/tarotAdvice";

const SLUGS = tarotCardGroups.flatMap((group) =>
  group.cards.map((card) => card.slug)
);

const ENTRIES = SLUGS.map((slug) => [slug, tarotAdviceBySlug[slug]]);

const TURKISH_LETTERS = /[a-zçğıöşü]/i;
// Capital dotted İ does not case-fold against i/ı under /i in non-unicode
// regexes, so it is listed explicitly; â/î/û appear in some Turkish words.
const TURKISH_WORD = /^[a-zçğıöşüâîûİ0-9'’-]+$/i;
// Checked per word with exact matching: \b boundaries treat Turkish letters
// as non-word characters, so /\bbe\b/ would falsely match "Beş".
const ENGLISH_WORDS = new Set([
  "the",
  "and",
  "your",
  "you",
  "take",
  "trust",
  "be",
  "brave",
  "chance",
  "card",
  "advice",
  "guidance",
  "with",
  "for",
  "this",
  "that",
  "from",
  "have",
  "will",
  "make",
  "let",
  "just",
  "more",
  "into",
  "about",
  "wands",
  "cups",
  "swords",
  "pentacles",
  "arcana",
]);
const REFERENCE_ARTIFACTS =
  /thetarotlady|https?:|www\.|\.com\b|\.org\b|\.net\b|source|credit/i;

function isEnglishWord(word) {
  return ENGLISH_WORDS.has(word.toLocaleLowerCase("tr-TR"));
}

function wordCount(value) {
  return value.trim().split(/\s+/).length;
}

describe("tarotAdviceBySlug keys", () => {
  test("is a plain object keyed by exactly the 78 tarotCardGroups slugs", () => {
    expect(tarotAdviceBySlug).toBeTypeOf("object");
    expect(tarotAdviceBySlug).not.toBeNull();
    expect(Array.isArray(tarotAdviceBySlug)).toBe(false);
    expect(SLUGS).toHaveLength(78);

    expect(Object.keys(tarotAdviceBySlug).sort()).toEqual([...SLUGS].sort());
    expect(new Set(SLUGS).size).toBe(78);
  });

  test("has no missing, extra or differently cased keys", () => {
    const keys = Object.keys(tarotAdviceBySlug);
    const missing = SLUGS.filter((slug) => !(slug in tarotAdviceBySlug));
    const extra = keys.filter((key) => !SLUGS.includes(key));

    expect(missing).toEqual([]);
    expect(extra).toEqual([]);
    expect(keys).toHaveLength(78);
    expect(new Set(keys).size).toBe(78);
  });
});

describe("tarotAdviceBySlug values", () => {
  test("every value is a non-empty Turkish advice of 2 to 6 words, at most 40 chars, ending with a period", () => {
    ENTRIES.forEach(([slug, advice]) => {
      expect(typeof advice, `advice for ${slug}`).toBe("string");
      expect(advice, `advice for ${slug}`).toBe(advice.trim());
      expect(advice.trim().length, `advice for ${slug}`).toBeGreaterThan(0);
      expect(advice.length, `advice for ${slug}`).toBeLessThanOrEqual(40);
      expect(advice.trim(), `advice for ${slug}`).toMatch(/\.$/);
      expect(wordCount(advice), `advice for ${slug}`).toBeGreaterThanOrEqual(2);
      expect(wordCount(advice), `advice for ${slug}`).toBeLessThanOrEqual(6);
      expect(advice, `advice for ${slug}`).toMatch(TURKISH_LETTERS);

      advice
        .trim()
        .replace(/\.$/, "")
        .split(/\s+/)
        .forEach((word) => {
          expect(word, `word "${word}" for ${slug}`).toMatch(TURKISH_WORD);
          expect(isEnglishWord(word), `word "${word}" for ${slug}`).toBe(false);
        });
    });
  });

  test("all 78 advice values are unique", () => {
    const values = ENTRIES.map(([, advice]) => advice);

    expect(values).toHaveLength(78);
    expect(new Set(values).size).toBe(78);
  });

  test("contains no URLs, thetarotlady references or source credits", () => {
    ENTRIES.forEach(([slug, advice]) => {
      expect(advice, `advice for ${slug}`).not.toMatch(REFERENCE_ARTIFACTS);
    });
  });
});
