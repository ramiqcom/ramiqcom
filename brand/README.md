# ramiqcom

ramiqcom is the personal brand of Ramadhan, an Earth observation and GeoAI specialist. The work is about forests and floods: mapping canopy, biomass and forest loss, and mapping where water goes. The brand should look like a well-made map: calm ground, precise data, two colours that carry meaning.

This is a first, small system made from scratch, not from existing brand files. It has tokens, logos and this book; there are no components yet.

## Idea

Forest above, water below, pixels on top. The mark is a round scene, like a view through a lens or a satellite footprint: three tree crowns standing above floodwater, with three raster pixels at the corner for the data and the models. Everything else follows from that pair:

- **canopy** (green) means forest, and is the brand's primary colour.
- **flood** (blue) means water, and is its accent.
- **sediment** (ochre, the colour of flood silt and bare soil) means change: loss, alerts, the thing to look at. It is used sparingly.

## Voice

- Plain, specific and measured. Say what the data shows, with its method and uncertainty: "forest loss of [area] ha between 2001 and 2023, from Hansen GFC", not "massive deforestation".
- Lead with the result, then how it was made.
- Sentence case everywhere. "ramiqcom" is always lowercase.
- Do: numbers with units, dataset names, links to code. Don't: hype, exclamation marks, emoji, claims of impact a map cannot prove.

## Colour

Two themes, light and dark; light is the default. Use the semantic tokens, never raw hex.

- Ground: `surface`, with `surface-raised` for cards and map panels. Text is `ink`, secondary text `ink-muted`. `line` is a decorative hairline only.
- Primary action: `canopy` fill with `surface-raised` text. Secondary emphasis: `flood`. Tints `canopy-soft` and `flood-soft` sit behind tags and legend chips.
- Signal: `sediment`, at most one use per view. In light, never put sediment text on a soft tint (4.3:1).
- On maps, keep the meaning: vegetation and forest in canopy greens, water and flooding in flood blues, change and loss in sediment. Do not use red and green as the only difference between two classes; differ in lightness too.

## Type

IBM Plex Sans for everything, IBM Plex Mono for data (coordinates, values, dataset IDs, code), both from Google Fonts.

- `display` 56/60 for a page's one statement; `heading-1` 36/44, `heading-2` 24/32.
- `body` 16/26, `small` 14/20 for captions and metadata.
- `data` 13/20 mono, medium weight, for numbers and identifiers.

## Layout

An 8 px rhythm: `space-2` (8) inside chips and legends, `space-4` (16) for padding and gutters, `space-6` (24) between blocks, `space-10` (40) between sections. Corners: `radius-sm` 4 for chips and swatches, `radius-md` 8 for buttons and panels, `radius-lg` 16 for cards and map frames. No shadows; separate with `surface-raised` and `line`. Maps get room: full content width, at least 60 % of the viewport height on desktop.

## Logo

See [`logos/README.md`](logos/README.md). Full-colour mark on light or dark grounds; one-ink mark where colour is not available; lockup of mark and wordmark for headers. Clear space a quarter of the mark's width; smallest mark 24 px.

## Iconography

None yet. When needed, use a single-ink, 24 px, 1.75 px stroke outline set so icons sit beside the one-ink mark.

## Files in this folder

- [`tokens.json`](tokens.json): colours (light and dark), type, spacing and radius.
- [`logos/`](logos/): the mark, the one-ink mark, the wordmark and the lockups, as SVG.
- [`icons/`](icons/): `favicon.ico` (16 to 256 px), `apple-icon.png` (180 px) and PNG renders of the mark.
- [`cover.html`](cover.html), `cover-light.png`, `cover-dark.png`: the brand cover.

The same system is published as a private design system on Claude: https://claude.ai/artifact/KdM9jWF1Gqa7xMWkwanKmJ. The website ([`application/website-next`](../application/website-next)) and the CV ([`cv/`](../cv)) use these tokens; change them here first, then in `globals.css` and `cv/style.css`.
