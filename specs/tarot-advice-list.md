# Tarot Card Advice List Page

## Summary

Add a Turkish tarot advice list at `/tarot/tavsiyeler` that presents all 78 cards, grouped exactly like the meanings index, with one short imperative Turkish phrase of advice per card. Each card links to its existing detail page at `/tarot/anlamlar/<slug>`.

## Scope

One coherent behavior: the advice list page, its reusable advice tile, and the 78-entry advice dataset. It does not change the meanings index or the card detail pages.

## Acceptance criteria

### Page and metadata

- The route `/tarot/tavsiyeler` must render a page from `src/app/tarot/tavsiyeler/page.js`.
- The page must be a server component with no `"use client"`.
- The page must render exactly one `<h1>`, whose text is "Tarot Kart Tavsiyeleri".
- The page must export metadata with the title "Tarot Kart Tavsiyeleri | Tarot Falı" and a non-empty Turkish description that mentions 78 cards and advice.
- The page must not render an introductory paragraph, a card-count line, or breadcrumb navigation.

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
- The card order within every group must match the existing `tarotCardGroups` order in `src/data/tarotCards.js`.
- Every card's Turkish name must match the corresponding name in `tarotCardGroups`.

### Card tile content

- Each card must be an `<article>` containing:
  - an image whose `alt` text is exactly `"<card name> tarot kartı"`,
  - an `<h3>` whose text is the card's Turkish name,
  - a link whose `href` is `/tarot/anlamlar/<slug>` and whose accessible name starts with the card name,
  - a paragraph containing that card's short advice text, with no "Tavsiye" label and no quotation marks added around it.
- The advice paragraph must sit under the card name in plain foreground text, not italic.
- Every card link must point to `/tarot/anlamlar/<slug>`; no card link may point to `#<slug>` or any other route.
- Card images must point at the card's existing image path from `tarotCardGroups`.
- The page must not render the longer one-line meanings from the meanings index.

### Advice dataset

- A dataset at `src/data/tarotAdvice.js` must export `tarotAdviceBySlug`, a plain object keyed by card slug.
- `tarotAdviceBySlug` must contain exactly the 78 slugs from `tarotCardGroups`, with no missing, extra, or duplicate keys.
- Each advice value must be a non-empty string of 2 to 6 words (whitespace-separated), at most 40 characters, ending with a period.
- Each advice value must be Turkish and distinct from every other card's advice.
- The advice text must be a free, humanized Turkish adaptation of the reference page's short advice phrases; it must not be a literal sentence-by-sentence translation.
- Advice values must not contain URLs, the words "thetarotlady", English section labels, or source credits.
- The existing `src/data/tarotCards.js` must remain the single source of card name, image, slug, and group order; the advice dataset must only add advice keyed by slug.

### Layout and accessibility

- The page container must match the meanings index: centered, `max-w-6xl`, with `px-4 sm:px-6 lg:px-8` horizontal padding and the same vertical rhythm.
- The card grid must lay out two columns at the base breakpoint, three columns from the `sm` breakpoint, and four columns from the `lg` breakpoint.
- The page must use the project's existing warm card styling (`bg-background`, `text-primary`, `border-primary/10`, `font-heading`) and a 2:3 card image aspect ratio.
- Heading levels must not skip: one `<h1>`, five `<h2>` elements, and 78 `<h3>` elements.
- Each card image must have non-empty `alt` text.
- The page must not render any search box, text input, filter control, tab list, or form element.

### Advice tile edge cases

- When a card has no advice entry, missing, blank, or whitespace-only, the tile must render the image, name, and link without an empty advice paragraph.
- When a card's image path is missing or blank, the tile must render an `aria-hidden="true"` placeholder in the image position and must not render an `<img>` for that card.
- When the advice dataset is missing an entry, the page must still render all 78 cards from `tarotCardGroups`.

## Edge cases and error handling

- When `/tarot/tavsiyeler` loads, every one of the 78 tiles must resolve an advice value from `tarotAdviceBySlug`.
- When an advice value fails the length rule, the dataset test must fail rather than the page silently truncating it.
- When advice is blank, the tile must omit the paragraph and keep the rest of the tile intact.
- When the card image is missing, the tile must use the same decorative placeholder treatment as the meanings tile.
- Advice must be keyed by exact slug; differently cased keys are not valid substitutes.

## Out of scope

- Changes to `/tarot/anlamlar`, the card detail pages, the meanings index, Header, or Footer.
- New card detail content or changes to existing detail pages.
- Long advice paragraphs, love/career/money interpretations, or reversed-orientation advice.
- Search, filtering, tabs, favorites, or pagination.
- Source credit links or outbound links to the reference site.
- JSON-LD, localization to other languages, dark mode, or new dependencies.

## Context / notes

- Existing index page to mirror: `src/app/tarot/anlamlar/page.js` (same container, nav, section, and grid classes). Header already links "Tarot Kart Tavsiyeleri" to `/tarot/tavsiyeler`.
- Existing card data: `src/data/tarotCards.js` exports `tarotCardGroups` with `{ slug, name, image, meaning }`; reuse it for everything except advice.
- Existing tile conventions: `src/components/TarotCardTile/index.js` shows the image/placeholder/h3/link pattern. A sibling `TarotAdviceTile` component receiving `card` and `advice` keeps the tile edge cases independently testable.
- Reference page: thetarotlady.com's "Tarot Advice – Guidance in Every Card" lists all 78 cards linearly, each with a very short imperative phrase ("Take a chance.", "Trust your gut.", "Be brave."). The Turkish version should read as short, natural directives rather than translated English.
- Advice copy must be adapted freely and run through the project's humanizer guidance so it reads like a person wrote it. Vocabulary may be everyday Turkish; avoid AI-sounding symmetry across cards.
- Images live in `public/assets/images/`; filenames are already in `tarotCardGroups`. Existing components use plain `<img>`.
- Styling tokens: `bg-background` (#faf7f2), `text-foreground` (#241527), `text-primary` (#3b1f42), `text-accent` (#c9a24b); `font-heading` is Playfair Display.
- Unit tests use Vitest + Testing Library with jsdom and live as `*.test.jsx` next to components; existing tests assert roles, accessible names, heading levels, text, attributes, and selected utility classes.
