# Hero

The full-bleed opening of a page: a `display-xl` headline with one gold italic phrase, a lead, up to two actions and a scroll cue, set in a full NAWA universe (Milky Way band, a spiral galaxy, a ringed planet inside the logo hexagon, a gold moon, a shooting star).

**Props**: `eyebrow`, `title` (one `*emphasised*` phrase), `lead`, `primary` and `secondary` (`{label, href}`), `align` (`start` default | `center`: planet above the text), `height` (default 760), `seed`, `cosmos` (a full `Cosmos` props object to compose your own sky), `scrollCue` (default `true`), `lang` (`ar` mirrors the sky and the text).

- One Hero per page, at the top. The sky never sits behind the headline: in `start` layout the planet takes the opposite half; in `center` it sits above.
- Two actions at most: primary for the page's purpose, secondary for "see the work".
- Swap `seed` per page so each page has its own sky.
