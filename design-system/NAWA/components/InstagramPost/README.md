# InstagramPost

A feed post in square (1080 × 1080) or portrait (1080 × 1350, the better-performing feed size) format: logo and eyebrow on top, a sky or pattern behind, content at the bottom, domain and page counter in the footer.

**Props**: `variant` (`statement` | `stat` | `quote` | `tips` | `case` | `service`), `format` (`square` | `portrait`), `eyebrow`, `headline` (one `*emphasised*` phrase), `sub`, `value` (stat), `items` (tips: list; service: features), `stats` (case: `[{value, label}]`), `author` (quote), `cta` (service), `page`, `site` (defaults to nawa-iq.com), `lang`, `seed`, `hex`.

- Match the content mix: education 60% (`tips`, carousels), results 20% (`case`, `stat`), behind the scenes 10% (`quote`, `statement`), offers 10% (`service`).
- Results use real numbers from delivered work only.
- Headline: eight words or fewer. Sub: one sentence.
