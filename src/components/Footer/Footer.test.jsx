import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import Footer from ".";

const FOOTER_LINKS = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Tarot", href: "/tarot" },
  { label: "Blog", href: "/blog" },
  { label: "Podcastler", href: "/podcastler" },
  { label: "Bana Ulaşın", href: "/baglan" },
];

test("renders footer structure and links", () => {
  render(<Footer />);

  expect(screen.getByText("Tarot Falı")).toBeInTheDocument();

  const footerNav = screen.getByRole("navigation", {
    name: "Alt bilgi menüsü",
  });
  const nav = within(footerNav);

  for (const { label, href } of FOOTER_LINKS) {
    expect(nav.getByRole("link", { name: label })).toHaveAttribute(
      "href",
      href
    );
  }

  expect(nav.queryByRole("link", { name: "Bağlan" })).not.toBeInTheDocument();
  expect(nav.queryByRole("link", { name: "Hakkında" })).not.toBeInTheDocument();
  expect(screen.queryByText(/lorem ipsum/i)).not.toBeInTheDocument();
  expect(screen.getByText(/Kartlar bir hikâye anlatır/i)).toBeInTheDocument();
  expect(screen.getByText(/ücretsiz bültene katıl/i)).toBeInTheDocument();

  expect(screen.getByText("Haber Bülteni")).toBeInTheDocument();
  expect(screen.queryByText("Ücretsiz Haber Bülteni")).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Abone Ol" })).toHaveAttribute(
    "href",
    "/haber-bulteni"
  );

  const year = new Date().getFullYear();
  expect(
    screen.getByText(`© ${year} Tarot Falı. Tüm hakları saklıdır.`)
  ).toBeInTheDocument();
});
