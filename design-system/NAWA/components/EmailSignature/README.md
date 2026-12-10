# EmailSignature

An email signature built from a table with inline styles and web-safe fonts (Georgia, Arial), so it survives Gmail and Outlook.

**Props**: `name`, `role`, `contact` (array of lines), `tagline`, `logoSrc` (URL of a hosted 112 × 112 PNG of `nawa-avatar.svg`; without it the mark is drawn inline, which most email clients strip).

- Copy the rendered HTML into the mail client's signature settings; host the PNG on NAWA's own domain.
- Email clients do not load Playfair or Montserrat; the fallbacks are intentional.
