# NAWA shared context (read by every design agent)

This file is the single source of truth the three design agents (`.claude/agents/`) load before they work.
Update it here when a decision changes, not inside each agent.

## Who NAWA is
- NAWA (Arabic: نوى) is a **legal tech company** from Baghdad, Iraq (rebranded 21 Nov 2026 as NAWA Legal Tech). Domain: nawa-iq.com.
- Builds: AI legal assistant (Iraqi law + the firm's own archive, with sources), contract management, case and practice management, document archive (Arabic OCR), client intake on WhatsApp, compliance and reporting.
- Clients: law firms and in-house legal departments in Iraq. Ambition: the most trusted legal technology company in Iraq, the most professional in the Middle East.
- Tagline: "We build legal intelligence that works." / "نبني ذكاء قانوني يشتغل".
- Professional line, on every page: NAWA builds technology for lawyers and does not give legal advice (practising law in Iraq is reserved to registered lawyers, Law No. 173 of 1965). Every service has an honest limit saying a lawyer reviews and decides.
- NAWA is organised in **divisions**. The site is one template; each division's copy lives in `src/data/divisions/<id>/`. Active: `legal`. Preserved: `agency` (the previous AI agency site, every word kept, also git tag `nawa-agency-v1`). Future: NAWA Branding, NAWA Scaling. How to switch or add one: `src/data/divisions/README.md`.
- Voice: serious, disciplined, calm confidence. Numbers over adjectives. Honest limits. Short sentences. No hype, no exclamation marks, no emoji.

## Site decisions (agreed with the owner)
- Stack: Astro (static output), Tailwind v4, plain TypeScript modules in `src/scripts/` for every effect (Canvas 2D and CSS, no React or three.js), cobe for the globe. Hosted on Netlify.
- Languages: English default, full Arabic (RTL). Routes `/en/...` and `/ar/...` with English slugs in both.
- Pages: Home, Services (+ 6 detail pages), Work (+ case-study template), Process, About, Contact, 404.
- Services (6, one per corner of the logo hexagon): AI Legal Assistant, Contract Management, Case & Practice Management, Document Archive, Client Intake, Compliance & Reporting. (Agency division: AI Agents, Automation, Websites & Web Apps, ERP Systems, SaaS Products, Branding.)
- Content: templates with sample content flagged `draft: true`. Production never shows invented numbers, logos or testimonials.
- Contact: Netlify Forms. WhatsApp is the primary channel.
- Primary call to action (every page): "Discover where your legal work slips" / "اكتشف وين يضيع شغلك القانوني" → `/[lang]/launch/` (A/B tested against "How many deadlines nearly slipped this month?" / "كم موعد كاد يفوتك هالشهر؟"). Header and mobile bar use the short form "Where your work slips". (Agency division: "Discover why you are losing customers".) Data goes to Supabase through `netlify/functions/launch.mts`; see the README.
- Motion level: calm luxury, about 80% clarity and proof, 20% signature moments. One "wow" per page, and it must explain the offer.
- Signature pieces already built: gold star cloud behind every page (`sky.ts`), gold point-cloud planet hero with pointer repel (`heroplanet.ts`), opening screen where the logo draws itself, service cards with real planet photos (`rail.ts`), hexagon orbit on the Services page (`orbit.ts`), eclipse language switch and moon cursor (`site.ts`), launch trail on form success (`form.ts`), Baghdad globe (`globe.ts`: cobe dot-map earth with white land dots and a soft halo; gold arcs drawn in Canvas 2D with cobe's own projection grow out of Baghdad one by one when the section appears, then light pulses travel along them; 16 cities from the region to New York and Tokyo, each name shown on hover or tap; drag turns the globe in every direction with the mouse (horizontal only on touch, so the page still scrolls) and it springs back to face Baghdad; our take on React Bits Pro's "Globe", kept in the existing "Built in Baghdad. Made to travel." section on Home and About instead of adding a new section), sunrise over a dark planet's edge behind the closing call to action on every page (`horizon.ts`, our own Canvas 2D take on React Bits Pro's "Horizon Bloom", rises with scroll; the streaks under the pointer grow taller, brighter and lean towards it), pixel galaxy in the Process page header (`galaxy.ts`: thousands of white points in a rotating spiral, points under the pointer heat to gold and cool down slowly; our take on React Bits Pro's "Binary Orbits"), the "Discover why you are losing customers" diagnosis on `/launch` (`src/scripts/launch/`: the destination of every call to action on the site; a 6-second warm-up where customer messages in the visitor's dialect arrive faster than anyone can answer and the missed ones drop into a grey gravity well with a gold rim, then the same 6 seconds replay with an agent answering all of them in gold; then 9 one-tap questions build the visitor's own gold point-cloud planet live: industry forms the core, message volume the density, channels the moons, team size the ring, reply speed the glow, system the calm or jitter, and the share who vanish becomes points drifting away from the surface; Canvas 2D for the planet and the well, real DOM buttons for every message and answer), black hole on the 404 page (`blackhole.ts`: accretion disc that thickens near the hole, thins towards the edges and ripples gently, photon ring and lensed wings around a black event horizon; the hole follows the pointer: sideways the light it leaves behind stretches after it like dough, up or down the disc bends the other way around it, soft-edged via a low-resolution layer; our take on the Gravitas Framer template).

## Signature piece per page (check before adding anything)
| Page | Signature moment | Message it carries |
|---|---|---|
| Home | Gold point-cloud planet (hero), Globe ("Made to travel") | We build intelligence; built in Baghdad, works anywhere |
| Services | Hexagon orbit | Six services around one core, like the logo |
| Process | Pixel galaxy (header) | Scattered work pulled into one system that turns around a core |
| About | Logo rings + Globe | What the mark means; where we are |
| Contact | Launch trail on form success | Your project takes off |
| Launch (diagnosis) | Your planet built from your answers + 6-second rush warm-up | We build your system; you see the leak before you read about it |
| Privacy | None (plain text page) | Clarity |
| 404 | Black hole that follows the pointer | "This page left its orbit": it fell into a black hole |
| Work | None yet (honest empty state until real case studies exist) | Next candidate for a signature moment |
| Every page | Star cloud background, Horizon Bloom behind the closing CTA | Space identity; a new start next to "Discover why you are losing customers" |

## Adding a new effect (standing rule from the owner)
Every component brought from React Bits or a similar library goes through these steps, in order:
1. **Place first.** Pick the page and section before writing code, and write down why. Upgrade an existing piece that does the same job rather than adding a second one. Give a page that has no signature moment priority. The effect must carry that section's message; if it carries none, it does not go in.
2. **Rebuild, don't import.** A plain TypeScript module in `src/scripts/` + a small Astro component. Canvas 2D or CSS; WebGL only via cobe. No React, no copied library code.
3. **Translate the palette.** Reference colours (purple, blue, pink, teal) become white/grey with a warm-white core, and gold only at the focal point or the moment of interaction. Stay within 3-5% gold per viewport.
4. **Respect the budgets.** House easing, pause off-screen and on hidden tabs, static frame when motion is off, DPR ≤ 1.5 (1.25 on phones), decorative layers `aria-hidden`, LCP stays text. In Arabic mirror the layout, never the lighting, rotation or the scene itself.
5. **Verify and record.** `npm run check`, `npm run build`, screenshots on desktop (EN) and mobile (AR), then update the list and table above.

## Design system
- The brand's design system (tokens, components, social and stationery templates, voice) lives in `design-system/NAWA/` (v1.1, Legal Tech). It is the Claude Design bundle: `tokens.json` → `tokens.css`, `components/bundle.js` (`window.NAWA`), a `preview.html` and `README.md` per component, `README.md` (principles) and `Voice.md`.
- The site (`src/styles/global.css`) and the design system share the same values. When a value changes, change both and note it in the design system's changelog.
- The brand-book PDF is not committed (6 MB); keep it in the Claude Design project and the zip.

## Visual identity
- Space: stars, planets, orbits, galaxies, shooting stars. Rendered quietly, never as sci-fi cliche.
- Logo: a rounded hexagon outline around a solid disc ("a planet held in its orbit"). Never stretched, rotated, recoloured or mirrored.
- Palette (no other hues, no blue, no purple; the one exception is the planet photos inside service cards, which keep their natural colours):
  - ground `#0A0A0A`, surfaces `#111111` / `#1A1A1A` / `#242424`, hairline `#2A2A2A` (decorative only), control borders `#666666` or lighter
  - text `#FFFFFF` (headings), `#D6D6D6` (body, `--color-ink-soft`), `#8F8F8F` (muted, `--color-ink-muted`)
  - gold `#C5A463`, gold-deep `#8F713D`, gold-bright `#DDC288` (hover and focus ring)
  - gold covers at most 3-5% of any viewport: primary CTA, active state, orbit highlight, key numbers, focus ring
  - gold in WebGL units: `[0.773, 0.643, 0.388]`
- Type: Playfair Display (display, 40px and up), Montserrat (text, uppercase tracked labels), Najwa Arabic (Arabic headings, single weight), IBM Plex Sans Arabic (Arabic body and UI).
- Arabic rules: no italics, no uppercase, no letter-spacing, never split text per character. Numbers, phones, prices and URLs stay LTR inside `<bdi dir="ltr">`. Western digits in both languages.
- RTL: mirror layout, arrows and timelines. Never mirror the logo, photos, planet lighting, orbit direction, maps or numbers. Logical CSS properties only.
- Shapes: frames are sharp (cards radius 0-2px, flat, hairline edge). Things you press are round (planet button: gold core inside an orbit ring).

## Motion and performance budgets
- House easing `cubic-bezier(0.22, 1, 0.36, 1)` for reveals, `expo.inOut` for page and scene transitions.
- Durations: micro 150-250ms, reveals 700-900ms, transitions 900-1200ms, stagger 50-70ms.
- No scroll-jacking, no tilt on cards or forms, never hide the native cursor.
- At most one WebGL context in view. Pause off-screen and when the tab is hidden. DPR capped at 1.5 on mobile.
- `prefers-reduced-motion`, `Save-Data`, 2g/3g or `deviceMemory <= 2` all get a static tier. The footer has a Motion on/off button.
- Targets on a mid-range Android over slow 4G: LCP under 2.5s, INP under 200ms, CLS under 0.05. LCP is text, never a canvas.
- WCAG 2.2 AA. Decorative layers are `aria-hidden`. Every interactive visual has a real button or link.

## Where things live
- Research reports: `docs/research/` (01 UI/UX audit, 02 space components, 03 award sites, decisions).
- Design tokens and component styles: `src/styles/global.css`. Effects: `src/scripts/`. Components: `src/components/`. Copy: `src/i18n/ui.ts`, `src/data/`. Site config: `src/config/site.ts`.
- Sample content is flagged `draft` and only shows when `PUBLIC_SHOW_DRAFTS=true` (dev and Netlify previews). See `src/lib/drafts.ts`.
- Checks: `npm run check` (types), `npm run qa` against `astro preview` (see `scripts/qa.mjs`).
