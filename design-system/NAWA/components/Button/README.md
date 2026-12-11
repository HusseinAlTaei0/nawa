# Button

The **Orbit** button: a gold core inside an orbit ring with the label beside it, no box. On hover the core grows, the ring brightens, a white moon orbits the ring and a line draws under the label.

**Props**: `variant` (`primary` | `secondary` | `ghost`), `size` (`sm` 40px ring | `md` 52px | `lg` 60px), `href` (renders a link), `disabled`, `lang` (`ar`: Najwa, no tracking, ring on the right), `style` (set `--ring` and `--core` to scale it on artboards), `onClick`, `children` (the label).

- **Primary** (gold core, `gold-deep` ring): one per view, for the action the page exists for.
- **Secondary** (white core, `line-strong` ring): every other action that stands on its own.
- **Ghost** (label + arrow, no ring): "read more" links inside cards and lists.
- Labels are verbs in two to four words: "Start a project", "Book a call", "ابدأ مشروعك". English labels render uppercase; write them in sentence case.
- Give the button room: at least `space-8` from other elements, so the ring reads as a planet, not a bullet.
- Focus: a 2px `focus` ring draws around the orbit ring (around the label for ghost). Never remove it.
- Reduced motion: the moon stops in place instead of orbiting.
