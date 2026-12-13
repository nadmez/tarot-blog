# Tarot Advice Detail Pages

## Summary

Add a Turkish advice detail page for every one of the 78 tarot cards under `/tarot/tavsiyeler/[slug]`, and update the advice list tiles on `/tarot/tavsiyeler` so each card links to its advice detail page instead of to `/tarot/anlamlar/[slug]`. Each detail page presents the card image, its short advice highlight, upright advice, reversed advice, optional reflection questions, and a cross-link to the card's meaning page.

## Scope

One coherent behavior: the advice detail route, its 78-card advice detail dataset, and the advice list tile link change needed to reach it. The detail page layout, navigation, redirect behavior, and copy rules are included; unrelated pages and the meanings dataset are not.

## Acceptance criteria

### Advice list link change

- Each card tile on `/tarot/tavsiyeler` must link to `/tarot/tavsiyeler/<slug>` for its own card.
- No card tile on `/tarot/tavsiyeler` may link to `/tarot/anlamlar/<slug>`, `#<slug>`, or any other route.
- The five anchor links in the "Kart kategorileri" nav on `/tarot/tavsiyeler` must remain unchanged.
- Each of the 78 advice tiles must still expose the card's `<h3>` name, image, short advice paragraph, and a link whose accessible name starts with the card name.

### Route and generation

- The route `/tarot/tavsiyeler/[slug]` must render an advice detail page from `src/app/tarot/tavsiyeler/[slug]/page.js`.
- The page must be a server component with no `"use client"`.
- `generateStaticParams` must return exactly 78 `{ slug }` objects, one for each slug in `tarotCardGroups`, with no duplicates.
- Every slug rendered by `/tarot/tavsiyeler` must appear in `generateStaticParams`, and every generated slug must correspond to a card in `tarotCardGroups`.
- `generateMetadata` must await `params` and return the title `"<Kart Adı> Tavsiyesi | Tarot Falı"` for the requested card.
- `generateMetadata` must return a concise, non-empty Turkish description that includes the card name and mentions advice.
- When `generateMetadata` receives an unknown slug, it must return `{}` without throwing.
- The page component must await `params` and, when the requested slug does not match a known card or advice entry, invoke Next.js `redirect("/tarot/tavsiyeler")` from `next/navigation` rather than `notFound()`, rendering no detail content.

### Page content and order

- The page must render exactly one link back to `/tarot/tavsiyeler`, placed at the top of the page, with the accessible name "Tüm kart tavsiyelerine dön".
- The page must render exactly one `<h1>`, whose text is the card's Turkish name from `tarotCardGroups`.
- The card image must be rendered centered with `src` equal to the card's image path from `tarotCardGroups` and `alt` text exactly `"<Kart Adı> tarot kartı"`.
- When `tarotAdviceBySlug[slug]` is non-empty, the page must render a visually distinct short advice highlight block (a quoted/callout element with accent border styling) after the card image and before the `<h2>` sections.
- The page must render these sections in this order, each with an `<h2>` exactly as named:
  1. "Kartın Tavsiyesi"
  2. "Ters Geldiğinde"
  3. "Düşündüren Sorular" (only when the card has at least one non-empty question)
- "Kartın Tavsiyesi" must render the card's upright advice as non-empty Turkish prose preserving line breaks (`whitespace-pre-line`).
- "Ters Geldiğinde" must render the card's reversed advice as non-empty Turkish prose preserving line breaks (`whitespace-pre-line`).
- "Düşündüren Sorular", when present, must render the card's reflection questions as an unordered list (`<ul>`) of non-empty Turkish question items.
- The page must render a bottom secondary cross-link to `/tarot/anlamlar/<slug>` with the exact accessible name `"<Kart Adı> kartının anlamını incele"`.
- The page must not render breadcrumb navigation, previous-card links, or next-card links.
- The page must not render email or newsletter signup forms (`<form>`, `<input>`), author bio or signature blocks (such as "Blessings", "Theresa", or "The Tarot Lady"), "Theme song", social media links, or any link or source-credit text referencing `thetarotlady.com`.

### Advice detail dataset

- A content entry must exist for all 78 card slugs, stored under `src/data/adviceDetails/<slug>.json` with a registry at `src/data/adviceDetails/index.js` exporting `adviceDetails` as an array of all 78 entries.
- Each entry must contain:
  - `slug`: matching its filename and a card slug in `tarotCardGroups`,
  - `uprightAdvice`: non-empty Turkish prose of at least 200 characters,
  - `reversedAdvice`: non-empty Turkish prose of at least 100 characters,
  - `questions` (optional): when present, an array of non-empty, distinct Turkish question strings.
