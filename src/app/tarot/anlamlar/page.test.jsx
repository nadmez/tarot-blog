import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import TarotPage, { metadata } from "./page";

const MAJOR_NAMES = [
  "Deli",
  "Büyücü",
  "Yüksek Rahibe",
  "İmparatoriçe",
  "İmparator",
  "Hierofan",
  "Aşıklar",
  "Savaş Arabası",
  "Güç",
  "Ermiş",
  "Kader Çarkı",
  "Adalet",
  "Asılan Adam",
  "Ölüm",
  "Denge",
  "Şeytan",
  "Kule",
  "Yıldız",
  "Ay",
  "Güneş",
  "Yargı",
  "Dünya",
];

const MAJOR_IMAGES = [
  "thefool.jpeg",
  "themagician.jpeg",
  "thehighpriestess.jpeg",
  "theempress.jpeg",
  "theemperor.jpeg",
  "thehierophant.jpeg",
  "TheLovers.jpg",
  "thechariot.jpeg",
  "thestrength.jpeg",
  "thehermit.jpeg",
  "wheeloffortune.jpeg",
  "justice.jpeg",
  "thehangedman.jpeg",
  "death.jpeg",
  "temperance.jpeg",
  "thedevil.jpeg",
  "thetower.jpeg",
  "thestar.jpeg",
  "themoon.jpeg",
  "thesun.jpeg",
  "judgement.jpeg",
  "theworld.jpeg",
];

const RANKS = [
  { display: "Ası", slug: "asi", file: "ace" },
  { display: "İkilisi", slug: "ikilisi", file: "two" },
  { display: "Üçlüsü", slug: "uclusu", file: "three" },
  { display: "Dörtlüsü", slug: "dortlusu", file: "four" },
  { display: "Beşlisi", slug: "beslisi", file: "five" },
  { display: "Altılısı", slug: "altilisi", file: "six" },
  { display: "Yedilisi", slug: "yedilisi", file: "seven" },
  { display: "Sekizlisi", slug: "sekizlisi", file: "eight" },
  { display: "Dokuzlusu", slug: "dokuzlusu", file: "nine" },
  { display: "Onlusu", slug: "onlusu", file: "ten" },
  { display: "Valesi", slug: "valesi", file: "page" },
  { display: "Şövalyesi", slug: "sovalyesi", file: "knight" },
  { display: "Kraliçesi", slug: "kralicesi", file: "queen" },
  { display: "Kralı", slug: "krali", file: "king" },
];

const SUITS = [
  {
    id: "asalar",
    heading: "Asalar",
    genitive: "Asaların",
    slugBase: "asalar",
    file: "wands",
  },
  {
    id: "kupalar",
    heading: "Kupalar",
    genitive: "Kupaların",
    slugBase: "kupalar",
    file: "cups",
  },
  {
    id: "kiliclar",
    heading: "Kılıçlar",
    genitive: "Kılıçların",
    slugBase: "kiliclar",
    file: "swords",
  },
  {
    id: "tilsimlar",
    heading: "Tılsımlar",
    genitive: "Tılsımların",
    slugBase: "tilsimlar",
    file: "pentacles",
  },
];

function suitCards(suit) {
  return RANKS.map((rank) => ({
    name: `${suit.genitive} ${rank.display}`,
    slug: `${suit.slugBase}-${rank.slug}`,
    image: `/assets/images/${rank.file}of${suit.file}.jpeg`,
  }));
}

const EXPECTED_SECTIONS = [
  {
    id: "buyuk-arkana",
    heading: "Büyük Arkana",
    cards: MAJOR_NAMES.map((name, index) => ({
      name,
      image: `/assets/images/${MAJOR_IMAGES[index]}`,
    })),
  },
  ...SUITS.map((suit) => ({
    id: suit.id,
    heading: suit.heading,
    cards: suitCards(suit),
  })),
];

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
  test("exports the required Turkish title and a description mentioning 78 tarot cards", () => {
    expect(metadata.title).toBe("Tarot Kart Anlamları | Tarot Falı");
    expect(metadata.description).toMatch(/78/);
    expect(metadata.description).toMatch(/tarot kart/i);
  });
});

describe("page heading structure", () => {
  test("renders exactly one h1, named Tarot Kart Anlamları", () => {
    render(<TarotPage />);

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveAccessibleName("Tarot Kart Anlamları");
  });

  test("renders exactly five h2 headings and 78 h3 headings", () => {
    render(<TarotPage />);

    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(5);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(78);
  });
});

describe("group navigation", () => {
  test("has a nav named Kart kategorileri with five ordered anchor links", () => {
    render(<TarotPage />);

    const nav = screen.getByRole("navigation", { name: "Kart kategorileri" });
    const links = within(nav).getAllByRole("link");

    expect(links).toHaveLength(5);
    expect(links.map((link) => link.textContent.trim())).toEqual([
      "Büyük Arkana",
      "Asalar",
      "Kupalar",
      "Kılıçlar",
      "Tılsımlar",
    ]);
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "#buyuk-arkana",
      "#asalar",
      "#kupalar",
      "#kiliclar",
      "#tilsimlar",
    ]);
  });

  test("has no breadcrumb and no navigation other than the category nav", () => {
    render(<TarotPage />);

    const navs = screen.getAllByRole("navigation");
    expect(navs).toHaveLength(1);
    expect(navs[0]).toHaveAccessibleName("Kart kategorileri");
    expect(
      screen.queryByRole("navigation", { name: /breadcrumb|sayfa yolu/i })
    ).not.toBeInTheDocument();
  });
});

