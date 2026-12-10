NAWA (نوى) is a technology company from Baghdad. Since November 2026 it leads with **NAWA Legal Tech**: technology for Iraqi law firms and legal teams (an AI legal assistant, contract management, case and deadline management, and legal research). The agency work (websites, automations, AI agents, brands) continues as a second division under the same identity. The identity is **dark, editorial and precise**: a black canvas, white type, and gold used so rarely that it always means something. Think of a quiet luxury house that happens to engineer software, and that knows where its responsibility ends.

**Taglines.** Master brand: "We build intelligence that works." / «نبني ذكاء يشتغل». Legal Tech (the default on every surface today): "We build legal intelligence that works." / «نبني ذكاء قانوني يشتغل».

If NAWA were a person: serious and disciplined, bold and ambitious, analytical, and true to its word. Every surface should feel like that person made it.

## Principles

1. **Black is the brand.** Every surface starts on `black`. There is no light theme; on paper, print on black stock or full-bleed black. The one exception: letters and invoices meant for office printers use the `paper="light"` version (white paper, black ink, `gold-deep` accents).
2. **Gold is earned.** In type and UI, `gold` covers under 5% of any layout: the core of the one primary button, the key number, one emphasised phrase, the logo disc on special occasions. If two pieces of text are gold, one of them is wrong. Gold in the universe (a moon, a small gold planet, orbit lines) is scenery and follows the Cosmos rules.
3. **Space is the luxury.** Generous margins (`space-16` sides, `space-24` between sections, `space-32` around heroes). When unsure, take the larger step.
4. **Sharp frames, round actions.** The logo is a hexagon around a circle. Frames (cards, images, artboards) are sharp, `radius-none`; things you press are planets: the Orbit button is a gold core inside a ring, `radius-pill`.
5. **A universe, not a background.** Every NAWA surface lives in space: stars, a Milky Way band, spiral galaxies, ringed planets inside the logo hexagon, a gold moon. Use `Cosmos` generously; a plain black page is unfinished.
6. **Editorial type.** Serif headlines in Playfair Display, quiet Montserrat text, tracked uppercase eyebrows. Arabic is set in Najwa Arabic.
7. **Results, not technology.** Copy and imagery show what the client gets, never "AI" for its own sake.
8. **The lawyer decides.** NAWA builds technology for lawyers and does not give legal advice. Every legal surface carries the professional line (`Callout variant="legal"`), and every process diagram marks where a person decides (`Steps`, gold core).
9. **Honest limits.** Every service page, case study and proposal says where the system falls short (`Callout`). Saying what it cannot do is part of the brand, not a disclaimer.

## Color

