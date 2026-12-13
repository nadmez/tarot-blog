import { readFileSync } from "node:fs";
import path from "node:path";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { tarotCardGroups } from "@/data/tarotCards";
import { tarotAdviceBySlug } from "@/data/tarotAdvice";
import { adviceDetails } from "@/data/adviceDetails";
import TarotAdviceDetailPage, {
  generateMetadata,
  generateStaticParams,
} from "./page";

const NEXT_REDIRECT = "NEXT_REDIRECT";

const redirect = vi.hoisted(() => {
  return vi.fn((destination) => {
    throw new Error(`${NEXT_REDIRECT}:${destination}`);
  });
});

vi.mock("next/navigation", () => ({ redirect }));

const INDEX_CARDS = tarotCardGroups.flatMap((group) => group.cards);
const INDEX_SLUGS = INDEX_CARDS.map((card) => card.slug);

function cardFor(slug) {
  return INDEX_CARDS.find((card) => card.slug === slug);
}

function detailFor(slug) {
  return adviceDetails.find((entry) => entry.slug === slug);
}

function validQuestions(entry) {
  if (!Array.isArray(entry?.questions)) {
    return [];
  }

  return entry.questions
    .filter(
      (question) => typeof question === "string" && question.trim() !== ""
    )
    .map((question) => question.trim());
}

function sectionFor(heading) {
  return heading.closest("section") ?? heading.parentElement;
}

function expectedHeadings(entry) {
  const headings = ["Kartın Tavsiyesi", "Ters Geldiğinde"];

  if (validQuestions(entry).length > 0) {
    headings.push("Düşündüren Sorular");
  }

  return headings;
}

async function renderDetail(slug, PageComponent = TarotAdviceDetailPage) {
  const element = await PageComponent({
    params: Promise.resolve({ slug }),
  });

  return render(element);
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("server component contract", () => {
  test("is a server component with no use client directive", () => {
    const source = readFileSync(
      path.resolve(process.cwd(), "src/app/tarot/tavsiyeler/[slug]/page.js"),
      "utf8"
    );

    expect(source).not.toMatch(/["']use client["']/);
  });
});

describe("generateStaticParams", () => {
  test("returns exactly 78 unique slugs matching tarotCardGroups", async () => {
    const params = await generateStaticParams();

    expect(params).toHaveLength(78);

    const slugs = params.map((param) => param.slug);
    expect(new Set(slugs).size).toBe(78);
    expect([...slugs].sort()).toEqual([...INDEX_SLUGS].sort());
  });
});

describe("generateMetadata", () => {
  test("returns the Turkish title and a concise description mentioning card name and advice", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: "deli" }),
    });

    expect(metadata.title).toBe("Deli Tavsiyesi | Tarot Falı");
    expect(typeof metadata.description).toBe("string");
    expect(metadata.description.trim().length).toBeGreaterThan(0);
    expect(metadata.description).toContain("Deli");
    expect(metadata.description).toMatch(/tavsiye/i);
    expect(metadata.description).toMatch(/[çğıöşü]/i);
  });

  test.each([
    ["unknown slug", "boyle-bir-kart-yok"],
    ["differently cased slug", "Deli"],
    ["uppercase slug", "DELI"],
  ])(
    "returns an empty object without throwing for %s",
    async (_label, slug) => {
      const metadata = await generateMetadata({
        params: Promise.resolve({ slug }),
      });

      expect(metadata).toEqual({});
    }
  );
});