- No two cards may share identical `uprightAdvice` or `reversedAdvice` text.
- No content text (`uprightAdvice`, `reversedAdvice`, or any item in `questions`) may contain English section labels ("Theme song", "Tarot Advice", "Reversed", "Upright", "Questions"), "Blessings", "Theresa", "The Tarot Lady", "thetarotlady", newsletter/email signup copy, or any `http` URL.
- All prose must be natural Turkish, not English.
- Card names, images, and short advice must continue to come from `src/data/tarotCards.js` and `src/data/tarotAdvice.js`; `adviceDetails` entries must not duplicate or override them.

### Layout and accessibility

- The detail page container must mirror the card meaning detail page: a centered single column with `max-w-3xl`, `px-4 py-10 sm:px-6 sm:py-14`.
- The card image must be centered, use a `2:3` aspect ratio (`aspect-[2/3]`), rounded corners (`rounded-2xl`), and a maximum width of `max-w-xs`.
- Section headings must use `font-heading` and `text-primary`; body copy must use `text-foreground/80`; links and callouts must use `text-accent` / warm card palette tokens.
- The short advice highlight block must be visually distinct from body paragraphs (an accent-bordered, accent-tinted quote/callout block).
- Heading levels must not skip: one `<h1>` followed by `<h2>` section headings.

## Edge cases and error handling

- When the requested slug is not one of the 78 known slugs, the page must call `redirect("/tarot/tavsiyeler")` and render no card content.
- Slug matching must be exact; differently cased or otherwise non-matching slug variants must trigger `redirect("/tarot/tavsiyeler")`.
- When a known card slug is missing from `adviceDetails`, the page must call `redirect("/tarot/tavsiyeler")` and render no card content.
- When `generateMetadata` is called with an unknown or differently cased slug, it must return `{}` without throwing.
- When a card's image path is missing, empty, or whitespace-only, the page must render an `aria-hidden="true"` placeholder containing `✦` with `aspect-[2/3]`, rounded corners, and a dashed accent border in the image position, and must not render an `<img>`.
- When `tarotAdviceBySlug[slug]` is missing, empty, or whitespace-only, the page must omit the short advice highlight block entirely while keeping the card name, image, and all other sections.
- When `questions` is missing, empty, or contains only blank/whitespace-only strings, the page must omit the "Düşündüren Sorular" section, heading, and list entirely.
- When `questions` contains a mix of valid strings and blank/whitespace-only strings, blank entries must be ignored and only trimmed non-empty questions rendered.

## Out of scope

- Changes to `/tarot/anlamlar`, `/tarot/anlamlar/[slug]`, `src/data/tarotCards.js`, `src/data/cardDetails/`, Header, or Footer.
- Rewriting or changing the existing 78 short advice phrases in `src/data/tarotAdvice.js`.
- Changing `/tarot/tavsiyeler` layout, category nav, or tile design beyond updating the tile link target to `/tarot/tavsiyeler/<slug>`.
- Search, filtering, tabs, favorites, pagination, or card comparison features.
- Breadcrumbs, previous/next card navigation, or related-card suggestions.
- Newsletter/email signup forms, author bio/signature blocks, "Theme song", social links, or any source credit/outbound link to `thetarotlady.com`.
- JSON-LD, localization to languages other than Turkish, dark mode, or new dependencies.

## Context / notes

- Next.js 16 App Router: route `params` are asynchronous (`const { slug } = await params`). Check `node_modules/next/dist/docs/` for current async `params`, `generateMetadata`, and `redirect` conventions before implementing.
- Existing detail page to mirror for layout and styling: `src/app/tarot/anlamlar/[slug]/page.js`.
- Existing dataset registry pattern to mirror: `src/data/cardDetails/index.js` and `src/data/cardDetails/<slug>.json`.
- Existing advice list files whose tile link target and tests need updating: `src/components/TarotAdviceTile/index.js`, `src/components/TarotAdviceTile/TarotAdviceTile.test.jsx`, and `src/app/tarot/tavsiyeler/page.test.jsx`.
- Content adaptation: freely adapt `thetarotlady.com`'s "Tarot Advice – Guidance in Every Card" into natural Turkish (convey meaning rather than translating literally; localize idioms and proverbs into natural Turkish equivalents). For any card without an individual advice page on the reference site, author original Turkish advice in the same structure and tone so all 78 cards are complete.
- Humanization: pass all written prose through the project's `humanizer` skill after adaptation so it reads naturally while preserving required section labels and factual card terms.
- Images live in `public/assets/images/` and are already mapped in `src/data/tarotCards.js`. Existing components use plain `<img>`.
- Styling tokens: `bg-background` (#faf7f2), `text-foreground` (#241527), `text-primary` (#3b1f42), `text-accent` (#c9a24b); `font-heading` is Playfair Display.
- Unit tests use Vitest + Testing Library with jsdom and live next to components/pages as `*.test.jsx` (and dataset tests as `*.test.js`). Existing tests assert roles, accessible names, heading levels, text, attributes, redirect calls, and selected utility classes.