| Token | Use |
| --- | --- |
| `black` #0A0A0A | Page ground for everything; text on gold. |
| `surface-1` / `surface-2` / `surface-3` | Bands and cards, inputs, hover fills: one step up at a time. |
| `line` | Decorative hairlines. `line-strong` for borders that carry meaning (inputs, outline buttons). |
| `white` | Headlines, primary text, the logo. |
| `ink-soft` #D6D6D6 | Long body copy (13.6:1 on black). |
| `ink-muted` #8F8F8F (Gray Support) | Captions, eyebrows, secondary text (6.1:1 on black, 5.4:1 on `surface-1`, 4.8:1 on `surface-2`). Not on `surface-3` below 18px. |
| `gold` (Champagne Gold #C5A463) | The accent, under 5%. `gold-bright` for its hover and the focus ring; `gold-deep` for orbit and hexagon line-work. |
| `danger`, `success` | States only, always with a word or icon. |

- Text on a `gold` fill is `on-gold` (black), never white.
- Never put `gold` text on `gold-deep` or `surface-3`; never use gold as a background fill for text or panels.
- No gradients in UI. Gradients live only inside `Cosmos`: planet shading, galaxy cores, the Milky Way glow.

## Typography

- **Headlines:** `display-xl`, `display-lg`, `h1`, `h2`, `h3` in Playfair Display, weight 400 (500 for `h3`), slightly negative tracking. Sentence case.
- **Emphasis:** one phrase per headline in Playfair italic `gold` (`quote` style, or `*asterisks*` in `SectionHeader` and the templates). In Arabic, emphasis is `gold` without italic.
- **Text:** `lead`, `body`, `body-sm`, `caption` in Montserrat (Latin) with IBM Plex Sans Arabic as its Arabic fallback. Body copy is `ink-soft`, not pure white.
- **Labels:** `eyebrow` and `button` are always uppercase with wide tracking (eyebrow 0.3em, button 0.16em). In Arabic, labels are never tracked or uppercased: use `ar-small`.
- **Arabic:** two families, as on the live site. Headlines (`ar-display`, `ar-h2`) are Najwa Arabic, single weight 400. Text, labels and UI (`ar-lead`, `ar-body`, `ar-small`, buttons, tags, table heads) are IBM Plex Sans Arabic 400/500 (`--font-arabic-text`), which reads better at small sizes and has a real medium weight. Arabic sizes run one step larger and with more leading than their Latin pairs. Set Arabic blocks `dir="rtl"`; keep phone numbers, emails, URLs and prices in USD left-to-right.
- **Numbers:** key figures use `stat` in `gold` with lining figures (`font-variant-numeric: lining-nums`; Playfair defaults to old-style). Western digits (0-9) everywhere, in both languages, including dates in Arabic (10 كانون الأول 2026). Figures always run left-to-right.
- Najwa Arabic and IBM Plex Sans Arabic carry no Latin here (the Plex files are the Arabic subset); Playfair and Montserrat have no Arabic. Every family stack falls back to the other script automatically, so mixed lines render correctly.

## Spacing, layout, shape

- Spacing steps: `space-1` … `space-32` (4px base). Card padding `space-8`, grid gutter `space-6`–`space-8`, section rhythm `space-24`.
- Desktop: 12 columns, content max 1280px, side margins `space-16`. Mobile: side margins `space-6`.
- Radii: `radius-none` for cards, panels, images and artboards; `radius-xs` for inputs; `radius-pill` for everything round (button rings and cores, planets, avatars).
- Borders: `border-hairline` (1px) in `line`. Separate with hairlines and space, not shadows.
- Shadows: `shadow-raised` only for floating layers (menus, dialogs, a scrolled navbar).
- Focus: every interactive element shows a solid 2px `focus` ring with a 2px offset.

## Motion

Slow and confident, with tokens shared with the site: `--ease` (`cubic-bezier(0.22, 1, 0.36, 1)`) for reveals and hovers, `--ease-io` for scene changes; `--dur-micro` 200ms for hovers, `--dur-reveal` 800ms for headlines sliding up out of a mask, `--dur-scene` 1000ms for scene transitions, `--stagger` 60ms between siblings. Decorative rings and orbits rotate linearly, one turn per 40s; the moon on a hovered button orbits once per `--orbit-turn` (3.2s). No bounce, no parallax on text. Respect `prefers-reduced-motion` (one static frame), pause anything off-screen or in a hidden tab, and never mirror lighting or rotation in Arabic.

## Imagery and graphic language

NAWA's world is space. Build it with `Cosmos`, which draws every element below from tokens and a `seed` (same seed, same sky):

- **Milky Way band:** a soft diagonal glow packed with dust stars, on by default. Angle it to lead the eye toward the headline.
- **Field and flare stars:** fine white points; a few bright stars carry a thin four-point flare.
- **Spiral galaxies:** gold-bright cores fading through `gold-deep` into thousands of fine stars. Use one per composition as the far-away focal point, or behind the mark (the business card front).
- **The planet in the hexagon:** the signature image. A dark, softly lit planet, often with a `gold-deep` ring, framed by the logo hexagon and circled by three orbits with one gold moon: the mark turned into a celestial body.
- **Small planets:** one small gold planet and one tiny dark planet add depth; never more than three bodies in a frame.
- **Shooting star:** one, as a quiet sign of motion.

Rules: the sky never sits behind headline text (keep a clear zone or put the planet on the opposite half; in Arabic, mirror the sky). Colours stay black, white and gold: no blue, purple, nebula clouds or lens flares. Every page section, social post and printed piece gets some of the universe, even if only stars and a band.

- **Photography:** low-key, one light source, warm highlights, deep shadows; real people and real work (founders, screens of delivered systems, client spaces in Iraq). Desaturate slightly so gold stays the warmest thing in frame. Place photos on `black` with stars around, never on a flat grey.
- **Never:** blue robot heads, glowing brains, circuit boards, blue-purple gradients, neon, stock handshakes, emoji as decoration.

## Patterns

Three quieter layers for where the full universe would be too much (`Pattern`): the **hexagon grid** (hairline cells, one gold cell with a disc: the logo hidden in the grid), **orbits** (rings fading out from a gold core) and **star dust** (a dot grid with a few bright stars). One per surface, never on top of `Cosmos`. Use them on content slides, inner document pages, the folder back and carousel point slides.

## Applications

- **Social:** `InstagramPost` (statement, stat, quote, tips, case, service; square or 4:5), `InstagramCarousel`, `InstagramStory`, `HighlightCover`, `LinkedInBanner`, `FacebookCover`. Every post carries the logo top and nawa-iq.com in the footer.
- **Portfolio and case studies:** `Contents`, `Tags`, `Stat variant="proof"`, `CaseBrief` (context · challenge · solution), `BrowserFrame` (screens of delivered work), `Steps` (process, gold core where a person decides), `NumberedList` (rules and guardrails), `PersonCard` (founders), and `Callout` (where it falls short; the professional line).
- **Presentations:** `Slide` in seven layouts (cover, divider, content, numbers, split, quote, closing).
- **Stationery:** `BusinessCard`, `Letterhead`, `Invoice`, `Envelope`, `Folder`, `ProposalCover`, `EmailSignature`. Letters and invoices have a `paper="light"` version for office printers; everything else prints full-bleed black, with gold foil as the premium option.

## Iconography

Use Lucide icons (the library the NAWA site already ships; the bundle's `Icon` carries the brand's set) at 1.5px stroke, 20px or 24px, in `white` or `ink-muted`; `gold` only when the icon is the single accent in view. No filled or duotone icon sets, no emoji in brand surfaces. Pair status colours with an icon or a word. Pill labels exist only as `Tags` (type · audience · status, at most three, first one gold), taken from the portfolio. Do not invent other badges; for a section category use an `eyebrow` line.

## Using the components

The bundle exposes `window.NAWA` (React 18): `Logo`, `Mark`, `Button`, `SectionHeader`, `Card`, `Stat`, `TextField`, `Navbar`, `Hero`, `Cosmos`, `Pattern`, `Icon`, the portfolio pieces `Tag`, `Tags`, `NumberedList`, `Steps`, `BrowserFrame`, `CaseBrief`, `PersonCard`, `Contents`, `Callout`, and the artboards `InstagramPost`, `InstagramCarousel`, `InstagramStory`, `HighlightCover`, `LinkedInBanner`, `FacebookCover`, `Slide`, `BusinessCard`, `Letterhead`, `Invoice`, `Envelope`, `Folder`, `ProposalCover`, `EmailSignature`. Load `tokens.css`, then `components/bundle.css`, then React, then `components/bundle.js`. Every component takes `lang="ar"` for Arabic. The site is nawa-iq.com; the general inbox is info@nawa-iq.com. Artboards render at their real pixel size; screenshot them at that size for export.

## Changelog

**v1.1 (December 2026), Legal Tech.** Rebuilt from the brand guidelines, the portfolio and the live site.
- Positioning: NAWA Legal Tech leads; the agency becomes a division. Default copy, taglines and examples are legal.
- Colour: `ink-soft` #D6D6D6 and `ink-muted` #8F8F8F, matching the site (contrast checked).
- Type: IBM Plex Sans Arabic for Arabic text and UI; Najwa stays for Arabic headlines. Eyebrow tracking 0.3em. Western digits in both languages.
- Motion tokens: `--ease`, `--ease-io`, `--dur-micro`, `--dur-reveal`, `--dur-scene`, `--stagger`, `--orbit-turn`.
- New components from the portfolio: `Tag`/`Tags`, `NumberedList`, `Steps`, `BrowserFrame`, `CaseBrief`, `PersonCard`, `Contents`, `Callout`. `Stat` gains the `proof` variant.
- Principles 8 and 9: the lawyer decides; honest limits.

**v1.0 (November 2026).** First system: tokens, Orbit button, Cosmos, social and stationery templates.