describe("advice detail content", () => {
  const SLUG = "deli";

  test("renders top back-link, single h1, centered 2:3 image, and bottom cross-link", async () => {
    await renderDetail(SLUG);

    const card = cardFor(SLUG);

    const backLink = screen.getByRole("link", {
      name: "Tüm kart tavsiyelerine dön",
    });
    expect(backLink).toHaveAttribute("href", "/tarot/tavsiyeler");

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveAccessibleName(card.name);

    expect(
      backLink.compareDocumentPosition(h1s[0]) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", card.image);
    expect(image).toHaveAttribute("alt", `${card.name} tarot kartı`);
    expect(image).toHaveClass(
      "aspect-[2/3]",
      "rounded-2xl",
      "max-w-xs",
      "mx-auto"
    );

    const crossLink = screen.getByRole("link", {
      name: `${card.name} kartının anlamını incele`,
    });
    expect(crossLink).toHaveAttribute("href", `/tarot/anlamlar/${SLUG}`);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
  });

  test("renders the short advice highlight block after the image and before the h2 sections", async () => {
    await renderDetail(SLUG);

    const shortAdvice = tarotAdviceBySlug[SLUG];
    const highlight = screen.getByText(shortAdvice);
    const callout = highlight.closest("blockquote") ?? highlight;

    expect(callout.className).toMatch(/border-accent/);
    expect(callout.className).toMatch(/bg-accent/);

    const image = screen.getByRole("img");
    const firstH2 = screen.getAllByRole("heading", { level: 2 })[0];

    expect(
      image.compareDocumentPosition(callout) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(
      callout.compareDocumentPosition(firstH2) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  test("renders the ordered h2 sections with upright advice, reversed advice, and optional questions", async () => {
    await renderDetail(SLUG);

    const entry = detailFor(SLUG);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s.map((heading) => heading.textContent.trim())).toEqual(
      expectedHeadings(entry)
    );

    expect(screen.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();

    const uprightSection = sectionFor(
      screen.getByRole("heading", { level: 2, name: "Kartın Tavsiyesi" })
    );
    const uprightParagraph = uprightSection.querySelector("p");
    expect(uprightParagraph).not.toBeNull();
    expect(uprightParagraph).toHaveClass(
      "whitespace-pre-line",
      "text-foreground/80"
    );
    expect(uprightParagraph.textContent.trim()).toBe(
      entry.uprightAdvice.trim()
    );

    const reversedSection = sectionFor(
      screen.getByRole("heading", { level: 2, name: "Ters Geldiğinde" })
    );
    const reversedParagraph = reversedSection.querySelector("p");
    expect(reversedParagraph).not.toBeNull();
    expect(reversedParagraph).toHaveClass(
      "whitespace-pre-line",
      "text-foreground/80"
    );
    expect(reversedParagraph.textContent.trim()).toBe(
      entry.reversedAdvice.trim()
    );

    const questions = validQuestions(entry);
    if (questions.length > 0) {
      const questionsSection = sectionFor(
        screen.getByRole("heading", { level: 2, name: "Düşündüren Sorular" })
      );
      const list = within(questionsSection).getByRole("list");
      expect(list.tagName).toBe("UL");
      const items = within(list)
        .getAllByRole("listitem")
        .map((item) => item.textContent.trim());
      expect(items).toEqual(questions);
    }

    const lastH2 = h2s[h2s.length - 1];
    const crossLink = screen.getByRole("link", {
      name: `${cardFor(SLUG).name} kartının anlamını incele`,
    });
    expect(
      lastH2.compareDocumentPosition(crossLink) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  test("matches the meaning detail page layout and typography tokens", async () => {
    const { container } = await renderDetail(SLUG);

    const root = container.firstElementChild;
    expect(root).toHaveClass(
      "mx-auto",
      "max-w-3xl",
      "px-4",
      "py-10",
      "sm:px-6",
      "sm:py-14"
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveClass("font-heading", "text-primary");

    screen.getAllByRole("heading", { level: 2 }).forEach((heading) => {
      expect(heading).toHaveClass("font-heading", "text-primary");
    });

    const backLink = screen.getByRole("link", {
      name: "Tüm kart tavsiyelerine dön",
    });
    expect(backLink).toHaveClass("text-accent");
  });

  test("renders no forms, breadcrumbs, prev/next links, or forbidden artifacts", async () => {
    const { container } = await renderDetail(SLUG);

    expect(container.querySelector("form, input")).toBeNull();
    expect(
      screen.queryByRole("navigation", { name: /breadcrumb|sayfa yolu/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /önceki|sonraki/i })
    ).not.toBeInTheDocument();

    expect(screen.queryByText(/Theme song/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Blessings/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\bTheresa\b/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/thetarotlady|The Tarot Lady/i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/newsletter|bülten|abone ol/i)
    ).not.toBeInTheDocument();
    expect(
      container.querySelector(
        'a[href*="thetarotlady"], a[href*="http"], a[href*="instagram"], a[href*="facebook"], a[href*="twitter"], a[href*="x.com"]'
      )
    ).toBeNull();
  });
});

describe("redirect behavior for invalid or missing slugs", () => {
  test.each([
    ["unknown slug", "boyle-bir-kart-yok"],
    ["differently cased slug", "Deli"],
    ["uppercase slug", "DELI"],
  ])(
    "redirects to /tarot/tavsiyeler for %s and renders nothing",
    async (_label, slug) => {
      await expect(
        Promise.resolve().then(() =>
          TarotAdviceDetailPage({
            params: Promise.resolve({ slug }),
          })
        )
      ).rejects.toThrow(`${NEXT_REDIRECT}:/tarot/tavsiyeler`);

      expect(redirect).toHaveBeenCalledTimes(1);
      expect(redirect).toHaveBeenCalledWith("/tarot/tavsiyeler");
      expect(document.body.textContent).toBe("");
    }
  );

  test("redirects to /tarot/tavsiyeler when a known card slug is missing from adviceDetails", async () => {
    vi.doMock("@/data/adviceDetails", async (importOriginal) => {
      const actual = await importOriginal();
      return {
        adviceDetails: actual.adviceDetails.filter(
          (entry) => entry.slug !== "deli"
        ),
      };
    });
    vi.resetModules();

    try {
      const { default: PageWithMissingDetail } = await import("./page");

      await expect(
        Promise.resolve().then(() =>
          PageWithMissingDetail({
            params: Promise.resolve({ slug: "deli" }),
          })
        )
      ).rejects.toThrow(`${NEXT_REDIRECT}:/tarot/tavsiyeler`);

      expect(redirect).toHaveBeenCalledTimes(1);
      expect(redirect).toHaveBeenCalledWith("/tarot/tavsiyeler");
      expect(document.body.textContent).toBe("");
    } finally {
      vi.doUnmock("@/data/adviceDetails");
      vi.resetModules();
    }
  });
});

describe("edge cases", () => {
  test.each([
    ["missing", undefined],
    ["empty", ""],
    ["whitespace-only", "   "],
  ])(
    "renders aria-hidden placeholder and no img when card image is %s",
    async (_label, image) => {
      vi.doMock("@/data/tarotCards", async (importOriginal) => {
        const actual = await importOriginal();
        return {
          tarotCardGroups: actual.tarotCardGroups.map((group) => ({
            ...group,
            cards: group.cards.map((card) =>
              card.slug === "deli" ? { ...card, image } : card
            ),
          })),
        };
      });
      vi.resetModules();

      try {
        const { default: PageWithMissingImage } = await import("./page");
        const { container } = await renderDetail("deli", PageWithMissingImage);

        expect(screen.queryByRole("img")).not.toBeInTheDocument();

        const placeholder = container.querySelector('[aria-hidden="true"]');
        expect(placeholder).not.toBeNull();
        expect(placeholder.textContent.trim()).toContain("✦");
        expect(placeholder).toHaveClass(
          "aspect-[2/3]",
          "rounded-2xl",
          "border-dashed"
        );
        expect(placeholder.className).toMatch(/border-accent/);
      } finally {
        vi.doUnmock("@/data/tarotCards");
        vi.resetModules();
      }
    }
  );

  test.each([
    ["missing", undefined],
    ["empty", ""],
    ["whitespace-only", "   "],
  ])(
    "omits the short advice highlight block when tarotAdviceBySlug entry is %s",
    async (_label, shortAdvice) => {
      vi.doMock("@/data/tarotAdvice", async (importOriginal) => {
        const actual = await importOriginal();
        const nextAdvice = { ...actual.tarotAdviceBySlug };
        if (shortAdvice === undefined) {
          delete nextAdvice.deli;
        } else {
          nextAdvice.deli = shortAdvice;
        }
        return { tarotAdviceBySlug: nextAdvice };
      });
      vi.resetModules();

      try {
        const { default: PageWithoutShortAdvice } = await import("./page");
        const { container } = await renderDetail(
          "deli",
          PageWithoutShortAdvice
        );

        expect(container.querySelector("blockquote")).toBeNull();
        expect(
          screen.queryByText(tarotAdviceBySlug.deli)
        ).not.toBeInTheDocument();
        expect(
          screen.getByRole("heading", { level: 1, name: "Deli" })
        ).toBeInTheDocument();
        expect(screen.getByRole("img")).toBeInTheDocument();
        expect(
          screen.getByRole("heading", { level: 2, name: "Kartın Tavsiyesi" })
        ).toBeInTheDocument();
        expect(
          screen.getByRole("heading", { level: 2, name: "Ters Geldiğinde" })
        ).toBeInTheDocument();
      } finally {
        vi.doUnmock("@/data/tarotAdvice");
        vi.resetModules();
      }
    }
  );

  test.each([
    ["missing", undefined],
    ["empty", []],
    ["whitespace-only", ["", "   ", "\n\t"]],
  ])(
    "omits the Düşündüren Sorular section when questions is %s",
    async (_label, questions) => {
      vi.doMock("@/data/adviceDetails", async (importOriginal) => {
        const actual = await importOriginal();
        return {
          adviceDetails: actual.adviceDetails.map((entry) =>
            entry.slug === "deli" ? { ...entry, questions } : entry
          ),
        };
      });
      vi.resetModules();

      try {
        const { default: PageWithoutQuestions } = await import("./page");
        await renderDetail("deli", PageWithoutQuestions);

        expect(
          screen.queryByRole("heading", {
            level: 2,
            name: "Düşündüren Sorular",
          })
        ).not.toBeInTheDocument();
        expect(screen.queryByRole("list")).not.toBeInTheDocument();
      } finally {
        vi.doUnmock("@/data/adviceDetails");
        vi.resetModules();
      }
    }
  );

  test("filters blank entries and renders trimmed questions when questions has mixed values", async () => {
    vi.doMock("@/data/adviceDetails", async (importOriginal) => {
      const actual = await importOriginal();
      return {
        adviceDetails: actual.adviceDetails.map((entry) =>
          entry.slug === "deli"
            ? {
                ...entry,
                questions: [
                  "  İlk düşündüren soru nedir?  ",
                  "",
                  "   ",
                  "İkinci soru ne anlatıyor?",
                ],
              }
            : entry
        ),
      };
    });
    vi.resetModules();

    try {
      const { default: PageWithMixedQuestions } = await import("./page");
      await renderDetail("deli", PageWithMixedQuestions);

      const heading = screen.getByRole("heading", {
        level: 2,
        name: "Düşündüren Sorular",
      });
      const list = within(sectionFor(heading)).getByRole("list");
      expect(list.tagName).toBe("UL");

      const items = within(list)
        .getAllByRole("listitem")
        .map((item) => item.textContent.trim());
      expect(items).toEqual([
        "İlk düşündüren soru nedir?",
        "İkinci soru ne anlatıyor?",
      ]);
    } finally {
      vi.doUnmock("@/data/adviceDetails");
      vi.resetModules();
    }
  });
});
