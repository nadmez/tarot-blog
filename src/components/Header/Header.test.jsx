import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import Header from ".";

const PLAIN_NAV_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Podcastler", href: "/podcastler" },
  { label: "Haber Bülteni", href: "/haber-bulteni" },
];

const DROPDOWN_LABELS = ["Tarot"];

test("renders header structure on initial load", () => {
  const { container } = render(<Header />);

  const homeLink = screen.getByRole("link", { name: "Tarot Falı - Ana Sayfa" });
  expect(homeLink).toHaveAttribute("href", "/");
  expect(homeLink).toHaveTextContent("Tarot Falı");

  const desktopNav = screen.getByRole("navigation", { name: "Ana menü" });
  const nav = within(desktopNav);

  for (const { label, href } of PLAIN_NAV_LINKS) {
    const link = nav.getByRole("link", { name: label });
    expect(link).toHaveAttribute("href", href);
  }

  expect(
    nav.queryByRole("link", { name: "Ana Sayfa" })
  ).not.toBeInTheDocument();
  expect(nav.queryByRole("link", { name: "Bağlan" })).not.toBeInTheDocument();
  expect(
    nav.queryByRole("link", { name: "Bana Ulaşın" })
  ).not.toBeInTheDocument();
  expect(
    nav.queryByRole("link", { name: "Ücretsiz Haber Bülteni" })
  ).not.toBeInTheDocument();

  for (const label of DROPDOWN_LABELS) {
    const button = nav.getByRole("button", { name: label });
    expect(button).toHaveAttribute("aria-haspopup", "true");
    expect(button).toHaveAttribute("aria-expanded", "false");
  }

  expect(
    nav.queryByRole("button", { name: "Hakkında" })
  ).not.toBeInTheDocument();
  expect(nav.queryByRole("link", { name: "Hakkında" })).not.toBeInTheDocument();
  expect(screen.queryByText("Benim Yaklaşımım")).not.toBeInTheDocument();

  expect(screen.getByRole("button", { name: /Giriş/i })).toHaveTextContent(
    "Giriş Yap"
  );

  const menuToggle = screen.getByRole("button", { name: "Menüyü aç" });
  expect(menuToggle).toHaveAttribute("aria-expanded", "false");

  expect(container.querySelector("#mobile-menu")).not.toBeInTheDocument();
});

test("Tarot dropdown lists its submenu items without Tarot Açılımları", () => {
  render(<Header />);

  const desktopNav = screen.getByRole("navigation", { name: "Ana menü" });
  const nav = within(desktopNav);

  fireEvent.click(nav.getByRole("button", { name: "Tarot" }));

  expect(
    nav.getByRole("link", { name: "Tarot Kart Tavsiyeleri" })
  ).toHaveAttribute("href", "/tarot/tavsiyeler");
  expect(
    nav.getByRole("link", { name: "Tarot Kart Anlamları" })
  ).toHaveAttribute("href", "/tarot/anlamlar");
  expect(
    nav.getByRole("link", { name: "Ağızdan Ağıza Tarot" })
  ).toHaveAttribute("href", "/tarot/agizdan-agiza");
  expect(
    nav.queryByRole("link", { name: "Tarot Açılımları" })
  ).not.toBeInTheDocument();
});
