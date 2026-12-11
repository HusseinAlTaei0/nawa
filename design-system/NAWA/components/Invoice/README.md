# Invoice

The A4 invoice: items table, subtotal, deposit already paid and the amount due in gold, with NAWA's payment terms.

**Props**: `number`, `date`, `due`, `client` (lines), `items` (`[{desc, note, qty, price}]`), `paid` (deposit received), `currency` (default `USD`), `terms` (lines), `paper` (`dark` | `light`), `lang`.

- Terms follow the BOS: 50% upfront before work starts, 50% on delivery and sign-off.
- Use `paper="light"` when the client will print it; send dark as PDF otherwise.
- Totals are computed from the items; never type them by hand.
