# Tarot Card Meanings Index Page

## Summary

Add a Turkish tarot card meanings index at `/tarot/anlamlar` that lists all 78 cards — the 22 Major Arcana plus the four suits — grouped into five sections with anchor navigation. Each card shows its image, Turkish name, and a short original Turkish meaning. The page adapts the directory structure of thetarotlady.com's card meanings page to this project's content, language, and visual style.

## Scope

One coherent behavior: the read-only card index page and the reusable card tile it is built from. No individual card pages are created in this spec.

## Acceptance criteria

### Page and metadata

- The route `/tarot/anlamlar` must render a page whose only `<h1>` is "Tarot Kart Anlamları".
- The page must export metadata with the title "Tarot Kart Anlamları | Tarot Falı" and a Turkish description that mentions 78 tarot cards.
- The page must not render an introductory paragraph, card-count text, or breadcrumb.
- The page must be a server-rendered React component (no `"use client"` in the page file).

### Group navigation

- The page must render a `<nav>` with the accessible name "Kart kategorileri".
- That nav must contain exactly five links, in this order and with these labels and targets:
  1. "Büyük Arkana" → `#buyuk-arkana`
  2. "Asalar" → `#asalar`
  3. "Kupalar" → `#kupalar`
  4. "Kılıçlar" → `#kiliclar`
  5. "Tılsımlar" → `#tilsimlar`
- Each anchor target must be a `<section>` with that exact `id`, and each section must be labelled by its own `<h2>`.

### Groups and order

- The page must render five `<section>` elements in this order with these `<h2>` headings and card counts:
  1. "Büyük Arkana" — 22 cards
  2. "Asalar" — 14 cards
  3. "Kupalar" — 14 cards
  4. "Kılıçlar" — 14 cards
  5. "Tılsımlar" — 14 cards
- The page must render exactly 78 `<article>` elements in total.
- Major Arcana cards must appear in this exact order with these names:
  "Deli", "Büyücü", "Yüksek Rahibe", "İmparatoriçe", "İmparator", "Hierofan", "Aşıklar", "Savaş Arabası", "Güç", "Ermiş", "Kader Çarkı", "Adalet", "Asılan Adam", "Ölüm", "Denge", "Şeytan", "Kule", "Yıldız", "Ay", "Güneş", "Yargı", "Dünya".
- Within each suit, cards must appear in this exact rank order: As, İkili, Üçlü, Dörtlü, Beşli, Altılı, Yedili, Sekizli, Dokuzlu, Onlu, Vale, Şövalye, Kraliçe, Kral.
- Suit card display names must use the genitive suit name plus the possessive rank name, for example: "Asaların Ası", "Asaların İkilisi", "Asaların Üçlüsü", "Asaların Onlusu", "Asaların Valesi", "Asaların Şövalyesi", "Asaların Kraliçesi", "Asaların Kralı"; "Kupaların Ası"; "Kılıçların Ası"; "Tılsımların Ası".

### Card tile content

- Each card must be an `<article>` containing:
  - an image whose `alt` text is exactly `"<card name> tarot kartı"`,
  - an `<h3>` with `id="<slug>"` whose text is the card's name,
  - a link whose `href` is `"#<slug>"` and whose accessible name starts with the card name,
  - a paragraph containing the card's meaning.
- Every card slug (and therefore every `<h3>` id) must be unique across the page, and the slug must be ASCII lowercase kebab-case (for example `deli`, `asalar-ikilisi`).
- Every card meaning must be non-empty Turkish text, at most 140 characters long, and distinct from every other card's meaning on the page.
- Card images must point at files under `/assets/images/` using the exact filenames listed in Context / notes.
- Card links must point only to same-page anchors; no card may link to `/tarot/anlamlar/<slug>` or any other route.

### Accessibility and structure

- Heading levels must not skip: exactly one `<h1>`, five `<h2>` elements, and 78 `<h3>` elements.
- Each card image must have non-empty `alt` text; no image may be decorative.
- The card grid must lay out two columns at the base breakpoint, three columns from the `sm` breakpoint, and four columns from the `lg` breakpoint.

