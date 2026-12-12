# Tarot Card Detail Pages

## Summary

Add a Turkish detail page for every one of the 78 tarot cards under `/tarot/anlamlar/[slug]`, and change the index cards so they link to these pages instead of to same-page anchors. Each page presents the card image, keywords, optional attributes, general meaning, reversed meaning, affirmation, and a journaling prompt.

## Scope

One coherent behavior: the card detail route, its content dataset, and the index link change needed to reach it. The detail page layout, navigation, and copy rules are included; unrelated pages are not.

## Acceptance criteria

### Index page link change

- Each card tile on `/tarot/anlamlar` must link to `/tarot/anlamlar/<slug>` for its own card.
- No card tile may link to `#<slug>` or to any other route.
- The five anchor links in the "Kart kategorileri" nav must remain unchanged.
- Each of the 78 index cards must still expose a unique `<h3>` id and the card name as part of the link's accessible name.

### Route and generation

- The route `/tarot/anlamlar/[slug]` must render a card detail page from `src/app/tarot/anlamlar/[slug]/page.js`.
- The page must be a server component with no `"use client"`.
- `generateStaticParams` must return exactly 78 `{ slug }` objects, one for each slug in the existing index dataset, with no duplicates.
- Every slug rendered by the index must appear in `generateStaticParams`, and every generated slug must correspond to a card in the existing index dataset.
- When the requested slug does not match any card, the page must invoke the framework's `notFound()` behavior and render no detail content.
- `generateMetadata` must return the title `"<Kart Adı> Tarot Kartı Anlamı | Tarot Falı"` for the requested card.
- `generateMetadata` must return a non-empty Turkish description that includes the card name.
- An unknown slug must not throw a metadata error before the not-found behavior is reached.

### Page content and order

- The page must render exactly one `<h1>`, whose text is the card's Turkish name.
- The card image must be rendered with `src` equal to the card's image path and `alt` text exactly `"<Kart Adı> tarot kartı"`.
- The page must render exactly one link back to `/tarot/anlamlar`, with the accessible name "Tüm kart anlamlarına dön".
- The page must not render breadcrumb navigation, previous-card links, or next-card links.
- The page must render these sections in this order, each with an `<h2>` exactly as named:
  1. "Anahtar Kelimeler"
  2. "Nitelikler" (only when the card has attributes)
  3. "Genel Anlam"
  4. "Ters Anlam"
  5. "Olumlama" (only when non-empty)
  6. "Günlük Sorusu" (only when non-empty)
- "Anahtar Kelimeler" must render the card's keywords as an unordered list of 3 to 6 non-empty, distinct items.
- "Genel Anlam" must render at least one paragraph of non-empty Turkish text.
- "Ters Anlam" must render at least one paragraph of non-empty Turkish text.
- "Nitelikler" must render non-empty text when present.
- "Olumlama" must render as a quoted element containing the affirmation text.
- "Günlük Sorusu" must render the journaling prompt as text.
- The page must not render "Theme song", signature text such as "Blessings, Theresa", a date/signature block, newsletter signup content, or social media links.
- The page must not render any link to `thetarotlady.com` or any source-credit text.

### Content dataset

- A content entry must exist for all 78 card slugs, stored under `src/data/cardDetails/<slug>.json` with a registry at `src/data/cardDetails/index.js`.
- Each entry must contain: `slug`, `keywords` (3–6 strings), `generalMeaning` (at least 200 characters), `reversed` (at least 100 characters), `affirmation` (non-empty), and `journalingPrompt` (non-empty); `attributes` is optional.
- Every content entry's `slug` must match its filename and an index card slug.
- No two cards may share identical `generalMeaning`, `reversed`, `affirmation`, or `journalingPrompt` text.
- No content text may contain any of: "Theme song", "Journaling prompt", "Keywords", "Reversed", "Blessings", "thetarotlady", or a `http` URL.
- All card content must be Turkish prose, not English.
- Card names and images must continue to come from the existing `src/data/tarotCards.js` dataset; detail content must not duplicate or override them.

### Layout and accessibility

- The detail page container must be a centered single column with a maximum width of `max-w-3xl`, horizontal padding of `px-4 sm:px-6`, and vertical padding.
- The card image must be centered, use a 2:3 aspect ratio, rounded corners, and a maximum width of about 20rem.
- Section headings must use the project's `font-heading` and `text-primary` styling; body copy must use the foreground color at reduced emphasis.
- Affirmation text must be visually distinct from body paragraphs (for example, an accent-bordered or accent-tinted block).
- Heading levels must not skip: one `<h1>` followed by `<h2>` section headings.
- When a card's image path is missing or blank, the page must render an `aria-hidden="true"` placeholder in the image position and must not render an `<img>` with an empty `src`.
- When `attributes`, `affirmation`, `journalingPrompt`, or `keywords` is missing, blank, or whitespace-only, the corresponding section, heading, and list must be omitted entirely rather than rendered empty.
- Empty or whitespace-only content fields must be treated as missing.

## Edge cases and error handling

- When the slug is not one of the 78 known slugs, the page must show the 404 behavior and must render no card content.
- When a card's content entry has no `attributes`, the page must omit the "Nitelikler" heading and its body.
- When a card's `affirmation` or `journalingPrompt` is blank, the page must omit that section and heading.
- When a card's image path is missing, the page must show the placeholder described above while keeping the card name and all text sections.
- When `keywords` is blank, the page must omit the "Anahtar Kelimeler" section rather than render an empty list.
- Slug matching must be exact; differently cased or trailing-slash variants that do not match a known slug must follow the 404 behavior.

## Out of scope

- Search, filtering, tabs, favorites, or a card comparison feature.
- Breadcrumbs, previous/next card navigation, or related-card suggestions.
- Theme song, signature, publication date, newsletter signup, or social media sections.
- Any source credit or outbound link to the reference site.
- Changing the index page layout, anchor nav, or card tile design beyond the new link target.
- JSON-LD, pagination, localization to languages other than Turkish.
- New dependencies, dark mode, or changes to Header/Footer.
- Re-translating or editing the existing short meanings shown on the index page.

## Context / notes

- Next.js 16 App Router: route params are asynchronous; check `node_modules/next/dist/docs/` for the current async `params` and `generateMetadata` conventions before implementing.
- Existing index files: `src/app/tarot/anlamlar/page.js`, `src/components/TarotCardTile/index.js`, `src/data/tarotCards.js`. Existing index tests assert self-anchor links today; those assertions must be updated to expect detail-page links as part of this work.
- Content is adapted freely from the reference site's card pages: use them for section structure and ideas only, write fresh Turkish prose, and localize any idioms or proverbs into natural Turkish equivalents. The reference has detail pages for 68 cards; the 10 missing are Tılsımlar Five through Ten plus Page, Knight, Queen, and King, which must receive original Turkish content in the same structure.
- Text must be run through the project's humanizer skill after adaptation so it reads like a person wrote it. Required section labels and factual card terms stay as specified.
- The reference detail pages use the labels Keywords, Attributes, General meaning, Reversed, Affirmation, and Journaling prompt; only the six Turkish sections above are in scope.
- Images live in `public/assets/images/`; filenames are already recorded in the existing dataset. Existing components use plain `<img>`.
- Styling tokens: `bg-background` (#faf7f2), `text-foreground` (#241527), `text-primary` (#3b1f42), `text-accent` (#c9a24b); `font-heading` is Playfair Display.
- Unit tests use Vitest + Testing Library with jsdom and live next to components as `*.test.jsx`. Existing tests assert roles, accessible names, heading levels, text, attributes, and selected utility classes.
