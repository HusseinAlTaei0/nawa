# Cosmos

The NAWA universe: Milky Way band, field and flare stars, spiral galaxies, a ringed planet inside the logo hexagon with three orbits and a gold moon, small planets and a shooting star. Deterministic: the same `seed` always draws the same sky.

**Props**: `width`, `height` (the drawing's coordinate box; it scales to fill its container), `seed`, `stars` (count; default scales with area), `band` (default `true`), `bandAngle` (degrees), `bandDensity`, `galaxy` or `galaxies` (`{x, y, r, angle, tilt, arms}`), `planet` (the main body `{x, y, r, ring, ringAngle, tone}` or `false`), `planets` (extra bodies, same shape; `tone: 'gold'` for the gold planet), `orbits`, `hex` (logo hexagon around the main planet), `moon`, `moonAngle`, `flares` (count), `shootingStar` (`{x, y, length, angle}`).

- Place it as the first child of a `position: relative` container; it fills it and ignores pointer events.
- Compose like a photograph: one main planet, one galaxy, at most three bodies, and keep the headline zone clear. In Arabic layouts mirror the x positions.
- Use it everywhere: page heroes, section bands (stars and band only), social posts, print. A plain black surface is unfinished.
- Colours come only from tokens: white stars, `gold-deep` orbits and rings, `gold` / `gold-bright` for galaxy cores and the moon. No blue, purple or nebula clouds.
