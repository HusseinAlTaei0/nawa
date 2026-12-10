# Logo

The NAWA mark is a rounded regular hexagon drawn as a single line, around a solid disc. The hexagon stands for engineering and precision; the disc is the core: the one thing a system exists to do. Black and white keep it clear; gold marks the moments that matter.

## Files

All in the **NAWA Logo** asset group:

- `nawa-mark-white.svg`: the default, on `black` and every dark surface.
- `nawa-mark-gold.svg`: special moments only (launch posts, awards, foil print).
- `nawa-mark-black.svg`: only on light third-party backgrounds NAWA doesn't control.
- `nawa-avatar.svg`: square profile picture (white mark on `black`) for Instagram, LinkedIn, WhatsApp and favicons.
- `nawa-mark-source.png`: the original artwork the vectors were traced from. Keep it for reference; use the SVGs.
- `lockups/`: outlined lockups that need no fonts: `nawa-lockup-horizontal-en-*`, `nawa-lockup-horizontal-ar-*` (white, black, gold) and `nawa-lockup-stacked-en-*`, `nawa-lockup-stacked-ar-*` (white, black).
- `icons/`: `nawa-favicon.svg` and `favicon-16/32/48.png`; `nawa-app-icon.svg`, `apple-touch-icon-180.png`, `icon-192.png`, `icon-512.png`; `nawa-app-icon-maskable.svg` and `icon-maskable-512.png` (Android, extra padding).

In code, use the `Logo` component; it draws the same geometry inline in token colours. The lockup files have the wordmarks converted to outlines, so they need no fonts.

## Name

The brand is **NAWA** in Latin script and **نوى** in Arabic. Never transliterate differently (no "Nawaa", "Nawah", "نوا").

## Lockups

- **English:** the mark left of **NAWA** in Montserrat 600, uppercase, tracked 0.32em, at 0.36× the mark's height, gap 0.4× the mark's height. Reads left to right.
- **Arabic:** the mark right of **نوى** in Najwa Arabic at 0.62× the mark's height, same gap. Reads right to left. Use it on Arabic-first surfaces; `Logo lang="ar"` sets it.
- Never set both names in one lockup. Stacked lockups (mark above the name, centred) are for square and vertical spaces: the business card front, the folder, avatars with a name. Use the mark alone where the name already appears nearby (navbar on mobile, avatars, the business-card back).

## Size and space

- Minimum mark height: 24px on screen, 8mm in print. Minimum lockup width: 96px, 30mm.
- At 32px and below (favicons, tiny UI), use the favicon cut: the same mark with a doubled hexagon line so it survives small sizes. Never use it above 48px.
- Clear space: half the mark's height on all sides. Nothing (text, edges, other logos) enters it.

## Colour

- White on `black` is the default everywhere.
- The two-tone version (white hexagon, `gold` disc) is a gold moment: one per layout.
- All-gold is for foil and special editions.
- Never other colours, never a gradient, never on a photo without a dark scrim.

## Never

Stretch or skew it, rotate it, change the stroke weight, fill the hexagon, outline the disc, add shadows or glows, place it in a box or circle other than the avatar, or rebuild it from a screenshot.
