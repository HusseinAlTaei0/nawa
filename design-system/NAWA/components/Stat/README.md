# Stat

A key figure in gold Playfair with a label. Two variants:

- `line` (default): value over a hairline with a small uppercase label. For rows of three.
- `proof`: the portfolio's proof figure. A 96px value with an optional unit, a short gold rule, a title and a source note. For one result per section.

**Props**: `value` (string, keep it short: "20h", "2026", "50%"), `unit`, `label`, `title`, `note`, `variant` `line` · `proof`, `lang`.

- Only real, sourced numbers: case-study results, founding year, service count. Never placeholder or rounded-up claims ("100+ clients").
- Figures are Western digits in both languages and always run left-to-right, even inside Arabic text.
- `note` says where the number comes from ("Client's own records, 2026").
- Group `line` stats in threes; one row per section. One `proof` stat per section.
