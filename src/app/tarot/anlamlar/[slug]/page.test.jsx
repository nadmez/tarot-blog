import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { tarotCardGroups } from "@/data/tarotCards";
import * as detailsRegistry from "@/data/cardDetails";
import TarotCardDetailPage, {
  generateMetadata,
  generateStaticParams,
} from "./page";

const NEXT_NOT_FOUND = "NEXT_NOT_FOUND";

const notFound = vi.hoisted(() => {
  return vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  });
});

vi.mock("next/navigation", () => ({ notFound }));

const INDEX_CARDS = tarotCardGroups.flatMap((group) => group.cards);
const INDEX_SLUGS = INDEX_CARDS.map((card) => card.slug);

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

const DETAIL_ENTRIES = resolveRegistryEntries(detailsRegistry);

function detailFor(slug) {
  return DETAIL_ENTRIES.find((entry) => entry.slug === slug);
}

function cardFor(slug) {
  return INDEX_CARDS.find((card) => card.slug === slug);
}

function isPresent(value) {
  return typeof value === "string" && value.trim() !== "";
}

function sectionFor(heading) {
  return heading.closest("section") ?? heading.parentElement;
}

function nonEmptyParagraphs(section) {
  return Array.from(section.querySelectorAll("p"))
    .map((paragraph) => paragraph.textContent.trim())
    .filter((text) => text !== "");
}

function expectedSectionHeadings(entry) {
  const headings = ["Anahtar Kelimeler"];

  if (isPresent(entry.attributes)) {
    headings.push("Nitelikler");
  }

  headings.push("Genel Anlam", "Ters Anlam");

  if (isPresent(entry.affirmation)) {
    headings.push("Olumlama");
  }

  if (isPresent(entry.journalingPrompt)) {
    headings.push("Günlük Sorusu");
  }

  return headings;
}

async function renderDetail(slug) {
  const element = await TarotCardDetailPage({
    params: Promise.resolve({ slug }),
  });

  return render(element);
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("generateStaticParams", () => {
  test("returns exactly the 78 unique index slugs", async () => {
    const params = await generateStaticParams();

    expect(params).toHaveLength(78);

    const slugs = params.map((param) => param.slug);
    expect(new Set(slugs).size).toBe(78);
    expect([...slugs].sort()).toEqual([...INDEX_SLUGS].sort());
  });
});

describe("generateMetadata", () => {
  test("returns the Turkish title and a description naming the requested card", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: "deli" }),
    });

    expect(metadata.title).toBe("Deli Tarot Kartı Anlamı | Tarot Falı");
    expect(typeof metadata.description).toBe("string");
    expect(metadata.description.trim().length).toBeGreaterThan(0);
    expect(metadata.description).toContain("Deli");
    expect(metadata.description).toMatch(/[çğıöşü]/i);
  });

  test("does not throw for an unknown slug before the not-found behavior", async () => {
    let metadataError;

    try {
      await generateMetadata({
        params: Promise.resolve({ slug: "boyle-bir-kart-yok" }),
      });
    } catch (error) {
      metadataError = error;
    }

    expect(metadataError).toBeUndefined();
  });
});

