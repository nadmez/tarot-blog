import { readFileSync } from "node:fs";
import path from "node:path";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { tarotCardGroups } from "@/data/tarotCards";
import { tarotAdviceBySlug } from "@/data/tarotAdvice";
import TarotAdvicePage, { metadata } from "./page";

const EXPECTED_GROUP_CARD_COUNTS = [22, 14, 14, 14, 14];

const EXPECTED_NAV_LINKS = [
  { label: "Büyük Arkana", href: "#buyuk-arkana" },
  { label: "Asalar", href: "#asalar" },
  { label: "Kupalar", href: "#kupalar" },
  { label: "Kılıçlar", href: "#kiliclar" },
  { label: "Tılsımlar", href: "#tilsimlar" },
];

const ALL_CARDS = tarotCardGroups.flatMap((group) => group.cards);

function sectionById(container, id) {
  return container.querySelector(`section#${id}`);
}

function articlesIn(section) {
  return within(section).getAllByRole("article");
}

function headingTextsIn(section, level) {
  return within(section)
    .getAllByRole("heading", { level })
    .map((heading) => heading.textContent.trim());
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

describe("metadata", () => {
  test("exports the required Turkish title and a description mentioning 78 cards and advice", () => {
    expect(metadata.title).toBe("Tarot Kart Tavsiyeleri | Tarot Falı");
    expect(typeof metadata.description).toBe("string");
    expect(metadata.description.trim().length).toBeGreaterThan(0);
    expect(metadata.description).toMatch(/78/);
    expect(metadata.description).toMatch(/tarot kart/i);
    expect(metadata.description).toMatch(/tavsiye/i);
    expect(metadata.description).toMatch(/[çğıöşü]/i);
  });
});

describe("page heading structure", () => {
  test("renders exactly one h1, named Tarot Kart Tavsiyeleri", () => {
    render(<TarotAdvicePage />);

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveAccessibleName("Tarot Kart Tavsiyeleri");
  });

  test("renders exactly five h2 headings and 78 h3 headings", () => {
    render(<TarotAdvicePage />);

    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(5);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(78);
  });
});

describe("group navigation", () => {
  test("has a nav named Kart kategorileri with five ordered anchor links", () => {
    render(<TarotAdvicePage />);

    const nav = screen.getByRole("navigation", { name: "Kart kategorileri" });
    const links = within(nav).getAllByRole("link");

    expect(links).toHaveLength(5);
    expect(links.map((link) => link.textContent.trim())).toEqual(
      EXPECTED_NAV_LINKS.map((link) => link.label)
    );
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      EXPECTED_NAV_LINKS.map((link) => link.href)
    );
  });

  test("has no breadcrumb and no navigation other than the category nav", () => {
    render(<TarotAdvicePage />);

    const navs = screen.getAllByRole("navigation");
    expect(navs).toHaveLength(1);
    expect(navs[0]).toHaveAccessibleName("Kart kategorileri");
  });
});

describe("sections and order", () => {
  test("renders five sections in order with their ids, h2 headings and card counts", () => {
    const { container } = render(<TarotAdvicePage />);

    const sections = Array.from(container.querySelectorAll("section[id]"));
    expect(sections.map((section) => section.id)).toEqual(
      tarotCardGroups.map((group) => group.id)
    );

    tarotCardGroups.forEach((group, index) => {
      const section = sectionById(container, group.id);
      expect(section).not.toBeNull();
      expect(headingTextsIn(section, 2)).toEqual([group.heading]);
      expect(articlesIn(section)).toHaveLength(
        EXPECTED_GROUP_CARD_COUNTS[index]
      );
      expect(
        screen.getByRole("region", { name: group.heading })
      ).toBeInTheDocument();
    });
  });

  test("renders exactly 78 articles in total", () => {
    render(<TarotAdvicePage />);

    expect(screen.getAllByRole("article")).toHaveLength(78);
  });

  test("lists every card name in tarotCardGroups order inside each group", () => {
    const { container } = render(<TarotAdvicePage />);

    tarotCardGroups.forEach((group) => {
      expect(headingTextsIn(sectionById(container, group.id), 3)).toEqual(
        group.cards.map((card) => card.name)
      );
    });
  });
});

