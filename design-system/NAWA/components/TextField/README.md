# TextField

Labelled text input or textarea on `surface-2`, with help text and an error state that always states the word "Error".

**Props**: `label`, `placeholder`, `help`, `error` (string; replaces help, turns the border `danger`), `multiline`, `type`, `name`, `value` / `defaultValue` / `onChange`, `required`, `id`, `lang`.

- Labels are nouns ("Email", "Phone number"); placeholders show format, never replace the label.
- Error copy says what to do: "Enter a full email address."
- For Iraqi phone numbers, use the `07XX XXX XXXX` format and mention WhatsApp when that is how NAWA will reply.