describe("card detail content", () => {
  const SLUG = "deli";

  test("renders exactly one h1 with the card name and the dataset image", async () => {
    await renderDetail(SLUG);

    const card = cardFor(SLUG);
    const h1s = screen.getAllByRole("heading", { level: 1 });

    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveAccessibleName(card.name);

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", card.image);
    expect(image).toHaveAttribute("alt", `${card.name} tarot kartı`);
    expect(image.getAttribute("alt").trim()).not.toBe("");
  });

  test("renders exactly one back link to the index with the required accessible name", async () => {
    await renderDetail(SLUG);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);

    const backLink = screen.getByRole("link", {
      name: "Tüm kart anlamlarına dön",
    });
    expect(backLink).toHaveAttribute("href", "/tarot/anlamlar");
  });

  test("renders the section headings in the honest, spec-defined order", async () => {
    await renderDetail(SLUG);

    const entry = detailFor(SLUG);
    const headings = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent.trim());

    expect(headings).toEqual(expectedSectionHeadings(entry));
  });

  test("renders the keywords as a distinct 3-to-6 item unordered list", async () => {
    await renderDetail(SLUG);

    const entry = detailFor(SLUG);
    const heading = screen.getByRole("heading", {
      level: 2,
      name: "Anahtar Kelimeler",
    });
    const items = within(sectionFor(heading))
      .getAllByRole("listitem")
      .map((item) => item.textContent.trim());

    expect(items.length).toBeGreaterThanOrEqual(3);
    expect(items.length).toBeLessThanOrEqual(6);
    items.forEach((item) => expect(item).not.toBe(""));
    expect(new Set(items).size).toBe(items.length);
    expect(items).toEqual(entry.keywords.map((keyword) => keyword.trim()));
  });

  test("renders the general meaning and reversed meaning as paragraphs", async () => {
    await renderDetail(SLUG);

    const entry = detailFor(SLUG);

    const general = nonEmptyParagraphs(
      sectionFor(screen.getByRole("heading", { level: 2, name: "Genel Anlam" }))
    );
    expect(general.length).toBeGreaterThanOrEqual(1);
    expect(general.join(" ")).toContain(entry.generalMeaning.trim());

    const reversed = nonEmptyParagraphs(
      sectionFor(screen.getByRole("heading", { level: 2, name: "Ters Anlam" }))
    );
    expect(reversed.length).toBeGreaterThanOrEqual(1);
    expect(reversed.join(" ")).toContain(entry.reversed.trim());
  });

  test("renders the affirmation inside a quoted element", async () => {
    const { container } = await renderDetail(SLUG);

    const entry = detailFor(SLUG);
    const quote = container.querySelector("blockquote, q");

    expect(quote).not.toBeNull();
    expect(quote.textContent.trim()).toContain(entry.affirmation.trim());
  });

  test("renders the journaling prompt as text", async () => {
    await renderDetail(SLUG);

    const entry = detailFor(SLUG);
    const heading = screen.getByRole("heading", {
      level: 2,
      name: "Günlük Sorusu",
    });

    expect(sectionFor(heading).textContent).toContain(
      entry.journalingPrompt.trim()
    );
  });

  test("renders optional attributes text when the content provides them", async () => {
    await renderDetail(SLUG);

    const entry = detailFor(SLUG);
    if (!isPresent(entry.attributes)) {
      expect(
        screen.queryByRole("heading", { level: 2, name: "Nitelikler" })
      ).not.toBeInTheDocument();
      return;
    }

    const heading = screen.getByRole("heading", {
      level: 2,
      name: "Nitelikler",
    });
    const text = sectionFor(heading)
      .textContent.replace("Nitelikler", "")
      .trim();

    expect(text).toContain(entry.attributes.trim());
  });

  test("does not render reference-site artifacts", async () => {
    const { container } = await renderDetail(SLUG);

    expect(screen.queryByText(/Theme song/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Journaling prompt/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\bKeywords\b/)).not.toBeInTheDocument();
    expect(screen.queryByText(/\bReversed\b/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Blessings/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/thetarotlady/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/newsletter|bülten|abone ol/i)
    ).not.toBeInTheDocument();
    expect(
      container.querySelector(
        'a[href*="thetarotlady"], a[href*="http"], a[href*="instagram"], a[href*="facebook"], a[href*="twitter"], a[href*="x.com"]'
      )
    ).toBeNull();
  });

  test("renders no breadcrumb navigation and no previous/next card links", async () => {
    await renderDetail(SLUG);

    expect(
      screen.queryByRole("navigation", { name: /breadcrumb|sayfa yolu/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /önceki|sonraki/i })
    ).not.toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  test("uses the required centered column and card image styling", async () => {
    const { container } = await renderDetail(SLUG);

    const root = container.firstElementChild;
    expect(root).toHaveClass("max-w-3xl", "px-4", "sm:px-6", "mx-auto");

    const image = screen.getByRole("img");
    expect(image).toHaveClass("aspect-[2/3]");
    expect(image.className).toMatch(/rounded/);
    expect(image.className).toMatch(/mx-auto/);
    expect(image.className).toMatch(/max-w-(xs|80|\[20rem\])/);
  });
});

describe("unknown slug", () => {
  test("invokes notFound and renders no card content", async () => {
    await expect(
      Promise.resolve().then(() =>
        TarotCardDetailPage({
          params: Promise.resolve({ slug: "boyle-bir-kart-yok" }),
        })
      )
    ).rejects.toThrow(NEXT_NOT_FOUND);

    expect(notFound).toHaveBeenCalledTimes(1);
    expect(document.body.textContent).toBe("");
  });
});
