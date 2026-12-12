import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import TarotCardTile from ".";

const CARD = {
  slug: "deli",
  name: "Deli",
  meaning:
    "Yeni bir yolculuğa cesaretle adım atmayı ve belirsizliği bir davet olarak görmeyi hatırlatır.",
  image: "/assets/images/thefool.jpeg",
};

describe("TarotCardTile", () => {
  test("renders the card image, h3 anchor, link and meaning", () => {
    render(<TarotCardTile card={CARD} />);

    const article = screen.getByRole("article");
    const scope = within(article);

    const image = scope.getByRole("img");
    expect(image).toHaveAttribute("alt", "Deli tarot kartı");
    expect(image).toHaveAttribute("src", CARD.image);

    const heading = scope.getByRole("heading", { level: 3, name: "Deli" });
    expect(heading).toHaveAttribute("id", "deli");

    const link = scope.getByRole("link", { name: /^Deli/ });
    expect(link).toHaveAttribute("href", "/tarot/anlamlar/deli");

    expect(scope.getByText(CARD.meaning)).toBeInTheDocument();
  });

  test.each([
    ["an empty image path", ""],
    ["a missing image path", undefined],
    ["a whitespace-only image path", "   "],
  ])("shows an aria-hidden placeholder and no img for %s", (_label, image) => {
    render(<TarotCardTile card={{ ...CARD, image }} />);

    const article = screen.getByRole("article");
    const scope = within(article);

    expect(scope.queryByRole("img")).not.toBeInTheDocument();

    const placeholder = article.querySelector('[aria-hidden="true"]');
    expect(placeholder).not.toBeNull();

    expect(
      scope.getByRole("heading", { level: 3, name: "Deli" })
    ).toHaveAttribute("id", "deli");
    expect(scope.getByRole("link", { name: /^Deli/ })).toHaveAttribute(
      "href",
      "/tarot/anlamlar/deli"
    );
    expect(scope.getByText(CARD.meaning)).toBeInTheDocument();
  });

  test.each([
    ["a missing meaning", undefined],
    ["an empty meaning", ""],
    ["a whitespace-only meaning", "   "],
  ])("omits the meaning paragraph for %s", (_label, meaning) => {
    render(<TarotCardTile card={{ ...CARD, meaning }} />);

    const article = screen.getByRole("article");
    const scope = within(article);

    expect(article.querySelector("p")).toBeNull();

    const image = scope.getByRole("img");
    expect(image).toHaveAttribute("alt", "Deli tarot kartı");
    expect(image).toHaveAttribute("src", CARD.image);
    expect(
      scope.getByRole("heading", { level: 3, name: "Deli" })
    ).toHaveAttribute("id", "deli");
    expect(scope.getByRole("link", { name: /^Deli/ })).toHaveAttribute(
      "href",
      "/tarot/anlamlar/deli"
    );
  });
});
