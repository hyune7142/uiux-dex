import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "icon-stroke-weight",
  tagline: "Keep icon line thickness consistent, and match it to the text beside it",
  summary:
    "The thickness of an icon's lines, and matching it across all icons and with the text next to them. Apple's HIG says to \"use the same stroke weight in every icon\" and, \"In general, match the weights of interface icons and adjacent text\", and says the nine weights of SF Symbols (ultralight to black) pair with the weights of the San Francisco system font so you can match icons precisely to adjacent text. Material 3 says \"Weight defines the symbol's stroke weight\", ranging from thin (100) to bold (700), says not to use the thinnest weight at the standard 24dp size — at least 200 — and says not to mix different weights. Atlassian's icons use a 1.5px stroke weight.",
  table: {
    head: ["Source", "Weight", "Rule"],
    rows: [
      ["Apple HIG (SF Symbols)", "9 weights, ultralight to black", "Paired with system font weights — match the adjacent text"],
      ["Material 3 (Material Symbols)", "100 to 700", "At least 200 at 24dp, don't mix"],
      ["Atlassian", "1.5px", "Rounded corners + sharp inner corners"],
    ],
  },
  usage: [
    "Keep the icons on one screen at the same weight (Apple, Material 3: don't mix).",
    "When an icon sits next to text, match their weights — Apple: make them different only when you want to emphasize either the icon or the text.",
    "Material 3 outlined icons: you can adjust the stroke weight to match the text weight or to deliberately contrast with it.",
  ],
  confusables: [
    { slug: "font-weight", diff: "Font weight is the thickness of letter strokes, and icon stroke weight is the thickness of icon lines — Apple says to match them (SF Symbols weights = SF font weights), and Material 3 says you can adjust the stroke of outlined icons to match the text weight (complement) or to deliberately contrast with it (contrast)." },
    { slug: "outlined-filled-icons", diff: "Stroke weight is the thickness of the line; outlined vs. filled is whether the inside is filled." },
    { slug: "border", diff: "A border is a line around a surface, and icon stroke weight is about the lines that draw an icon — Fluent handles both with stroke-thickness tokens (this dictionary's note)." },
    { slug: "icon", diff: "An icon is what the stroke-weight rule applies to (the pictorial symbol itself), and icon stroke weight is one rule for keeping line thickness consistent." },
  ],
  wrong: [
    { text: "Just pick the ones you like from several icon sets", why: "Stroke weights and shapes differ, so they look mismatched (Apple, Material 3: same weight, don't mix)." },
  ],
  anatomy: {
    markup: ["For SVG icons use stroke-width; for variable icon fonts use font-variation-settings: \"wght\" 400 (the Material 3 Weight axis) — vector-effect: non-scaling-stroke is sometimes used so the stroke doesn't thicken in proportion when the icon is scaled up (this dictionary's note)."],
    aria: ["Material 3: don't use the thinnest weight on 24dp icons (at least 200) — lines that are too thin are hard to make out."],
    keyboard: ["It's the shape of an icon, so keyboard behavior doesn't change."],
  },
};

export default term;
