/* @ds-bundle: {"format":4,"namespace":"NAWA","components":[{"name":"Logo"},{"name":"Button"},{"name":"SectionHeader"},{"name":"Card"},{"name":"Stat"},{"name":"TextField"},{"name":"Navbar"},{"name":"Hero"},{"name":"Cosmos"},{"name":"Pattern"},{"name":"InstagramPost"},{"name":"InstagramCarousel"},{"name":"InstagramStory"},{"name":"HighlightCover"},{"name":"LinkedInBanner"},{"name":"FacebookCover"},{"name":"BusinessCard"},{"name":"ProposalCover"},{"name":"Slide"},{"name":"Letterhead"},{"name":"Invoice"},{"name":"Envelope"},{"name":"Folder"},{"name":"EmailSignature"},{"name":"Tag"},{"name":"NumberedList"},{"name":"Steps"},{"name":"BrowserFrame"},{"name":"CaseBrief"},{"name":"PersonCard"},{"name":"Contents"},{"name":"Callout"}]} */
(function () {
  "use strict";
  var React = window.React;
  var h = React.createElement;

  // ---------- helpers ----------
  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(" ");
  }
  function isAr(lang) { return lang === "ar"; }
  // Renders a headline string where the part wrapped in *asterisks* becomes the emphasised (gold italic) phrase.
  function withEmphasis(text) {
    if (typeof text !== "string") return text;
    var parts = text.split("*");
    return parts.map(function (p, i) { return i % 2 ? h("em", { key: i }, p) : p; });
  }

  // ---------- brand lines (v1.1, NAWA Legal Tech: the active division). One place to change them. ----------
  var BRAND = {
    tagline: { en: "We build legal intelligence that works.", ar: "نبني ذكاء قانوني يشتغل" },
    taglineEm: { en: "We build legal intelligence that *works.*", ar: "نبني ذكاء قانوني *يشتغل*" },
    line: { en: "Legal tech · Baghdad", ar: "تقنية قانونية · بغداد" },
    professional: {
      en: "NAWA builds technology for lawyers and does not give legal advice. Advice, pleadings and decisions stay with your licensed lawyers.",
      ar: "نوى تبني التقنية للمحامين ولا تقدّم استشارة قانونية. الاستشارة واللوائح والقرارات تبقى عند محاميك المرخّصين."
    }
  };
  function tr(o, lang) { return isAr(lang) ? o.ar : o.en; }
  function pad2(n) { return ("0" + n).slice(-2); }

  // ---------- the mark: geometry vectorised from the supplied logo (every edge within 1.4px of the source) ----------
  var MARK = {
    w: 228.89, h: 258.61, sw: 6.75, cx: 114.54, cy: 131.1, r: 44.3,
    d: "M106.94 5.38A15 15 0 0 1 121.94 5.38L218.01 60.85A15 15 0 0 1 225.51 73.84L225.51 184.77A15 15 0 0 1 218.01 197.76L121.94 253.22A15 15 0 0 1 106.94 253.22L10.87 197.76A15 15 0 0 1 3.37 184.77L3.37 73.84A15 15 0 0 1 10.88 60.85Z"
  };
  var INK = { white: "var(--white)", gold: "var(--gold)", black: "var(--black)" };

  function Mark(props) {
    var size = props.size || 40;
    var ink = INK[props.color || "white"] || INK.white;
    return h("svg", {
      viewBox: "0 0 " + MARK.w + " " + MARK.h, height: size, width: size * MARK.w / MARK.h,
      role: props.decorative ? undefined : "img", "aria-hidden": props.decorative ? "true" : undefined, "aria-label": props.decorative ? undefined : "NAWA"
    },
      h("path", { d: MARK.d, fill: "none", stroke: ink, strokeWidth: MARK.sw, strokeLinejoin: "round" }),
      h("circle", { cx: MARK.cx, cy: MARK.cy, r: MARK.r, fill: props.discColor ? INK[props.discColor] : ink })
    );
  }

  // ---------- Logo ----------
  // lang="ar" sets the Arabic name نوى in Najwa and reads right-to-left (mark on the right).
  function Logo(props) {
    var size = props.size || 32;
    var color = props.color || "white";
    var word = props.wordmark !== false;
    var ar = isAr(props.lang);
    var tag = props.href ? "a" : "span";
    return h(tag, { dir: ar ? "rtl" : "ltr", className: cx("nw-logo", props.href && "nw-focusable", props.className), href: props.href, style: { gap: size * 0.4 + "px", color: INK[color] } },
      h(Mark, { size: size, color: color, discColor: props.discColor, decorative: word }),
      word ? (ar
        ? h("span", { className: "nw-logo__word nw-logo__word--ar", lang: "ar", style: { fontSize: Math.round(size * 0.62) + "px" } }, "\u0646\u0648\u0649")
        : h("span", { className: "nw-logo__word", style: { fontSize: Math.round(size * 0.36) + "px" } }, "NAWA")) : null
    );
  }

  // ---------- Button: "Orbit" — a gold core inside an orbit ring, the label beside it. No box. ----------
  function Button(props) {
    var variant = props.variant || "primary";
    var size = props.size || "md";
    var cls = cx("nw-btn", "nw-btn--" + variant, size !== "md" && "nw-btn--" + size, isAr(props.lang) && "nw-ar", props.className);
    var kids = variant === "ghost"
      ? [h("span", { key: "l", className: "nw-btn__label" }, props.children), h("span", { key: "a", className: "nw-btn__arrow", "aria-hidden": "true" }, "\u2192")]
      : [h("span", { key: "r", className: "nw-btn__ring", "aria-hidden": "true" },
          h("span", { className: "nw-btn__core" }),
          h("span", { className: "nw-btn__orbit" }, h("span", { className: "nw-btn__moon" }))),
         h("span", { key: "l", className: "nw-btn__label" }, props.children)];
    if (props.href && !props.disabled) return h("a", { className: cls, href: props.href, onClick: props.onClick, style: props.style }, kids);
    return h("button", { type: props.type || "button", className: cls, style: props.style, disabled: props.disabled, "aria-disabled": props.disabled ? "true" : undefined, onClick: props.onClick }, kids);
  }

  // ---------- SectionHeader ----------
  function SectionHeader(props) {
    var ar = isAr(props.lang);
    var Tag = props.as || "h2";
    return h("header", { className: cx("nw-sh", props.align === "center" && "nw-sh--center", ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined },
      props.eyebrow ? h("span", { className: cx("nw-sh__eyebrow", ar ? "ar-small" : "eyebrow") }, props.eyebrow) : null,
      h(Tag, { className: cx("nw-sh__title", ar ? (props.size === "lg" ? "ar-display" : "ar-h2") : (props.size === "lg" ? "h1" : "h2")) }, withEmphasis(props.title)),
      props.lead ? h("p", { className: cx("nw-sh__lead", ar ? "ar-lead" : "lead") }, props.lead) : null
    );
  }

  // ---------- Card ----------
  function Card(props) {
    var ar = isAr(props.lang);
    var tag = props.href ? "a" : "article";
    return h(tag, { className: cx("nw-card", ar && "nw-ar", props.className), href: props.href, dir: ar ? "rtl" : undefined },
      props.index ? h("span", { className: "nw-card__index" }, props.index) : null,
      h("h3", { className: cx("nw-card__title", ar ? "ar-h2" : "h3"), style: ar ? { fontSize: "26px" } : undefined }, props.title),
      props.children ? h("p", { className: cx("nw-card__body", ar ? "ar-body" : "body-sm") }, props.children) : null,
      props.footer ? h("div", { className: "nw-card__foot" }, props.footer) : null
    );
  }

  // ---------- Stat ----------
  // variant "line" (default): figure over a hairline with an uppercase label.
  // variant "proof" (portfolio): a large figure, a short gold rule, a plain-language title and the source note.
  // Figures stay in Playfair with Western digits in both languages (the site rule), so they read as one system.
  function Stat(props) {
    var ar = isAr(props.lang), proof = props.variant === "proof";
    return h("div", { className: cx("nw-stat", proof && "nw-stat--proof", ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined },
      h("span", { className: cx("nw-stat__value", "stat"), dir: "ltr", style: { alignSelf: "flex-start" } }, props.value, props.unit ? h("span", { className: "nw-stat__unit" }, props.unit) : null),
      proof ? h("span", { className: "nw-stat__rule", "aria-hidden": "true" }) : null,
      props.label ? h("span", { className: cx("nw-stat__label", ar ? "ar-small" : "eyebrow") }, props.label) : null,
      props.title ? h("p", { className: "nw-stat__title" }, props.title) : null,
      props.note ? h("p", { className: cx("nw-stat__note", ar ? "ar-small" : "body-sm") }, props.note) : null
    );
  }

  // ---------- TextField ----------
  var fieldSeq = 0;
  function TextField(props) {
    var ref = React.useRef(null);
    if (!ref.current) ref.current = props.id || "nw-field-" + (++fieldSeq);
    var id = ref.current;
    var ar = isAr(props.lang);
    var helpId = id + "-help";
    var help = props.error ? (ar ? "خطأ: " : "Error: ") + props.error : props.help;
    var ctrl = props.multiline ? "textarea" : "input";
    return h("div", { className: cx("nw-field", props.error && "nw-field--error", ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined },
      h("label", { htmlFor: id, className: cx("nw-field__label", ar ? "ar-small" : "eyebrow") }, props.label),
      h(ctrl, {
        id: id, className: "nw-field__control", type: props.multiline ? undefined : (props.type || "text"),
        placeholder: props.placeholder, defaultValue: props.defaultValue, value: props.value, onChange: props.onChange, name: props.name,
        required: props.required, "aria-invalid": props.error ? "true" : undefined, "aria-describedby": help ? helpId : undefined
      }),
      help ? h("span", { id: helpId, className: cx("nw-field__help", ar ? "ar-small" : "caption") }, help) : null
    );
  }

  // ---------- Navbar ----------
  function Navbar(props) {
    var links = props.links || [];
    return h("nav", { className: cx("nw-nav", props.className), "aria-label": "Main" },
      h(Logo, { size: 28, href: props.homeHref || "#" }),
      h("ul", { className: "nw-nav__links" }, links.map(function (l, i) {
        return h("li", { key: i }, h("a", { className: "nw-nav__link", href: l.href, "aria-current": l.current ? "page" : undefined }, l.label));
      })),
      props.cta ? h(Button, { variant: "secondary", size: "sm", href: props.cta.href }, props.cta.label) : h("span")
    );
  }

  // ---------- Cosmos: the NAWA universe. Deterministic (same seed = same sky). ----------
  // Layers, back to front: Milky Way band (glow + dust stars) · field stars · galaxies · orbits + hexagon · planets (rings) · moons · flare stars · shooting star.
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function gauss(r) { return (r() + r() + r() + r() - 2) / 2; } // approx. normal, sd ~0.58
  function stop(o, v, op) { return h("stop", { key: o, offset: o, style: { stopColor: "var(--" + v + ")", stopOpacity: op == null ? 1 : op } }); }

  function Cosmos(props) {
    var W = props.width || 1000, H = props.height || 1000, M = Math.min(W, H), D = Math.sqrt(W * W + H * H);
    var seed = props.seed || 7, rand = rng(seed), id = "nw-c" + seed + "-" + W + "x" + H;
    var defs = [], back = [], mid = [], front = [];

    // gradients (colours bound to tokens)
    defs.push(h("radialGradient", { key: "pl", id: id + "-pl", cx: "32%", cy: "28%", r: "78%" }, stop("0%", "surface-3"), stop("55%", "surface-1"), stop("100%", "black")));
    defs.push(h("radialGradient", { key: "pg", id: id + "-pg", cx: "32%", cy: "28%", r: "78%" }, stop("0%", "gold"), stop("45%", "gold-deep"), stop("100%", "black")));
    defs.push(h("radialGradient", { key: "glow", id: id + "-glow" }, stop("0%", "gold-bright", 0.6), stop("30%", "gold-deep", 0.28), stop("100%", "black", 0)));
    defs.push(h("radialGradient", { key: "band", id: id + "-band" }, stop("0%", "white", 0.085), stop("60%", "white", 0.025), stop("100%", "white", 0)));
    defs.push(h("radialGradient", { key: "halo", id: id + "-halo" }, stop("0%", "white", 0.9), stop("30%", "white", 0.25), stop("100%", "white", 0)));
    defs.push(h("linearGradient", { key: "ss", id: id + "-ss", x1: "0", y1: "0", x2: "1", y2: "0" }, stop("0%", "white", 0), stop("100%", "white", 0.9)));

    // 1. Milky Way band: a soft diagonal glow packed with dust stars
    if (props.band !== false) {
      var ba = (props.bandAngle == null ? -24 : props.bandAngle) * Math.PI / 180;
      var bx = W / 2, by = H / 2, bw = D * 0.18, ux = Math.cos(ba), uy = Math.sin(ba);
      back.push(h("ellipse", { key: "bg", cx: bx, cy: by, rx: D * 0.62, ry: bw, fill: "url(#" + id + "-band)", transform: "rotate(" + (ba * 180 / Math.PI) + " " + bx + " " + by + ")" }));
      var nd = Math.round((props.bandDensity || 1) * D * 0.7);
      for (var i = 0; i < nd; i++) {
        var t = (rand() - 0.5) * D, o = gauss(rand) * bw * 0.6;
        back.push(h("circle", { key: "bd" + i, className: "star", cx: (bx + ux * t - uy * o).toFixed(1), cy: (by + uy * t + ux * o).toFixed(1), r: (0.3 + rand() * 0.55).toFixed(2), opacity: (0.12 + rand() * 0.4).toFixed(2) }));
      }
    }

    // 2. field stars
    var n = props.stars == null ? Math.round(W * H / 3200) : props.stars;
    for (var j = 0; j < n; j++) {
      var big = rand() > 0.94;
      back.push(h("circle", { key: "s" + j, className: "star", cx: (rand() * W).toFixed(1), cy: (rand() * H).toFixed(1), r: (big ? 1.2 + rand() * 0.9 : 0.4 + rand() * 0.8).toFixed(2), opacity: (big ? 0.65 + rand() * 0.35 : 0.15 + rand() * 0.5).toFixed(2) }));
    }

    // 3. spiral galaxies {x, y, r, tilt (0..1, 1 = face-on), angle (deg), arms}
    var gal = props.galaxies || (props.galaxy ? [props.galaxy] : []);
    gal.forEach(function (g, gi) {
      var arms = g.arms || 2, tilt = g.tilt == null ? 0.42 : g.tilt, ang = (g.angle || -20) * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang);
      mid.push(h("ellipse", { key: "gg" + gi, cx: g.x, cy: g.y, rx: g.r * 0.9, ry: g.r * 0.9 * Math.max(tilt, 0.25), fill: "url(#" + id + "-glow)", transform: "rotate(" + (g.angle || -20) + " " + g.x + " " + g.y + ")" }));
      var count = Math.round(g.r * 9);
      for (var k = 0; k < count; k++) {
        var arm = k % arms, f = Math.pow(rand(), 0.8), th = f * 3.4 * Math.PI + arm * 2 * Math.PI / arms;
        var rr = f * g.r, jit = (0.08 + 0.18 * f) * g.r;
        var px = Math.cos(th) * rr + gauss(rand) * jit, py = (Math.sin(th) * rr + gauss(rand) * jit) * tilt;
        mid.push(h("circle", { key: "g" + gi + "-" + k, className: "star", cx: (g.x + px * ca - py * sa).toFixed(1), cy: (g.y + px * sa + py * ca).toFixed(1), r: (0.25 + rand() * (0.75 - f * 0.4)).toFixed(2), opacity: (0.7 - f * 0.55 + rand() * 0.15).toFixed(2) }));
      }
      mid.push(h("ellipse", { key: "gc" + gi, cx: g.x, cy: g.y, rx: g.r * 0.12, ry: g.r * 0.12 * Math.max(tilt, 0.5), fill: "url(#" + id + "-halo)", transform: "rotate(" + (g.angle || -20) + " " + g.x + " " + g.y + ")" }));
    });

    // 4. planets: props.planet = the main body (orbits, hexagon, moon); props.planets = extra bodies
    function planet(p, key, main) {
      var ringAng = p.ringAngle == null ? -18 : p.ringAngle, rx = p.r * 2.1, ry = p.r * 0.5;
      var ringT = "rotate(" + ringAng + " " + p.x + " " + p.y + ")";
      var fill = "url(#" + id + (p.tone === "gold" ? "-pg" : "-pl") + ")";
      var out = [];
      if (p.ring) { // back half of the ring, then the body, then the front half over it
        out.push(h("path", { key: key + "rb", className: "ring", d: "M" + (p.x - rx) + " " + p.y + "A" + rx + " " + ry + " 0 0 1 " + (p.x + rx) + " " + p.y, transform: ringT, strokeWidth: Math.max(1, p.r * 0.016) }));
        out.push(h("path", { key: key + "rb2", className: "ring2", d: "M" + (p.x - rx * 0.86) + " " + p.y + "A" + rx * 0.86 + " " + ry * 0.86 + " 0 0 1 " + (p.x + rx * 0.86) + " " + p.y, transform: ringT, strokeWidth: Math.max(0.6, p.r * 0.012) }));
      }
      out.push(h("circle", { key: key + "b", cx: p.x, cy: p.y, r: p.r, fill: fill }));
      if (p.ring) {
        out.push(h("path", { key: key + "rf", className: "ring", d: "M" + (p.x + rx) + " " + p.y + "A" + rx + " " + ry + " 0 0 1 " + (p.x - rx) + " " + p.y, transform: ringT, strokeWidth: Math.max(1, p.r * 0.016) }));
        out.push(h("path", { key: key + "rf2", className: "ring2", d: "M" + (p.x + rx * 0.86) + " " + p.y + "A" + rx * 0.86 + " " + ry * 0.86 + " 0 0 1 " + (p.x - rx * 0.86) + " " + p.y, transform: ringT, strokeWidth: Math.max(0.6, p.r * 0.012) }));
      }
      return out;
    }
    var p = props.planet === false ? null : (props.planet || { x: W * 0.74, y: H * 0.32, r: M * 0.15 });
    if (p) {
      var rings = props.orbits === false ? [] : [1.75, 2.6, 3.7];
      rings.forEach(function (kk, jj) {
        mid.push(h("circle", { key: "o" + jj, className: "orbit", cx: p.x, cy: p.y, r: p.r * kk, strokeWidth: 1, vectorEffect: "non-scaling-stroke", opacity: [0.75, 0.5, 0.28][jj] }));
      });
      if (props.hex) { // the logo hexagon around the planet: the mark read as a celestial body
        var s = (p.r * 2.6) / MARK.h;
        mid.push(h("path", { key: "hx", className: "hexline", d: MARK.d, strokeWidth: 1, vectorEffect: "non-scaling-stroke", transform: "translate(" + (p.x - MARK.cx * s) + " " + (p.y - MARK.cy * s) + ") scale(" + s + ")" }));
      }
      front = front.concat(planet(p, "main", true));
      if (props.moon !== false && rings.length) {
        var a = (props.moonAngle == null ? 200 : props.moonAngle) * Math.PI / 180, mr = p.r * rings[0];
        front.push(h("circle", { key: "mh", cx: p.x + Math.cos(a) * mr, cy: p.y + Math.sin(a) * mr, r: Math.max(8, p.r * 0.2), fill: "url(#" + id + "-glow)" }));
        front.push(h("circle", { key: "m", className: "moon", cx: p.x + Math.cos(a) * mr, cy: p.y + Math.sin(a) * mr, r: Math.max(3, p.r * 0.06) }));
      }
    }
    (props.planets || []).forEach(function (q, qi) { front = front.concat(planet(q, "p" + qi)); });

    // 5. flare stars: bright points with a thin four-point cross
    var nf = props.flares == null ? Math.max(2, Math.round(W * H / 220000)) : props.flares;
    for (var fi = 0; fi < nf; fi++) {
      var fx = rand() * W, fy = rand() * H, fl = 6 + rand() * 10;
      front.push(h("g", { key: "f" + fi, className: "flare", opacity: (0.7 + rand() * 0.3).toFixed(2) },
        h("circle", { cx: fx, cy: fy, r: fl * 0.55, fill: "url(#" + id + "-halo)", opacity: 0.6 }),
        h("path", { d: "M" + (fx - fl) + " " + fy + "H" + (fx + fl) + "M" + fx + " " + (fy - fl) + "V" + (fy + fl), strokeWidth: 0.6 }),
        h("circle", { className: "star", cx: fx, cy: fy, r: 1.3 })));
    }

    // 6. shooting star {x, y, length, angle}
    if (props.shootingStar) {
      var st = props.shootingStar, sl = st.length || M * 0.22, saa = st.angle == null ? 28 : st.angle;
      front.push(h("rect", { key: "ss", x: st.x - sl, y: st.y - 0.6, width: sl, height: 1.2, fill: "url(#" + id + "-ss)", transform: "rotate(" + saa + " " + st.x + " " + st.y + ")" }));
      front.push(h("circle", { key: "ssh", className: "star", cx: st.x, cy: st.y, r: 1.6 }));
    }

    return h("div", { className: cx("nw-cosmos", props.className), "aria-hidden": "true" },
      h("svg", { viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "xMidYMid slice" }, h("defs", null, defs), back, mid, front));
  }

  // ---------- Pattern: the brand's quieter graphic layers (hexagon grid, orbit rings, star dust) ----------
  function Pattern(props) {
    var W = props.width || 1000, H = props.height || 600, v = props.variant || "hexgrid";
    var rand = rng(props.seed || 3), kids = [];
    if (v === "hexgrid") {
      var s = props.size || 40, hw = Math.sqrt(3) * s, row = 1.5 * s, cols = Math.ceil(W / hw) + 2, rows = Math.ceil(H / row) + 2;
      var hexAt = function (x, y) { var d = ""; for (var i = 0; i < 6; i++) { var a = (-90 + 60 * i) * Math.PI / 180; d += (i ? "L" : "M") + (x + s * Math.cos(a)).toFixed(1) + " " + (y + s * Math.sin(a)).toFixed(1); } return d + "Z"; };
      var lines = "", gold = [], fx = props.focus || { col: Math.round(cols * 0.7), row: Math.round(rows * 0.4) };
      for (var r = -1; r < rows; r++) for (var c = -1; c < cols; c++) {
        var x = c * hw + (r % 2 ? hw / 2 : 0), y = r * row;
        if (c === fx.col && r === fx.row) { gold.push(h("path", { key: "fh", className: "pat-gold", d: hexAt(x, y), strokeWidth: 1.5 }), h("circle", { key: "fd", className: "pat-disc", cx: x, cy: y, r: s * 0.34 })); }
        else if (rand() > 0.94) gold.push(h("path", { key: "g" + r + "-" + c, className: "pat-gold", d: hexAt(x, y), strokeWidth: 1, opacity: 0.8 }));
        lines += hexAt(x, y);
      }
      kids.push(h("path", { key: "grid", className: "pat-line", d: lines, strokeWidth: 1 }));
      kids = kids.concat(gold);
    } else if (v === "orbits") {
      var o = props.origin || { x: W * 0.8, y: H * 0.5 }, n = props.rings || 9, step = props.step || Math.max(W, H) / 10;
      for (var i = 1; i <= n; i++) {
        kids.push(h("circle", { key: "r" + i, className: "pat-orbit", cx: o.x, cy: o.y, r: i * step, strokeWidth: 1, opacity: (1 - i / (n + 2)).toFixed(2) }));
        if (i % 3 === 0) { var a = rand() * Math.PI * 2; kids.push(h("circle", { key: "m" + i, className: i === 3 ? "pat-disc" : "pat-moon", cx: o.x + Math.cos(a) * i * step, cy: o.y + Math.sin(a) * i * step, r: i === 3 ? 5 : 3 })); }
      }
      kids.push(h("circle", { key: "core", className: "pat-disc", cx: o.x, cy: o.y, r: step * 0.36 }));
    } else { // dust: a regular dot grid where some points brighten into stars
      var p = props.size || 24;
      for (var yy = p / 2; yy < H; yy += p) for (var xx = p / 2; xx < W; xx += p) {
        var b = rand();
        kids.push(h("circle", { key: xx + "-" + yy, className: "pat-dot", cx: xx, cy: yy, r: b > 0.97 ? 1.6 : 0.8, opacity: b > 0.97 ? 0.9 : (0.12 + b * 0.18).toFixed(2) }));
      }
    }
    return h("div", { className: cx("nw-pattern", props.className), "aria-hidden": "true" },
      h("svg", { viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "xMidYMid slice" }, kids));
  }

  // ---------- Hero: the full-bleed opening of a page, set in the NAWA universe ----------
  function Hero(props) {
    var ar = isAr(props.lang), H = props.height || 760, W = 1440;
    var center = props.align === "center";
    var sky = props.cosmos || {
      width: W, height: H, seed: props.seed || 31, hex: true, bandAngle: -18,
      planet: { x: ar ? 330 : 1090, y: H * 0.42, r: 150, ring: true, ringAngle: ar ? 16 : -16 }, moonAngle: ar ? 330 : 210,
      planets: [{ x: ar ? 120 : 1330, y: 110, r: 22, tone: "gold" }, { x: ar ? 640 : 800, y: H - 120, r: 10 }],
      galaxy: { x: ar ? 760 : 680, y: 110, r: 150, angle: ar ? 28 : -28, tilt: 0.34 },
      shootingStar: { x: ar ? 900 : 560, y: 90, angle: ar ? 152 : 28 }
    };
    if (center) { sky = Object.assign({}, sky, { planet: { x: W / 2, y: H * 0.36, r: 120, ring: true } }); }
    return h("section", { className: cx("nw-hero", center && "nw-hero--center", ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined, style: { minHeight: H + "px" } },
      h(Cosmos, sky),
      h("div", { className: "nw-hero__inner" },
        props.eyebrow ? h("span", { className: cx("nw-sh__eyebrow", ar ? "ar-small" : "eyebrow") }, props.eyebrow) : null,
        h("h1", { className: cx("nw-hero__title", ar ? "ar-display" : "display-xl") }, withEmphasis(props.title)),
        props.lead ? h("p", { className: cx("nw-hero__lead", ar ? "ar-lead" : "lead") }, props.lead) : null,
        (props.primary || props.secondary) ? h("div", { className: "nw-hero__actions" },
          props.primary ? h(Button, { variant: "primary", size: "lg", href: props.primary.href, lang: props.lang }, props.primary.label) : null,
          props.secondary ? h(Button, { variant: "secondary", size: "lg", href: props.secondary.href, lang: props.lang }, props.secondary.label) : null) : null),
      props.scrollCue !== false ? h("div", { className: "nw-hero__cue", "aria-hidden": "true" }, h("span", null, ar ? "اكتشف" : "Explore"), h("i", null, h("b"))) : null
    );
  }

  // ---------- shared artboard ----------
  function Board(props) {
    var ar = isAr(props.lang);
    return h("div", { className: cx("nw-board", ar && "nw-ar", props.className), dir: ar ? "rtl" : "ltr", style: { width: props.w + "px", height: props.h + "px" } }, props.children);
  }

  // ---------- InstagramPost: 1080 × 1080 (square) or 1080 × 1350 (portrait) ----------
  // variants: statement · stat · quote · tips · case · service
  function InstagramPost(props) {
    var ar = isAr(props.lang), v = props.variant || "statement", portrait = props.format === "portrait";
    var W = 1080, H = portrait ? 1350 : 1080, pad = 96, mx = function (x) { return ar ? W - x : x; };
    var sky;
    if (v === "stat" || v === "case") sky = { width: W, height: H, seed: props.seed || 12, bandAngle: ar ? 35 : -35, planet: false,
      galaxy: { x: mx(780), y: 300, r: 300, angle: ar ? 30 : -30, tilt: 0.4 }, planets: [{ x: mx(180), y: 210, r: 20, tone: "gold" }], shootingStar: { x: mx(440), y: 140, angle: ar ? 150 : 30 } };
    else if (v === "quote" || v === "tips") sky = { width: W, height: H, seed: props.seed || 14, bandAngle: ar ? 20 : -20, planet: false, flares: 3,
      galaxy: { x: mx(860), y: 200, r: 150, angle: ar ? 25 : -25, tilt: 0.34 } };
    else sky = { width: W, height: H, seed: props.seed || 11, hex: props.hex !== false, bandAngle: ar ? 30 : -30,
      planet: { x: mx(790), y: 290, r: 130, ring: true, ringAngle: ar ? 18 : -18 }, moonAngle: ar ? 20 : 160,
      planets: [{ x: mx(120), y: 200, r: 14, tone: "gold" }], galaxy: { x: mx(250), y: 330, r: 120, angle: ar ? 25 : -25, tilt: 0.35 } };
    if (v === "tips") sky = h(Pattern, { variant: "dust", width: W, height: H, size: 28, seed: props.seed || 14 });
    else sky = h(Cosmos, sky);
    var hl = function (size, extra) { return h("h2", { key: "hl", className: "nw-hl", style: Object.assign({ fontSize: (ar ? size * 1.05 : size) + "px", lineHeight: ar ? 1.35 : 1.02 }, extra || {}) }, withEmphasis(props.headline)); };
    var sub = props.sub ? h("p", { key: "sub", style: { margin: 0, fontSize: ar ? "30px" : "26px", lineHeight: 1.5, color: "var(--ink-soft)", fontWeight: ar ? 400 : 300, maxWidth: "820px" } }, props.sub) : null;
    var main;
    if (v === "stat") main = [h("span", { key: "v", className: "nw-num", style: { fontFamily: ar ? "var(--font-arabic)" : "var(--font-display)", fontSize: "260px", lineHeight: 0.9, color: "var(--gold)", letterSpacing: ar ? 0 : "-0.04em" } }, props.value), hl(58, { maxWidth: "860px" }), sub];
    else if (v === "quote") main = [
      h("span", { key: "q", "aria-hidden": "true", style: { fontFamily: "var(--font-display)", fontSize: "220px", lineHeight: 0.5, height: "96px", color: "var(--gold)" } }, ar ? "”" : "“"),
      h("blockquote", { key: "b", style: { margin: 0, fontFamily: ar ? "var(--font-arabic)" : "var(--font-display)", fontStyle: ar ? "normal" : "italic", fontSize: ar ? "64px" : "68px", lineHeight: ar ? 1.5 : 1.15 } }, props.headline),
      props.author ? h("span", { key: "a", className: "nw-eyebrow", style: { fontSize: ar ? "24px" : "16px" } }, props.author) : null];
    else if (v === "tips") main = [hl(76), h("ol", { key: "l", style: { listStyle: "none", margin: 0, padding: 0 } }, (props.items || []).map(function (t, i) {
      return h("li", { key: i, style: { display: "flex", gap: "32px", alignItems: "baseline", padding: "26px 0", borderTop: "1px solid var(--line)" } },
        h("span", { dir: "ltr", style: { fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "34px", color: "var(--gold)", minWidth: "48px" } }, ("0" + (i + 1)).slice(-2)),
        h("span", { style: { fontSize: ar ? "34px" : "32px", lineHeight: 1.35 } }, t));
    }))];
    else if (v === "case") main = [hl(72), sub, h("div", { key: "s", style: { display: "grid", gridTemplateColumns: "repeat(" + (props.stats || []).length + ", 1fr)", gap: "40px", marginTop: "16px" } },
      (props.stats || []).map(function (s, i) {
        return h("div", { key: i, style: { borderTop: "1px solid var(--line-strong)", paddingTop: "22px", display: "flex", flexDirection: "column", gap: "10px" } },
          h("span", { className: "nw-num", style: { fontFamily: ar ? "var(--font-arabic)" : "var(--font-display)", fontSize: "88px", lineHeight: 1, color: "var(--gold)" } }, s.value),
          h("span", { style: { fontSize: ar ? "24px" : "20px", lineHeight: 1.4, color: "var(--ink-soft)" } }, s.label));
      }))];
    else if (v === "service") main = [hl(92), sub, h("ul", { key: "f", style: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "16px" } }, (props.items || []).map(function (t, i) {
      return h("li", { key: i, style: { display: "flex", gap: "20px", alignItems: "center", fontSize: ar ? "30px" : "26px", color: "var(--ink-soft)" } }, h("span", { style: { width: "10px", height: "10px", borderRadius: "50%", background: "var(--gold)", flex: "none" } }), t);
    })), props.cta ? h(Button, { key: "c", lang: props.lang, style: { "--ring": "96px", "--core": "26px", gap: "28px", fontSize: ar ? "30px" : "22px", marginTop: "16px" } }, props.cta) : null];
    else main = [hl(104, { maxWidth: "860px" }), sub];
    return h(Board, { w: W, h: H, lang: props.lang }, sky,
      h("div", { className: "nw-board__inner", style: { padding: pad + "px" } },
        h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
          h(Logo, { size: 44, lang: props.lang }),
          props.eyebrow ? h("span", { className: "nw-eyebrow", style: { fontSize: ar ? "24px" : "16px", color: v === "service" || v === "case" ? "var(--gold)" : undefined } }, props.eyebrow) : null),
        h("div", { style: { marginTop: "auto", display: "flex", flexDirection: "column", gap: "32px" } }, main,
          h("div", { style: { display: "flex", alignItems: "center", gap: "24px", marginTop: "24px" } },
            h("span", { dir: "ltr", className: "nw-eyebrow", style: { fontSize: "15px", fontFamily: "var(--font-sans)", letterSpacing: "0.24em", textTransform: "lowercase" } }, props.site || "nawa-iq.com"),
            h("hr", { className: "nw-rule", style: { flex: 1 } }),
            props.page ? h("span", { dir: "ltr", className: "nw-eyebrow", style: { fontSize: "15px", fontFamily: "var(--font-sans)", letterSpacing: "0.32em" } }, props.page) : null))));
  }

  // ---------- InstagramCarousel: one 1080 × 1350 slide of a carousel (cover · point · end) ----------
  function InstagramCarousel(props) {
    var ar = isAr(props.lang), kind = props.kind || "point", W = 1080, H = 1350, n = props.total || 5, i = props.index || 1;
    var mx = function (x) { return ar ? W - x : x; };
    var dots = h("div", { dir: "ltr", style: { display: "flex", gap: "10px", alignItems: "center" } }, Array.from({ length: n }, function (_, k) {
      return h("span", { key: k, style: { width: k + 1 === i ? "28px" : "8px", height: "8px", borderRadius: "8px", background: k + 1 === i ? "var(--gold)" : "var(--line-strong)" } });
    }));
    var sky = kind === "point" ? h(Pattern, { variant: "hexgrid", width: W, height: H, size: 54, seed: 20 + i, focus: { col: ar ? 2 : 9, row: 6 } })
      : h(Cosmos, { width: W, height: H, seed: (props.seed || 30) + i, hex: kind === "cover", bandAngle: ar ? 40 : -40,
          planet: kind === "cover" ? { x: mx(720), y: 420, r: 170, ring: true, ringAngle: ar ? 16 : -16 } : { x: mx(540), y: 470, r: 110 }, moonAngle: 220,
          planets: [{ x: mx(170), y: 220, r: 18, tone: "gold" }], galaxy: { x: mx(240), y: 620, r: 120, angle: -25, tilt: 0.34 } });
    var content;
    if (kind === "cover") content = [
      props.eyebrow ? h("span", { key: "e", className: "nw-eyebrow", style: { fontSize: ar ? "26px" : "17px", color: "var(--gold)" } }, props.eyebrow) : null,
      h("h2", { key: "t", className: "nw-hl", style: { fontSize: ar ? "100px" : "100px", lineHeight: ar ? 1.35 : 1.0 } }, withEmphasis(props.title)),
      h("span", { key: "s", dir: ar ? "rtl" : "ltr", style: { fontSize: ar ? "28px" : "22px", letterSpacing: ar ? 0 : "0.24em", textTransform: ar ? "none" : "uppercase", color: "var(--ink-muted)" } }, (ar ? "اسحب" : "Swipe") + "  →")];
    else if (kind === "end") content = [
      h("h2", { key: "t", className: "nw-hl", style: { fontSize: "88px", lineHeight: ar ? 1.35 : 1.02, textAlign: "center" } }, withEmphasis(props.title)),
      props.body ? h("p", { key: "b", style: { margin: 0, fontSize: ar ? "30px" : "26px", lineHeight: 1.5, color: "var(--ink-soft)", textAlign: "center" } }, props.body) : null,
      props.cta ? h(Button, { key: "c", lang: props.lang, style: { "--ring": "96px", "--core": "26px", gap: "28px", fontSize: ar ? "30px" : "22px", alignSelf: "center" } }, props.cta) : null];
    else content = [
      h("span", { key: "n", dir: "ltr", style: { fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "180px", lineHeight: 0.9, color: "var(--gold)", alignSelf: "flex-start", fontVariantNumeric: "lining-nums" } }, ("0" + (props.number || i - 1)).slice(-2)),
      h("h2", { key: "t", className: "nw-hl", style: { fontSize: ar ? "76px" : "78px", lineHeight: ar ? 1.35 : 1.05 } }, withEmphasis(props.title)),
      props.body ? h("p", { key: "b", style: { margin: 0, fontSize: ar ? "32px" : "29px", lineHeight: 1.55, color: "var(--ink-soft)", fontWeight: ar ? 400 : 300 } }, props.body) : null];
    return h(Board, { w: W, h: H, lang: props.lang }, sky,
      kind === "point" ? h("div", { style: { position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 25%, var(--black) 62%)" } }) : null,
      h("div", { className: "nw-board__inner", style: { padding: "96px" } },
        h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } }, h(Logo, { size: 44, lang: props.lang }), dots),
        h("div", { style: { marginTop: "auto", display: "flex", flexDirection: "column", gap: "36px", alignItems: kind === "end" ? "center" : undefined, marginBottom: kind === "end" ? "auto" : 0 } }, content),
        kind === "end" ? h("span", { dir: "ltr", className: "nw-eyebrow", style: { alignSelf: "center", fontSize: "16px", fontFamily: "var(--font-sans)", letterSpacing: "0.24em", textTransform: "lowercase" } }, "nawa-iq.com") : null));
  }

  // ---------- HighlightCover: Instagram story highlight (1080 × 1920; the app shows a centred circle) ----------
  var ICONS = { // Lucide (ISC licence), 24 × 24 grid, drawn as 1.5px lines
    services: ["m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z", "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65", "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"],
    work: ["M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", "M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"],
    about: ["M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z", "M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5z"],
    clients: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8z", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
    tips: ["M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5", "M9 18h6", "M10 22h4"],
    ai: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z", "M20 3v4", "M22 5h-4", "M4 17v2", "M5 18H3"],
    baytar: ["M11 2a2 2 0 1 0 0 4 2 2 0 1 0 0-4z", "M18 6a2 2 0 1 0 0 4 2 2 0 1 0 0-4z", "M20 14a2 2 0 1 0 0 4 2 2 0 1 0 0-4z", "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"],
    contact: ["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"]
  };
  function Icon(props) {
    var paths = ICONS[props.name] || ICONS.about, size = props.size || 24;
    return h("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: props.color || "currentColor", strokeWidth: props.strokeWidth || 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
      paths.map(function (d, i) { return h("path", { key: i, d: d }); }));
  }
  function HighlightCover(props) {
    var W = 1080, H = 1920, R = 300;
    return h(Board, { w: W, h: H },
      h(Cosmos, { width: W, height: H, seed: props.seed || 101, planet: false, bandAngle: -60, flares: 3, galaxy: false }),
      h("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, style: { position: "absolute", inset: 0 } },
        h("circle", { cx: W / 2, cy: H / 2, r: R, fill: "none", stroke: "var(--gold-deep)", strokeWidth: 2 }),
        h("circle", { cx: W / 2, cy: H / 2, r: R * 1.35, fill: "none", stroke: "var(--line)", strokeWidth: 2 }),
        h("circle", { cx: W / 2 + R * Math.cos(-0.9), cy: H / 2 + R * Math.sin(-0.9), r: 12, fill: "var(--gold)" })),
      h("div", { style: { position: "absolute", left: W / 2 - 130 + "px", top: H / 2 - 130 + "px", color: "var(--white)" } }, h(Icon, { name: props.icon, size: 260, strokeWidth: 1 })));
  }

  // ---------- FacebookCover: 1640 × 624 (desktop shows it all; phones crop the sides, so copy stays in the centre 1100px) ----------
  function FacebookCover(props) {
    var ar = isAr(props.lang);
    return h(Board, { w: 1640, h: 624, lang: props.lang },
      h(Cosmos, { width: 1640, height: 624, seed: props.seed || 111, hex: true, bandAngle: -10,
        planet: { x: ar ? 1490 : 150, y: 330, r: 96, ring: true, ringAngle: -14 }, moonAngle: 320,
        planets: [{ x: ar ? 200 : 1460, y: 120, r: 18, tone: "gold" }], galaxy: { x: ar ? 260 : 1380, y: 420, r: 130, angle: -20, tilt: 0.32 } }),
      h("div", { className: "nw-board__inner", style: { alignItems: "center", justifyContent: "center", textAlign: "center", gap: "22px", padding: "0 300px" } },
        props.eyebrow ? h("span", { className: "nw-eyebrow", style: { fontSize: ar ? "22px" : "15px" } }, props.eyebrow) : null,
        h("h2", { className: "nw-hl", style: { fontSize: ar ? "76px" : "76px", lineHeight: ar ? 1.35 : 1.02 } }, withEmphasis(props.headline)),
        props.sub ? h("p", { style: { margin: 0, fontSize: ar ? "24px" : "20px", color: "var(--ink-muted)" } }, props.sub) : null));
  }

  // ---------- InstagramStory (1080 × 1920; keeps clear of the top 250px and bottom 340px app UI) ----------
  function InstagramStory(props) {
    var ar = isAr(props.lang);
    return h(Board, { w: 1080, h: 1920, lang: props.lang },
      h(Cosmos, { width: 1080, height: 1920, seed: props.seed || 23, hex: true, bandAngle: -62,
        planet: { x: 540, y: 760, r: 200, ring: true, ringAngle: -14 }, moonAngle: 300,
        planets: [{ x: 880, y: 330, r: 26, tone: "gold" }, { x: 170, y: 1180, r: 12 }],
        galaxy: { x: 260, y: 420, r: 170, angle: -35, tilt: 0.36 }, shootingStar: { x: 760, y: 1250, angle: 32 } }),
      h("div", { className: "nw-board__inner", style: { padding: "250px 96px 340px", alignItems: "center", textAlign: "center" } },
        h(Logo, { size: 52 }),
        h("div", { style: { marginTop: "auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "36px" } },
          props.eyebrow ? h("span", { className: "nw-eyebrow", style: { fontSize: ar ? "26px" : "17px" } }, props.eyebrow) : null,
          h("h2", { className: "nw-hl", style: { fontSize: ar ? "120px" : "112px", lineHeight: ar ? 1.35 : 1.0 } }, withEmphasis(props.headline)),
          props.sub ? h("p", { style: { margin: 0, fontSize: ar ? "34px" : "30px", lineHeight: 1.5, color: "var(--ink-soft)", fontWeight: ar ? 400 : 300, maxWidth: "820px" } }, props.sub) : null,
          props.cta ? h(Button, { size: "lg", lang: props.lang, style: { "--ring": "112px", "--core": "30px", gap: "32px", fontSize: ar ? "34px" : "24px", marginTop: "24px" } }, props.cta) : null
        )
      )
    );
  }

  // ---------- LinkedInBanner (1584 × 396; text kept right of the 480px profile-photo zone) ----------
  function LinkedInBanner(props) {
    var ar = isAr(props.lang);
    return h(Board, { w: 1584, h: 396, lang: props.lang },
      h(Cosmos, { width: 1584, height: 396, seed: props.seed || 5, hex: true, bandAngle: -8,
        planet: { x: 280, y: 198, r: 110, ring: true, ringAngle: -14 }, moonAngle: 320,
        planets: [{ x: 1500, y: 70, r: 14, tone: "gold" }],
        galaxy: { x: 640, y: 90, r: 110, angle: -20, tilt: 0.32 } }),
      h("div", { className: "nw-board__inner", style: { justifyContent: "center", alignItems: "flex-end", padding: "0 96px", textAlign: ar ? "right" : "left" } },
        h("div", { style: { display: "flex", flexDirection: "column", gap: "18px", width: "760px" } },
          props.eyebrow ? h("span", { className: "nw-eyebrow", style: { fontSize: ar ? "20px" : "13px" } }, props.eyebrow) : null,
          h("h2", { className: "nw-hl", style: { fontSize: ar ? "64px" : "60px", lineHeight: ar ? 1.35 : 1.05 } }, withEmphasis(props.headline)),
          props.sub ? h("p", { style: { margin: 0, fontSize: ar ? "22px" : "18px", lineHeight: 1.5, color: "var(--ink-muted)" } }, props.sub) : null
        )
      )
    );
  }

  // ---------- BusinessCard (85 × 55 mm, drawn at 12px/mm = 1020 × 660) ----------
  function BusinessCard(props) {
    var front = props.side !== "back";
    if (front) {
      return h(Board, { w: 1020, h: 660 },
        h(Cosmos, { width: 1020, height: 660, seed: props.seed || 3, planet: false, bandAngle: -20,
          galaxy: { x: 510, y: 280, r: 330, angle: -20, tilt: 0.3 } }),
        h("div", { className: "nw-board__inner", style: { alignItems: "center", justifyContent: "center", gap: "40px" } },
          h(Mark, { size: 150, color: "white", discColor: props.goldDisc ? "gold" : undefined }),
          h("span", { className: "nw-logo__word", style: { fontSize: "34px", color: "var(--white)" } }, "NAWA"),
          props.tagline ? h("span", { className: "nw-eyebrow", style: { position: "absolute", bottom: "56px", fontSize: "14px" } }, props.tagline) : null));
    }
    var c = props.contact || [];
    return h(Board, { w: 1020, h: 660 },
      h("div", { className: "nw-board__inner", style: { padding: "72px 80px" } },
        h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" } },
          h("div", { style: { display: "flex", flexDirection: "column", gap: "16px" } },
            h("span", { style: { fontFamily: "var(--font-display)", fontSize: "56px", lineHeight: 1.05 } }, props.name),
            h("span", { className: "nw-eyebrow", style: { fontSize: "15px", color: "var(--gold)" } }, props.role)),
          h(Mark, { size: 64, color: "white" })),
        h("hr", { className: "nw-rule", style: { marginTop: "auto", marginBottom: "36px" } }),
        h("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 40px", fontSize: "22px", lineHeight: 1.4, color: "var(--ink-soft)" } },
          c.map(function (line, i) { return h("span", { key: i, dir: "ltr" }, line); }))));
  }

  // ---------- ProposalCover (A4 at 96dpi = 794 × 1123) ----------
  function ProposalCover(props) {
    var ar = isAr(props.lang);
    return h(Board, { w: 794, h: 1123, lang: props.lang },
      h(Cosmos, { width: 794, height: 1123, seed: props.seed || 17, hex: true, bandAngle: ar ? 50 : -50,
        planet: { x: ar ? 230 : 564, y: 330, r: 140, ring: true, ringAngle: ar ? 16 : -16 }, moonAngle: 140,
        planets: [{ x: ar ? 680 : 110, y: 150, r: 16, tone: "gold" }],
        galaxy: { x: ar ? 640 : 150, y: 560, r: 120, angle: ar ? 30 : -30, tilt: 0.34 }, shootingStar: { x: ar ? 300 : 500, y: 90, angle: ar ? 150 : 30 } }),
      h("div", { className: "nw-board__inner", style: { padding: "72px" } },
        h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
          h(Logo, { size: 30 }),
          props.docNo ? h("span", { dir: "ltr", className: "nw-eyebrow", style: { fontFamily: "var(--font-sans)", letterSpacing: "0.32em" } }, props.docNo) : null),
        h("div", { style: { marginTop: "auto", display: "flex", flexDirection: "column", gap: "24px" } },
          h("span", { className: "nw-eyebrow", style: { color: "var(--gold)", fontSize: ar ? "18px" : "11px" } }, props.eyebrow || (ar ? "عرض مشروع" : "Project proposal")),
          h("h1", { className: "nw-hl", style: { fontSize: ar ? "72px" : "68px", lineHeight: ar ? 1.35 : 1.0 } }, withEmphasis(props.title)),
          props.client ? h("p", { style: { margin: 0, fontSize: ar ? "20px" : "17px", lineHeight: 1.5, color: "var(--ink-soft)" } }, props.client) : null,
          h("hr", { className: "nw-rule", style: { margin: "24px 0 0" } }),
          h("div", { style: { display: "flex", justifyContent: "space-between", fontSize: ar ? "15px" : "12px", color: "var(--ink-muted)", lineHeight: 1.6 } },
            h("span", null, props.date),
            h("span", null, props.footer || (ar ? "سري — للمستلم فقط" : "Confidential — prepared for the recipient only"))))));
  }

  // ---------- Slide (1920 × 1080): the presentation template ----------
  function Slide(props) {
    var ar = isAr(props.lang), L = props.layout || "content", W = 1920, H = 1080;
    var mx = function (x) { return ar ? W - x : x; };
    var title = function (size, extra) {
      return h("h1", { className: "nw-hl", style: Object.assign({ fontSize: (ar ? size * 0.9 : size) + "px", lineHeight: ar ? 1.35 : 1.02 }, extra || {}) }, withEmphasis(props.title));
    };
    var eyebrow = props.eyebrow ? h("span", { className: "nw-eyebrow", style: { fontSize: ar ? "26px" : "18px", color: "var(--gold)" } }, props.eyebrow) : null;
    var chrome = function (kids) { // logo top, footer rule with deck name and page
      return h("div", { className: "nw-board__inner", style: { padding: "88px 120px 72px" } },
        h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } }, h(Logo, { size: 40, lang: props.lang }), eyebrow),
        h("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", minHeight: 0 } }, kids),
        h("div", { style: { display: "flex", alignItems: "center", gap: "32px", fontSize: ar ? "20px" : "15px", color: "var(--ink-muted)" } },
          h("span", null, props.deck || (ar ? "نوى" : "NAWA")), h("hr", { className: "nw-rule", style: { flex: 1 } }), h("span", { dir: "ltr", style: { fontFamily: "var(--font-sans)", letterSpacing: "0.2em" } }, props.page || "")));
    };
    var body;
    if (L === "cover" || L === "closing") {
      var closing = L === "closing";
      body = [h(Cosmos, { key: "c", width: W, height: H, seed: props.seed || (closing ? 91 : 89), hex: true, bandAngle: ar ? 20 : -20,
          planet: { x: mx(closing ? 960 : 1500), y: closing ? 360 : 470, r: closing ? 170 : 210, ring: true, ringAngle: ar ? 16 : -16 }, moonAngle: ar ? 330 : 210,
          planets: [{ x: mx(1780), y: 140, r: 26, tone: "gold" }, { x: mx(closing ? 300 : 980), y: 960, r: 12 }],
          galaxy: { x: mx(closing ? 330 : 820), y: closing ? 300 : 180, r: 190, angle: ar ? 26 : -26, tilt: 0.34 }, shootingStar: { x: mx(560), y: 120, angle: ar ? 152 : 28 } }),
        h("div", { key: "t", className: "nw-board__inner", style: { padding: "96px 120px", alignItems: closing ? "center" : "flex-start", textAlign: closing ? "center" : undefined } },
          closing ? null : h(Logo, { size: 48, lang: props.lang }),
          h("div", { style: { marginTop: "auto", display: "flex", flexDirection: "column", gap: "32px", alignItems: closing ? "center" : "flex-start", maxWidth: closing ? "1400px" : "900px" } },
            closing ? h(Logo, { size: 64, lang: props.lang }) : eyebrow,
            title(closing ? 120 : 132),
            props.body ? h("p", { style: { margin: 0, fontSize: ar ? "34px" : "30px", lineHeight: 1.5, color: "var(--ink-soft)", fontWeight: ar ? 400 : 300 } }, props.body) : null,
            props.meta ? h("div", { dir: closing ? "ltr" : undefined, style: { display: "flex", gap: "48px", fontSize: ar && !closing ? "22px" : "18px", letterSpacing: closing ? "0.12em" : 0, color: "var(--ink-muted)", marginTop: "24px" } }, props.meta.map(function (m, i) { return h("span", { key: i }, m); })) : null))];
    } else if (L === "divider") {
      body = [h(Pattern, { key: "p", variant: "orbits", width: W, height: H, origin: { x: mx(1480), y: 540 }, step: 120, rings: 8, seed: props.seed || 5 }),
        chrome(h("div", { style: { display: "flex", flexDirection: "column", gap: "24px", maxWidth: "1100px" } },
          h("span", { dir: "ltr", style: { fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "200px", lineHeight: 0.9, color: "var(--gold)", alignSelf: "flex-start", fontVariantNumeric: "lining-nums" } }, props.number || "01"),
          title(120),
          props.body ? h("p", { style: { margin: 0, fontSize: ar ? "32px" : "28px", lineHeight: 1.5, color: "var(--ink-muted)" } }, props.body) : null))];
    } else if (L === "numbers") {
      body = [h(Pattern, { key: "p", variant: "dust", width: W, height: H, size: 30, seed: props.seed || 9 }),
        chrome(h("div", { style: { display: "flex", flexDirection: "column", gap: "96px" } },
          title(80, { maxWidth: "1300px" }),
          h("div", { style: { display: "grid", gridTemplateColumns: "repeat(" + (props.stats || []).length + ", 1fr)", gap: "64px" } },
            (props.stats || []).map(function (s, i) {
              return h("div", { key: i, style: { borderTop: "1px solid var(--line-strong)", paddingTop: "36px", display: "flex", flexDirection: "column", gap: "20px" } },
                h("span", { className: "nw-num", style: { fontFamily: ar ? "var(--font-arabic)" : "var(--font-display)", fontSize: "150px", lineHeight: 0.95, color: "var(--gold)" } }, s.value),
                h("span", { style: { fontSize: ar ? "28px" : "24px", lineHeight: 1.45, color: "var(--ink-soft)" } }, s.label));
            }))))];
    } else if (L === "split") {
      body = [h("div", { key: "v", style: { position: "absolute", top: 0, bottom: 0, width: "50%", [ar ? "right" : "left"]: 0, borderInlineEnd: "1px solid var(--line)" } },
          h(Cosmos, { width: 960, height: 1080, seed: props.seed || 93, hex: true, bandAngle: -60, planet: { x: 480, y: 540, r: 200, ring: true, ringAngle: -16 }, moonAngle: 300,
            planets: [{ x: 800, y: 160, r: 20, tone: "gold" }], galaxy: { x: 220, y: 900, r: 130, angle: -30, tilt: 0.34 } })),
        h("div", { key: "t", className: "nw-board__inner", style: { [ar ? "right" : "left"]: "50%", padding: "88px 120px 72px 120px" } },
          h("div", { style: { display: "flex", justifyContent: "flex-end" } }, eyebrow),
          h("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "40px" } },
            title(84),
            props.body ? h("p", { style: { margin: 0, fontSize: ar ? "32px" : "28px", lineHeight: 1.6, color: "var(--ink-soft)", fontWeight: ar ? 400 : 300 } }, props.body) : null),
          h("span", { dir: "ltr", style: { alignSelf: "flex-end", fontSize: "15px", letterSpacing: "0.2em", color: "var(--ink-muted)" } }, props.page || ""))];
    } else if (L === "quote") {
      body = [h(Cosmos, { key: "c", width: W, height: H, seed: props.seed || 97, planet: false, bandAngle: -14, galaxy: { x: mx(1600), y: 220, r: 170, angle: -22, tilt: 0.34 } }),
        chrome(h("div", { style: { display: "flex", flexDirection: "column", gap: "48px", maxWidth: "1450px" } },
          h("span", { "aria-hidden": "true", style: { fontFamily: "var(--font-display)", fontSize: "240px", lineHeight: 0.5, height: "110px", color: "var(--gold)" } }, ar ? "”" : "“"),
          h("blockquote", { style: { margin: 0, fontFamily: ar ? "var(--font-arabic)" : "var(--font-display)", fontStyle: ar ? "normal" : "italic", fontSize: ar ? "68px" : "76px", lineHeight: ar ? 1.5 : 1.2 } }, props.quote),
          props.author ? h("span", { className: "nw-eyebrow", style: { fontSize: ar ? "26px" : "18px" } }, props.author) : null))];
    } else { // content
      var items = props.items || [];
      body = [h(Pattern, { key: "p", variant: "hexgrid", width: W, height: H, size: 60, seed: props.seed || 2, focus: { col: ar ? 1 : 17, row: 9 } }),
        h("div", { key: "fade", style: { position: "absolute", inset: 0, background: ar ? "linear-gradient(270deg, var(--black) 55%, transparent)" : "linear-gradient(90deg, var(--black) 55%, transparent)" } }),
        chrome(h("div", { style: { display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: "120px", alignItems: "start" } },
          h("div", { style: { display: "flex", flexDirection: "column", gap: "32px" } }, title(84),
            props.body ? h("p", { style: { margin: 0, fontSize: ar ? "28px" : "24px", lineHeight: 1.6, color: "var(--ink-muted)" } }, props.body) : null),
          h("ol", { style: { listStyle: "none", margin: 0, padding: 0 } }, items.map(function (it, i) {
            return h("li", { key: i, style: { display: "flex", gap: "40px", padding: "32px 0", borderBottom: "1px solid var(--line)", borderTop: i ? 0 : "1px solid var(--line)" } },
              h("span", { dir: "ltr", style: { fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "30px", color: "var(--ink-muted)", minWidth: "48px" } }, ("0" + (i + 1)).slice(-2)),
              h("div", null, h("div", { style: { fontFamily: ar ? "var(--font-arabic)" : "var(--font-display)", fontSize: ar ? "38px" : "40px", lineHeight: 1.25 } }, it.title),
                it.text ? h("div", { style: { fontSize: ar ? "26px" : "22px", lineHeight: 1.55, color: "var(--ink-soft)", marginTop: "10px" } }, it.text) : null));
          }))))];
    }
    return h.apply(null, [Board, { w: W, h: H, lang: props.lang }].concat(body));
  }

  // ---------- Stationery (A4 at 96dpi = 794 × 1123). paper="light" is the office-printer version: white paper, black ink, gold-deep accents. ----------
  var CONTACT = { site: "nawa-iq.com", email: "info@nawa-iq.com", city: "Baghdad, Iraq", cityAr: "بغداد، العراق" };
  function Sheet(props) {
    var ar = isAr(props.lang), light = props.paper === "light";
    return h("div", { className: cx("nw-board", "nw-sheet", light && "nw-paper", ar && "nw-ar"), dir: ar ? "rtl" : "ltr", style: { width: (props.w || 794) + "px", height: (props.h || 1123) + "px" } }, props.children);
  }
  function SheetFooter(props) {
    var ar = isAr(props.lang);
    return h("div", { className: "nw-sheet__foot" },
      h("span", { dir: "ltr" }, CONTACT.site), h("span", { dir: "ltr" }, CONTACT.email), h("span", null, ar ? CONTACT.cityAr : CONTACT.city),
      props.page ? h("span", { dir: "ltr", style: { marginInlineStart: "auto" } }, props.page) : null);
  }

  function Letterhead(props) {
    var ar = isAr(props.lang), light = props.paper === "light";
    var body = props.body || [];
    return h(Sheet, { lang: props.lang, paper: props.paper },
      light ? null : h(Pattern, { variant: "orbits", width: 794, height: 1123, origin: { x: ar ? 60 : 734, y: 1063 }, step: 70, rings: 7, seed: 4 }),
      h("div", { className: "nw-board__inner", style: { padding: "64px 72px 48px" } },
        h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
          h(Logo, { size: 30, lang: props.lang, color: light ? "black" : "white", discColor: light ? "gold" : undefined }),
          h("span", { className: "nw-eyebrow nw-sheet__muted", style: { fontFamily: "var(--font-sans)" }, dir: "ltr" }, props.docRef || "")),
        h("hr", { className: "nw-rule nw-rule--gold", style: { width: "48px", margin: "40px 0 32px" } }),
        h("div", { className: "nw-sheet__meta" },
          h("div", null, h("div", { className: "nw-sheet__label" }, ar ? "إلى" : "To"), (props.to || []).map(function (l, i) { return h("div", { key: i }, l); })),
          h("div", { style: { textAlign: ar ? "left" : "right" } }, h("div", { className: "nw-sheet__label" }, ar ? "التاريخ" : "Date"), h("div", null, props.date))),
        props.subject ? h("h1", { className: "nw-sheet__subject" }, props.subject) : null,
        h("div", { className: "nw-sheet__body" }, body.map(function (p, i) { return h("p", { key: i }, p); })),
        props.signName ? h("div", { className: "nw-sheet__sign" },
          h("div", { className: "nw-sheet__sign-name" }, props.signName),
          h("div", { className: "nw-sheet__label", style: { color: light ? "var(--gold-deep)" : "var(--gold)" } }, props.signRole)) : null,
        h(SheetFooter, { lang: props.lang })));
  }

  function Invoice(props) {
    var ar = isAr(props.lang), light = props.paper === "light", cur = props.currency || "USD";
    var items = props.items || [];
    var fmt = function (n) { return cur + " " + Number(n).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 }); };
    var sub = items.reduce(function (a, it) { return a + it.qty * it.price; }, 0);
    var paid = props.paid || 0;
    var L = ar ? { inv: "فاتورة", no: "رقم الفاتورة", date: "تاريخ الإصدار", due: "تاريخ الاستحقاق", bill: "إلى", desc: "الوصف", qty: "الكمية", price: "السعر", amount: "المبلغ", sub: "المجموع", paid: "المدفوع (دفعة مقدمة)", total: "المبلغ المستحق", terms: "الشروط" }
      : { inv: "Invoice", no: "Invoice no.", date: "Issued", due: "Due", bill: "Billed to", desc: "Description", qty: "Qty", price: "Price", amount: "Amount", sub: "Subtotal", paid: "Paid (deposit)", total: "Amount due", terms: "Terms" };
    return h(Sheet, { lang: props.lang, paper: props.paper },
      light ? null : h("div", { style: { position: "absolute", top: 0, left: 0, right: 0, height: "300px", WebkitMaskImage: "linear-gradient(#000 55%, transparent)", maskImage: "linear-gradient(#000 55%, transparent)" } }, h(Cosmos, { width: 794, height: 300, seed: 61, planet: false, bandAngle: -8, flares: 1, galaxy: { x: 400, y: 90, r: 80, angle: -20, tilt: 0.34 } })),
      h("div", { className: "nw-board__inner", style: { padding: "64px 72px 48px" } },
        h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" } },
          h(Logo, { size: 30, lang: props.lang, color: light ? "black" : "white", discColor: light ? "gold" : undefined }),
          h("div", { style: { textAlign: ar ? "left" : "right" } },
            h("div", { className: "nw-sheet__title" }, L.inv),
            h("div", { className: "nw-sheet__muted", dir: "ltr", style: { fontSize: "13px", marginTop: "6px" } }, props.number))),
        h("div", { className: "nw-sheet__meta", style: { marginTop: "72px" } },
          h("div", null, h("div", { className: "nw-sheet__label" }, L.bill), (props.client || []).map(function (l, i) { return h("div", { key: i }, l); })),
          h("div", { style: { display: "grid", gridTemplateColumns: "auto auto", gap: "6px 24px", textAlign: ar ? "left" : "right" } },
            h("span", { className: "nw-sheet__label" }, L.date), h("span", null, props.date),
            h("span", { className: "nw-sheet__label" }, L.due), h("span", null, props.due))),
        h("table", { className: "nw-table" },
          h("thead", null, h("tr", null, h("th", null, L.desc), h("th", { className: "num" }, L.qty), h("th", { className: "num" }, L.price), h("th", { className: "num" }, L.amount))),
          h("tbody", null, items.map(function (it, i) {
            return h("tr", { key: i }, h("td", null, h("div", { className: "nw-table__item" }, it.desc), it.note ? h("div", { className: "nw-sheet__muted", style: { fontSize: "12px", marginTop: "2px" } }, it.note) : null),
              h("td", { className: "num" }, it.qty), h("td", { className: "num", dir: "ltr" }, fmt(it.price)), h("td", { className: "num", dir: "ltr" }, fmt(it.qty * it.price)));
          }))),
        h("div", { className: "nw-totals" },
          h("span", null, L.sub), h("span", { dir: "ltr" }, fmt(sub)),
          paid ? h("span", null, L.paid) : null, paid ? h("span", { dir: "ltr" }, "− " + fmt(paid)) : null,
          h("span", { className: "nw-totals__big" }, L.total), h("span", { className: "nw-totals__big nw-totals__gold", dir: "ltr" }, fmt(sub - paid))),
        props.terms ? h("div", { className: "nw-sheet__terms" }, h("div", { className: "nw-sheet__label" }, L.terms), props.terms.map(function (t, i) { return h("div", { key: i }, t); })) : null,
        h(SheetFooter, { lang: props.lang })));
  }

  // ---------- Envelope (DL 220 × 110 mm at 4px/mm = 880 × 440) ----------
  function Envelope(props) {
    var ar = isAr(props.lang);
    if (props.side === "back") {
      return h(Board, { w: 880, h: 440 },
        h(Cosmos, { width: 880, height: 440, seed: 71, planet: false, bandAngle: -12, galaxy: { x: 440, y: 150, r: 220, angle: -12, tilt: 0.26 } }),
        h("svg", { className: "nw-env__flap", viewBox: "0 0 880 440", width: 880, height: 440, style: { position: "absolute", inset: 0 } }, h("path", { d: "M0 0L440 190L880 0", fill: "none" })),
        h("div", { className: "nw-board__inner", style: { alignItems: "center", justifyContent: "flex-end", paddingBottom: "56px", gap: "14px" } },
          h(Mark, { size: 46 }), h("span", { className: "nw-eyebrow", style: { fontSize: ar ? "14px" : "11px" } }, tr(BRAND.tagline, props.lang))));
    }
    return h(Board, { w: 880, h: 440, lang: props.lang },
      h(Pattern, { variant: "dust", width: 880, height: 440, size: 22, seed: 8 }),
      h("div", { className: "nw-board__inner", style: { padding: "48px 56px" } },
        h("div", { style: { display: "flex", flexDirection: "column", gap: "14px", fontSize: "12px", lineHeight: 1.6, color: "var(--ink-muted)" } },
          h(Logo, { size: 28, lang: props.lang }),
          h("span", { dir: "ltr" }, CONTACT.site + " · " + CONTACT.email), h("span", null, ar ? CONTACT.cityAr : CONTACT.city)),
        h("div", { style: { marginTop: "auto", alignSelf: ar ? "flex-start" : "flex-end", width: "360px", borderTop: "1px solid var(--gold-deep)", paddingTop: "18px", fontSize: "17px", lineHeight: 1.6 } },
          (props.to || []).map(function (l, i) { return h("div", { key: i, style: i === 0 ? { fontFamily: ar ? "var(--font-arabic)" : "var(--font-display)", fontSize: "24px" } : { color: "var(--ink-soft)" } }, l); }))));
  }

  // ---------- Presentation folder: outside spread (back | front), two A4 panels ----------
  function Folder(props) {
    var ar = isAr(props.lang);
    var back = h("div", { key: "b", style: { position: "relative", width: "794px", height: "1123px", overflow: "hidden", borderInlineEnd: "1px dashed var(--line)" } },
      h(Pattern, { variant: "hexgrid", width: 794, height: 1123, size: 44, seed: 12, focus: { col: 3, row: 9 } }),
      h("div", { className: "nw-board__inner", style: { padding: "72px", justifyContent: "flex-end", gap: "12px", fontSize: "14px", lineHeight: 1.7, color: "var(--ink-soft)" } },
        h(Logo, { size: 32, lang: props.lang }),
        h("span", { dir: "ltr" }, CONTACT.site), h("span", { dir: "ltr" }, CONTACT.email), h("span", null, ar ? CONTACT.cityAr : CONTACT.city)));
    var front = h("div", { key: "f", style: { position: "relative", width: "794px", height: "1123px", overflow: "hidden" } },
      h(Cosmos, { width: 794, height: 1123, seed: 77, hex: true, bandAngle: -55, planet: { x: 397, y: 470, r: 170, ring: true, ringAngle: -16 }, moonAngle: 220,
        planets: [{ x: 660, y: 140, r: 18, tone: "gold" }], galaxy: { x: 170, y: 170, r: 120, angle: -30, tilt: 0.34 }, shootingStar: { x: 560, y: 860, angle: 30 } }),
      h("div", { className: "nw-board__inner", style: { padding: "80px 72px", alignItems: "center", textAlign: "center" } },
        h(Logo, { size: 40, lang: props.lang }),
        h("div", { style: { marginTop: "auto", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" } },
          h("h2", { className: "nw-hl", style: { fontSize: ar ? "56px" : "54px", lineHeight: ar ? 1.35 : 1.05 } }, withEmphasis(props.headline || tr(BRAND.taglineEm, props.lang))),
          h("span", { className: "nw-eyebrow", style: { fontSize: ar ? "17px" : "12px" } }, props.eyebrow || tr(BRAND.line, props.lang)))));
    return h("div", { className: cx("nw-board", ar && "nw-ar"), dir: "ltr", style: { width: "1588px", height: "1123px", display: "flex" } }, ar ? [front, back] : [back, front]);
  }

  // ---------- EmailSignature: table + inline styles so it survives email clients ----------
  function EmailSignature(props) {
    var serif = "Georgia, 'Times New Roman', serif", sans = "Arial, Helvetica, sans-serif";
    var lines = props.contact || [];
    return h("table", { className: "nw-sig", cellPadding: 0, cellSpacing: 0, role: "presentation", style: { borderCollapse: "collapse", background: "#0a0a0a", width: "520px" } },
      h("tbody", null, h("tr", null,
        h("td", { style: { padding: "24px", verticalAlign: "top", width: "64px" } },
          props.logoSrc ? h("img", { src: props.logoSrc, width: 56, height: 56, alt: "NAWA", style: { display: "block", border: 0 } })
            : h(Mark, { size: 56, color: "white" })),
        h("td", { style: { padding: "24px 24px 24px 0", verticalAlign: "top", borderLeft: "1px solid #2a2a2a", paddingLeft: "24px" } },
          h("div", { style: { fontFamily: serif, fontSize: "20px", lineHeight: "26px", color: "#ffffff" } }, props.name),
          h("div", { style: { fontFamily: sans, fontSize: "10px", lineHeight: "16px", letterSpacing: "3px", textTransform: "uppercase", color: "#c5a463", marginTop: "4px" } }, props.role),
          h("div", { style: { fontFamily: sans, fontSize: "12px", lineHeight: "20px", color: "#d6d6d6", marginTop: "12px" } },
            lines.map(function (l, i) { return h("div", { key: i }, l); })),
          h("div", { style: { fontFamily: sans, fontSize: "10px", lineHeight: "16px", letterSpacing: "3px", color: "#8f8f8f", marginTop: "12px", textTransform: "uppercase" } }, props.tagline || BRAND.tagline.en)
        ))));
  }

  // ======================================================================
  // v1.1 additions (Legal Tech) — patterns from the November 2026 portfolio and the live site
  // ======================================================================

  // ---------- Tag: pill labels for case and project metadata ----------
  // tone: "accent" (the category, gold, one per group) · "neutral" (status, ownership) · "draft" (sample content, dashed).
  function Tag(props) {
    var ar = isAr(props.lang), tone = props.tone || "neutral";
    return h("span", { className: cx("nw-tag", "nw-tag--" + tone, ar && "nw-ar", props.className) },
      tone === "draft" ? h("span", { className: "nw-tag__dot", "aria-hidden": "true" }) : null, props.children);
  }
  // A row of tags: the first is the category (accent) unless tones are given. Keep it to three.
  function Tags(props) {
    var items = props.items || [];
    return h("ul", { className: cx("nw-tags", props.className), dir: isAr(props.lang) ? "rtl" : undefined, "aria-label": props.label },
      items.map(function (t, i) {
        var it = typeof t === "string" ? { label: t } : t;
        return h("li", { key: i }, h(Tag, { tone: it.tone || (i === 0 ? "accent" : "neutral"), lang: props.lang }, it.label));
      }));
  }

  // ---------- NumberedList: 01 · bold lead · text, on hairlines ----------
  // items: [{ lead?, text }] or strings. Use for rules, positions, guardrails, honest limits.
  function NumberedList(props) {
    var ar = isAr(props.lang), items = props.items || [], start = props.start || 1;
    return h("ol", { className: cx("nw-nlist", props.size === "sm" && "nw-nlist--sm", ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined },
      items.map(function (t, i) {
        var it = typeof t === "string" ? { text: t } : t;
        return h("li", { key: i, className: "nw-nlist__item" },
          h("span", { className: "nw-nlist__idx", dir: "ltr", "aria-hidden": "true" }, pad2(start + i)),
          h("p", { className: "nw-nlist__text" }, it.lead ? [h("b", { key: "b" }, it.lead), " "] : null, it.text));
      }));
  }

  // ---------- Steps: a path of numbered orbits ----------
  // items: [{ title, text?, decides?: true (gold core: a person decides here), current?: true }]
  // layout "full" (Process page: Playfair titles) or "compact" (agent pipelines: uppercase labels, centred). Stacks on narrow screens.
  function Steps(props) {
    var ar = isAr(props.lang), items = props.items || [], compact = props.layout === "compact";
    var list = h("ol", { className: cx("nw-steps", compact && "nw-steps--compact"), style: { "--cols": props.columns || items.length } },
      items.map(function (it, i) {
        return h("li", { key: i, className: cx("nw-step", it.decides && "nw-step--decide", it.current && "nw-step--current") },
          h("span", { className: "nw-step__orb", "aria-hidden": "true" }, h("span", { className: "nw-step__n", dir: "ltr" }, i + 1)),
          h("h3", { className: "nw-step__title" }, it.title, it.decides ? h("span", { className: "nw-visually-hidden" }, ar ? " (قرار بشري)" : " (a person decides)") : null),
          it.text ? h("p", { className: "nw-step__text" }, it.text) : null);
      }));
    var legend = props.legend ? h("div", { className: "nw-steps__legend" },
      h("span", null, h("i", { className: "g", "aria-hidden": "true" }), ar ? "شخص يقرّر" : "A person decides"),
      h("span", null, h("i", { "aria-hidden": "true" }), ar ? "وكيل أو برنامج ينفّذ" : "An agent or program acts")) : null;
    return h("div", { className: cx("nw-steps-wrap", ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined }, list, legend);
  }

  // ---------- BrowserFrame: a screen of delivered work, in a quiet window ----------
  // Pass src (an image) or children (a live preview). url shows in the bar; caption sits under the frame.
  function BrowserFrame(props) {
    var ar = isAr(props.lang), phone = props.device === "phone";
    var ratio = props.ratio || (phone ? "9 / 19" : "16 / 10");
    var screen = props.src
      ? h("img", { className: "nw-browser__screen", src: props.src, alt: props.alt || "", style: { "--ratio": ratio } })
      : h("div", { className: "nw-browser__screen", style: { "--ratio": ratio } }, props.children);
    return h("figure", { className: cx("nw-browser", phone && "nw-browser--phone", ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined, style: props.style },
      h("div", { className: "nw-browser__win" },
        phone ? null : h("div", { className: "nw-browser__bar", dir: "ltr" },
          h("span", { className: "nw-browser__dots", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
          props.url ? h("span", { className: "nw-browser__url" }, props.url) : null),
        screen),
      props.caption ? h("figcaption", { className: "nw-browser__cap" }, props.caption) : null);
  }

  // ---------- CaseBrief: Context · Challenge · Solution (or any labelled notes) ----------
  // items: [{ label, text }]. layout "stack" (beside a screen) or "columns" (full width, hairline dividers).
  function CaseBrief(props) {
    var ar = isAr(props.lang), items = props.items || [], cols = props.layout === "columns";
    return h("dl", { className: cx("nw-brief", cols && "nw-brief--columns", ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined, style: cols ? { "--cols": items.length } : undefined },
      items.map(function (it, i) {
        return h("div", { key: i, className: "nw-brief__row" }, h("dt", null, it.label), h("dd", null, it.text));
      }));
  }

  // ---------- PersonCard: a name behind every system ----------
  // The avatar is the logo hexagon with initials on a gold disc (or a photo). One gold disc per card.
  function PersonCard(props) {
    var ar = isAr(props.lang);
    // initials: first and last word, skipping the Arabic article "Al-"/"El-" (Hussien Al-Taei -> HT)
    var words = (props.name || "").split(/\s+/).filter(Boolean).map(function (w) { return w.replace(/^(al|el)-/i, ""); });
    var ini = props.initials || (words.length > 1 ? [words[0], words[words.length - 1]] : words).map(function (w) { return w.charAt(0); }).join("").toUpperCase();
    return h("article", { className: cx("nw-person", ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined },
      h("div", { className: "nw-person__hex", "aria-hidden": "true" },
        h("svg", { viewBox: "0 0 " + MARK.w + " " + MARK.h, preserveAspectRatio: "xMidYMid meet" }, h("path", { d: MARK.d })),
        props.photo ? h("img", { className: "nw-person__photo", src: props.photo, alt: "" }) : h("span", { className: "nw-person__ini", dir: "ltr" }, ini)),
      h("div", { className: "nw-person__body" },
        props.role ? h("span", { className: "nw-person__role" }, props.role) : null,
        h("h3", { className: "nw-person__name" }, props.name),
        props.children ? h("p", { className: "nw-person__bio" }, props.children) : null,
        props.note ? h("p", { className: "nw-person__note" }, props.note) : null));
  }

  // ---------- Contents: table of contents for decks, portfolios and long documents ----------
  // items: [{ title, page?, href? }]
  function Contents(props) {
    var ar = isAr(props.lang), items = props.items || [];
    return h("ol", { className: cx("nw-toc", ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined },
      items.map(function (it, i) {
        var kids = [h("span", { key: "i", className: "nw-toc__idx", dir: "ltr", "aria-hidden": "true" }, pad2(i + 1)),
          h("span", { key: "t", className: "nw-toc__title" }, it.title),
          it.page != null ? h("span", { key: "p", className: "nw-toc__page", dir: "ltr" }, typeof it.page === "number" ? pad2(it.page) : it.page) : h("span", { key: "p" })];
        return h("li", { key: i }, it.href ? h("a", { className: "nw-toc__row", href: it.href }, kids) : h("div", { className: "nw-toc__row" }, kids));
      }));
  }

  // ---------- Callout: honest limits and the professional line ----------
  // variant "limit" (gold rule, "Where it falls short"): what a system does not do, stated early.
  // variant "legal" (grey rule): the professional line every page carries. With no text it uses the standard wording.
  function Callout(props) {
    var ar = isAr(props.lang), v = props.variant || "limit";
    var label = props.label != null ? props.label : (v === "legal" ? (ar ? "سطر مهني" : "Professional line") : (ar ? "أين يقصّر" : "Where it falls short"));
    var text = props.children || (v === "legal" ? tr(BRAND.professional, props.lang) : null);
    return h("aside", { className: cx("nw-callout", "nw-callout--" + v, ar && "nw-ar", props.className), dir: ar ? "rtl" : undefined, "aria-label": label || undefined },
      label ? h("span", { className: "nw-callout__label" }, label) : null,
      text ? h("p", { className: "nw-callout__text" }, text) : null,
      props.items ? h("ul", { className: "nw-callout__list" }, props.items.map(function (t, i) { return h("li", { key: i }, t); })) : null);
  }

  window.NAWA = {
    Logo: Logo, Mark: Mark, Button: Button, SectionHeader: SectionHeader, Card: Card, Stat: Stat,
    TextField: TextField, Navbar: Navbar, Hero: Hero, Cosmos: Cosmos, Pattern: Pattern, InstagramPost: InstagramPost, InstagramCarousel: InstagramCarousel, InstagramStory: InstagramStory, HighlightCover: HighlightCover, FacebookCover: FacebookCover, Icon: Icon,
    LinkedInBanner: LinkedInBanner, BusinessCard: BusinessCard, ProposalCover: ProposalCover, Slide: Slide, Letterhead: Letterhead, Invoice: Invoice, Envelope: Envelope, Folder: Folder, EmailSignature: EmailSignature,
    Tag: Tag, Tags: Tags, NumberedList: NumberedList, Steps: Steps, BrowserFrame: BrowserFrame, CaseBrief: CaseBrief, PersonCard: PersonCard, Contents: Contents, Callout: Callout
  };
})();