describe("sections and order", () => {
  test("renders five sections in order, each with its id, h2 and card count", () => {
    const { container } = render(<TarotPage />);

    const sections = Array.from(container.querySelectorAll("section[id]"));
    expect(sections.map((section) => section.id)).toEqual([
      "buyuk-arkana",
      "asalar",
      "kupalar",
      "kiliclar",
      "tilsimlar",
    ]);

    EXPECTED_SECTIONS.forEach((expected) => {
      const section = sectionById(container, expected.id);
      expect(section).not.toBeNull();
      expect(headingTextsIn(section, 2)).toEqual([expected.heading]);
      expect(articlesIn(section)).toHaveLength(expected.cards.length);

      expect(
        screen.getByRole("region", { name: expected.heading })
      ).toBeInTheDocument();
    });
  });

  test("renders exactly 78 articles in total", () => {
    render(<TarotPage />);

    expect(screen.getAllByRole("article")).toHaveLength(78);
  });

  test("lists the Major Arcana in the exact required order and with the exact names", () => {
    const { container } = render(<TarotPage />);

    expect(headingTextsIn(sectionById(container, "buyuk-arkana"), 3)).toEqual(
      MAJOR_NAMES
    );
  });

  test("lists every suit in the required rank order using genitive suit plus possessive rank names", () => {
    const { container } = render(<TarotPage />);

    SUITS.forEach((suit) => {
      expect(headingTextsIn(sectionById(container, suit.id), 3)).toEqual(
        suitCards(suit).map((card) => card.name)
      );
    });
  });
});

describe("card tile content on the page", () => {
  test("renders an image per card with the exact alt text and the required image path", () => {
    const { container } = render(<TarotPage />);

    EXPECTED_SECTIONS.forEach((expected) => {
      const articles = articlesIn(sectionById(container, expected.id));

      articles.forEach((article, index) => {
        const card = expected.cards[index];
        const image = within(article).getByRole("img");

        expect(image).toHaveAttribute("alt", `${card.name} tarot kartı`);
        expect(image.getAttribute("alt").trim()).not.toBe("");
        expect(image).toHaveAttribute("src", card.image);
      });
    });
  });

  test("renders each card as an h3 with a unique ASCII kebab-case id", () => {
    render(<TarotPage />);

    const ids = screen
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.id);

    expect(ids).toHaveLength(78);
    expect(new Set(ids).size).toBe(78);
    ids.forEach((id) => {
      expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    });
    expect(ids).toContain("deli");
    expect(ids).toContain("asalar-ikilisi");
  });

  test("links each card to its own detail page and nothing else", () => {
    render(<TarotPage />);

    screen.getAllByRole("article").forEach((article) => {
      const heading = within(article).getByRole("heading", { level: 3 });
      const link = within(article).getByRole("link", {
        name: new RegExp(`^${escapeRegExp(heading.textContent.trim())}`),
      });

      expect(heading.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(link).toHaveAttribute("href", `/tarot/anlamlar/${heading.id}`);
      expect(link.getAttribute("href")).not.toMatch(/^#/);
    });
  });

  test("has no card tile linking to a same-page anchor or another route", () => {
    render(<TarotPage />);

    const cardLinks = screen
      .getAllByRole("article")
      .flatMap((article) => within(article).getAllByRole("link"));

    expect(cardLinks).toHaveLength(78);
    cardLinks.forEach((link) => {
      expect(link.getAttribute("href")).toMatch(
        /^\/tarot\/anlamlar\/[a-z0-9-]+$/
      );
    });
  });

  test("renders a distinct, non-empty Turkish meaning of at most 140 characters per card", () => {
    render(<TarotPage />);

    const meanings = screen.getAllByRole("article").map((article) => {
      const paragraph = article.querySelector("p");
      expect(paragraph).not.toBeNull();
      return paragraph.textContent.trim();
    });

    meanings.forEach((meaning) => {
      expect(meaning.length).toBeGreaterThan(0);
      expect(meaning.length).toBeLessThanOrEqual(140);
      expect(meaning).toMatch(/[a-zçğıöşü]/i);
    });
    expect(new Set(meanings).size).toBe(78);
  });
});

describe("page constraints", () => {
  test("renders no intro paragraph and no card-count text", () => {
    const { container } = render(<TarotPage />);

    const paragraphsOutsideCards = Array.from(
      container.querySelectorAll("p")
    ).filter((paragraph) => !paragraph.closest("article"));
    expect(paragraphsOutsideCards).toHaveLength(0);

    expect(
      screen.queryByText(/78\s*(tarot\s*)?kart|toplam\s*78/i)
    ).not.toBeInTheDocument();
  });

  test("renders no search box, text input, filter, tab list or form element", () => {
    const { container } = render(<TarotPage />);

    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    expect(
      container.querySelector(
        "form, input, select, textarea, [role='searchbox'], [role='textbox'], [role='tablist'], [role='tab']"
      )
    ).toBeNull();
  });

  test("lays every card grid out as 2 columns base, 3 from sm and 4 from lg", () => {
    render(<TarotPage />);

    screen.getAllByRole("article").forEach((article) => {
      let grid = article.parentElement;
      while (grid && !grid.classList.contains("grid-cols-2")) {
        grid = grid.parentElement;
      }

      expect(grid).not.toBeNull();
      expect(grid).toHaveClass(
        "grid-cols-2",
        "sm:grid-cols-3",
        "lg:grid-cols-4"
      );
    });
  });
});