describe("card tile content on the page", () => {
  test("renders the image alt, image src, h3, link and advice for every card", () => {
    const { container } = render(<TarotAdvicePage />);

    tarotCardGroups.forEach((group) => {
      const articles = articlesIn(sectionById(container, group.id));

      group.cards.forEach((card, index) => {
        const article = articles[index];
        const scope = within(article);

        const image = scope.getByRole("img");
        expect(image).toHaveAttribute("alt", `${card.name} tarot kartı`);
        expect(image.getAttribute("alt").trim()).not.toBe("");
        expect(image).toHaveAttribute("src", card.image);

        const heading = scope.getByRole("heading", {
          level: 3,
          name: card.name,
        });
        expect(heading).toBeInTheDocument();

        const link = scope.getByRole("link", {
          name: new RegExp(`^${escapeRegExp(card.name)}`),
        });
        expect(link).toHaveAttribute("href", `/tarot/tavsiyeler/${card.slug}`);

        const advice = tarotAdviceBySlug[card.slug];
        const paragraph = article.querySelector("p");
        expect(paragraph).not.toBeNull();
        expect(paragraph.textContent.trim()).toBe(advice);
        expect(
          heading.compareDocumentPosition(paragraph) &
            Node.DOCUMENT_POSITION_FOLLOWING
        ).toBeTruthy();
      });
    });
  });

  test("does not render the meanings index text, a Tavsiye label, or italic advice", () => {
    const { container } = render(<TarotAdvicePage />);

    ALL_CARDS.forEach((card) => {
      const article = container.querySelector(
        `article:has([href="/tarot/tavsiyeler/${card.slug}"])`
      );
      expect(article).not.toBeNull();

      const text = article.textContent;
      expect(text).not.toContain(card.meaning);
      expect(within(article).queryByText(/^Tavsiye\b/)).not.toBeInTheDocument();

      const paragraph = article.querySelector("p");
      expect(paragraph).not.toBeNull();
      expect(paragraph.classList.contains("italic")).toBe(false);
      expect(paragraph.style.fontStyle).not.toBe("italic");
      expect(paragraph.closest("em, i")).toBeNull();
    });
  });

  test("links every card to its detail page and none to a same-page anchor", () => {
    render(<TarotAdvicePage />);

    const cardLinks = screen
      .getAllByRole("article")
      .flatMap((article) => within(article).getAllByRole("link"));

    expect(cardLinks).toHaveLength(78);
    cardLinks.forEach((link) => {
      expect(link.getAttribute("href")).toMatch(
        /^\/tarot\/tavsiyeler\/[a-z0-9-]+$/
      );
      expect(link.getAttribute("href")).not.toMatch(/^\/tarot\/anlamlar\//);
      expect(link.getAttribute("href")).not.toMatch(/^#/);
    });
  });
});

describe("page constraints", () => {
  test("renders no intro paragraph and no card-count text", () => {
    const { container } = render(<TarotAdvicePage />);

    const paragraphsOutsideCards = Array.from(
      container.querySelectorAll("p")
    ).filter((paragraph) => !paragraph.closest("article"));
    expect(paragraphsOutsideCards).toHaveLength(0);

    expect(
      screen.queryByText(/78\s*(tarot\s*)?kart|toplam\s*78/i)
    ).not.toBeInTheDocument();
  });

  test("renders no search box, filter, tab list or form element", () => {
    const { container } = render(<TarotAdvicePage />);

    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    expect(
      container.querySelector(
        "form, input, select, textarea, [role='searchbox'], [role='textbox'], [role='tablist'], [role='tab'], [role='combobox']"
      )
    ).toBeNull();
  });

  test("lays every card grid out as 2 columns base, 3 from sm and 4 from lg", () => {
    render(<TarotAdvicePage />);

    screen.getAllByRole("article").forEach((article) => {
      let grid = article.parentElement;
      while (grid && !grid.classList.contains("grid-cols-2")) {
        grid = grid.parentElement;
      }

      expect(grid).not.toBeNull();
      expect(grid).toHaveClass(
        "grid",
        "grid-cols-2",
        "sm:grid-cols-3",
        "lg:grid-cols-4"
      );
    });
  });

  test("is a server component with no use client directive", () => {
    const source = readFileSync(
      path.resolve(process.cwd(), "src/app/tarot/tavsiyeler/page.js"),
      "utf8"
    );

    expect(source).not.toMatch(/["']use client["']/);
  });

  test("wraps the content in the meanings index container and heading styles", () => {
    render(<TarotAdvicePage />);

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveClass("font-heading", "text-primary");

    screen.getAllByRole("heading", { level: 2 }).forEach((h2) => {
      expect(h2).toHaveClass("font-heading", "text-primary");
    });

    const pageContainer = h1.parentElement;

    expect(pageContainer).toHaveClass(
      "mx-auto",
      "max-w-6xl",
      "px-4",
      "py-10",
      "sm:px-6",
      "sm:py-14",
      "lg:px-8"
    );
  });
});

describe("advice dataset resilience", () => {
  test("still renders all 78 cards when the advice dataset misses an entry", async () => {
    vi.doMock("@/data/tarotAdvice", async (importOriginal) => {
      const actual = await importOriginal();
      const partial = { ...actual.tarotAdviceBySlug };
      delete partial[ALL_CARDS[0].slug];
      return { tarotAdviceBySlug: partial };
    });
    vi.resetModules();

    try {
      const { default: PageWithMissingAdvice } = await import("./page");
      render(<PageWithMissingAdvice />);

      expect(screen.getAllByRole("article")).toHaveLength(78);
      expect(
        screen.getByRole("heading", { level: 3, name: ALL_CARDS[0].name })
      ).toBeInTheDocument();
      expect(
        screen.queryByText(tarotAdviceBySlug[ALL_CARDS[0].slug])
      ).not.toBeInTheDocument();
    } finally {
      vi.doUnmock("@/data/tarotAdvice");
      vi.resetModules();
    }
  });
});
