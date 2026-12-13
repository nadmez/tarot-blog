import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import TarotAdviceTile from ".";

const CARD = {
  slug: "deli",
  name: "Deli",
  image: "/assets/images/thefool.jpeg",
};

const ADVICE = "Cesareti elden bırakma.";

describe("TarotAdviceTile", () => {
  test("renders the card image, h3 name, detail link and advice", () => {
    render(<TarotAdviceTile card={CARD} advice={ADVICE} />);

    const article = screen.getByRole("article");
    const scope = within(article);

    const image = scope.getByRole("img");
    expect(image).toHaveAttribute("alt", "Deli tarot kartı");
    expect(image).toHaveAttribute("src", CARD.image);

    const heading = scope.getByRole("heading", { level: 3, name: "Deli" });
    expect(heading).toBeInTheDocument();

    const link = scope.getByRole("link", { name: /^Deli/ });
    expect(link).toHaveAttribute("href", "/tarot/tavsiyeler/deli");

    expect(scope.getByText(ADVICE)).toBeInTheDocument();
    expect(scope.queryByText(/Tavsiye/i)).not.toBeInTheDocument();

    const paragraph = article.querySelector("p");
    expect(paragraph).not.toBeNull();
    expect(paragraph.textContent.trim()).toBe(ADVICE);
    expect(paragraph.textContent).not.toMatch(/["“”«»]/);
    expect(
      heading.compareDocumentPosition(paragraph) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(paragraph.classList.contains("italic")).toBe(false);
    expect(paragraph.style.fontStyle).not.toBe("italic");
    expect(paragraph.closest("em, i")).toBeNull();
  });

  test("uses the warm card styling and a 2:3 image aspect ratio", () => {
    render(<TarotAdviceTile card={CARD} advice={ADVICE} />);

    const article = screen.getByRole("article");
    expect(article).toHaveClass("border-primary/10", "bg-white/50");

    const heading = within(article).getByRole("heading", { level: 3 });
    expect(heading).toHaveClass("font-heading", "text-primary");

    const image = within(article).getByRole("img");
    expect(image).toHaveClass("aspect-[2/3]");

    const paragraph = article.querySelector("p");
    expect(paragraph).toHaveClass("text-foreground/75");
  });

  test.each([
    ["a missing advice", undefined],
    ["an empty advice", ""],
    ["a whitespace-only advice", "   "],
  ])(
    "omits the advice paragraph for %s while keeping image, name and link",
    (_label, advice) => {
      render(<TarotAdviceTile card={CARD} advice={advice} />);

      const article = screen.getByRole("article");
      const scope = within(article);

      expect(article.querySelector("p")).toBeNull();

      const image = scope.getByRole("img");
      expect(image).toHaveAttribute("alt", "Deli tarot kartı");
      expect(image).toHaveAttribute("src", CARD.image);
      expect(
        scope.getByRole("heading", { level: 3, name: "Deli" })
      ).toBeInTheDocument();
      expect(scope.getByRole("link", { name: /^Deli/ })).toHaveAttribute(
        "href",
        "/tarot/tavsiyeler/deli"
      );
    }
  );

  test.each([
    ["an empty image path", ""],
    ["a missing image path", undefined],
    ["a whitespace-only image path", "   "],
  ])(
    "shows an aria-hidden placeholder and no img for %s while keeping the rest",
    (_label, image) => {
      render(<TarotAdviceTile card={{ ...CARD, image }} advice={ADVICE} />);

      const article = screen.getByRole("article");
      const scope = within(article);

      expect(scope.queryByRole("img")).not.toBeInTheDocument();

      const placeholder = article.querySelector('[aria-hidden="true"]');
      expect(placeholder).not.toBeNull();
      expect(placeholder).toHaveClass("aspect-[2/3]");

      expect(
        scope.getByRole("heading", { level: 3, name: "Deli" })
      ).toBeInTheDocument();
      expect(scope.getByRole("link", { name: /^Deli/ })).toHaveAttribute(
        "href",
        "/tarot/tavsiyeler/deli"
      );
      expect(scope.getByText(ADVICE)).toBeInTheDocument();
    }
  );
});