### Missing data (tile component)

- When a card tile is given a card whose image path is missing or empty, it must render a placeholder element marked `aria-hidden="true"` in the image position and must not render an `<img>` for that card.
- When a card tile is given a card whose meaning is missing or blank, it must omit the meaning paragraph rather than render an empty paragraph.

### Negative scope in the UI

- The page must not render any search box, text input, filter control, tab list, or form element.

## Edge cases and error handling

- When a card's `image` field is missing or empty, the tile must show the decorative placeholder described above and keep the card's name, link, and meaning intact.
- When a card's `meaning` field is missing or blank, the tile must render the image, name, and link without an empty `<p>`.
- When two cards would produce the same slug, the shipped dataset must not contain that duplicate; the page must expose 78 unique `<h3>` ids and 78 unique link targets must all resolve to existing ids.
- Empty or whitespace-only meaning text must be treated as missing, not rendered as whitespace.

## Out of scope

- Individual card meaning pages or any route below `/tarot/anlamlar/`.
- Translations or close paraphrases of thetarotlady.com's card descriptions.
- Card search, filtering, tabs, favorites, reversed-orientation meanings, love/career/money sections.
- JSON-LD, breadcrumbs, pagination, or "related cards".
- Changes to the site Header, Footer, navigation data, or other pages.
- New dependencies.
- Dark-mode styling changes.

## Context / notes

- Route file: `src/app/tarot/anlamlar/page.js`. The Header already links "Tarot Kart Anlamları" to `/tarot/anlamlar`, so no nav change is needed.
- Component convention in this repo: one folder per component under `src/components/<Name>/index.js` with a sibling `<Name>.test.jsx`. A `TarotCardTile` component receiving a single `card` prop (`{ slug, name, meaning, image }`) keeps the missing-image and missing-meaning edge cases independently testable; the page can import the dataset and compose the tile.
- Dataset: keep the 78 card definitions in one module (for example `src/data/tarotCards.js`) exporting the five ordered groups, so the page stays declarative.
- Styling tokens defined in `src/app/globals.css`: `bg-background` (#faf7f2), `text-foreground` (#241527), `text-primary` (#3b1f42), `text-accent` (#c9a24b); `font-heading` is Playfair Display and the body font is Inter. The page container should match the Header's `max-w-6xl` with `px-4 sm:px-6 lg:px-8`. Cards should use the warm background, a subtle `border-primary/10` card frame, rounded corners, and a consistent portrait image aspect ratio (approximately 2:3).
- Existing components use plain `<img>` elements rather than `next/image`.
- Card images live in `public/assets/images/`. Major Arcana filenames (note casing):
  thefool.jpeg, themagician.jpeg, thehighpriestess.jpeg, theempress.jpeg, theemperor.jpeg, thehierophant.jpeg, TheLovers.jpg, thechariot.jpeg, thestrength.jpeg, thehermit.jpeg, wheeloffortune.jpeg, justice.jpeg, thehangedman.jpeg, death.jpeg, temperance.jpeg, thedevil.jpeg, thetower.jpeg, thestar.jpeg, themoon.jpeg, thesun.jpeg, judgement.jpeg, theworld.jpeg.
- Minor Arcana filenames follow `<rank>of<suit>.jpeg`, all lowercase, where rank is ace, two, three, four, five, six, seven, eight, nine, ten, page, knight, queen, king and suit is wands, cups, swords, pentacles (for example `aceofwands.jpeg`, `queenofcups.jpeg`, `kingofpentacles.jpeg`).
- Meaning copy: one fresh Turkish sentence per card in the style of a reflective, modern tarot guide. Do not copy or closely translate the reference site's phrases.
- Unit tests use Vitest + Testing Library with jsdom; existing tests assert rendered roles, accessible names, heading levels, and selected utility classes.
