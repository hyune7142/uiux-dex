import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "kerning",
  tagline: "Adjusting the space only between specific letter pairs, like A and V",
  summary:
    "Adjusting the spacing only between specific pairs of letters (e.g. A and V, T and o). Butterick's Practical Typography calls it \"the adjustment of specific pairs of letters to improve spacing and fit\" and writes \"It’s distinct from letterspacing, which affects all pairs.\" Most fonts contain hundreds to thousands of kerning pairs put in by the designer, so the built-in kerning is usually enough, and it says \"Always use kerning.\" MDN says font-kerning \"sets the use of the kerning information stored in a font\", and explains that a well-kerned font reduces the space in certain letter combinations to make spacing even and text easier to read.",
  kinds: {
    parent: "font-kerning values (MDN)",
    children: [
      { name: "auto (default)", note: "The browser decides — some browsers turn it off because it can hurt readability on small text" },
      { name: "normal", note: "Always apply the font's kerning information" },
      { name: "none", note: "Turn off the font's kerning information" },
    ],
  },
  usage: [
    "When text is large, like logos and big headings, gaps between pairs are easy to see — check that kerning is on for large Latin-script headings (this dictionary's note).",
    "Butterick: kerning each pair by hand is the job of professional typesetters; otherwise the font's built-in kerning is enough. In CSS, turn on the OpenType feature kern.",
    "Kerning only works if the font has pair information (MDN: the kerning information stored in a font).",
  ],
  confusables: [
    { slug: "letter-spacing", diff: "Letter spacing adds the same amount between all letters, while kerning adjusts only the specific pairs the font defines (Butterick). IxDF writes of \"Letter and Line Spacing\" that \"These also go by the names of kerning and leading, respectively.\", so the terms get mixed up — tell AI what you actually want." },
  ],
  wrong: [
    { text: "Kern the heading with letter-spacing -0.05em", slug: "letter-spacing", why: "letter-spacing tightens the space between all letters, so pairs that are already tight end up touching. To adjust only the pairs, use kerning." },
  ],
  anatomy: {
    markup: ["font-kerning: normal; or font-feature-settings: \"kern\" 1; — Butterick points to text-rendering: optimizeLegibility and the OpenType kern feature."],
    aria: ["MDN: applying kerning to small text can hurt readability, so some browsers turn it off under auto."],
    keyboard: ["It's letter spacing, so keyboard behavior doesn't change."],
  },
};

export default term;
