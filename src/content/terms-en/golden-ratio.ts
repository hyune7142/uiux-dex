import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "golden-ratio",
  tagline: "A ratio of about 1 : 1.618",
  summary:
    "A ratio of about 1 : 1.618. IxDF calls the golden ratio \"a mathematical constant approximately equal to 1.618033987\" (symbolized by the Greek letter Phi, Φ), says it exists in nature, architecture, art and design, and that designers use it to create harmonious screen compositions — with examples like setting sidebar width, the spacing between blocks of text, and image sizes. Smashing Magazine calls it a proportion of 1.618 \"which holds between objects placed within some context\", and works through dividing a 960px layout into 593px of content and a 367px sidebar, while adding that \"a web design doesn’t need to be organized according to the Divine proportion\". A List Apart gives an example of building a scale of type sizes (a modular scale) by multiplying and dividing by 1.618.",
  usage: [
    "When splitting two areas, larger : smaller ≈ 1.618 (Smashing Magazine's 960px example: 593 : 367).",
    "Use 1.618 as a type scale ratio (A List Apart) — see the type scale entry.",
    "Smashing Magazine: even if it isn't the golden ratio, blocks that share the same ratio can look balanced — it isn't a rule you must follow.",
  ],
  confusables: [
    { slug: "type-scale", diff: "A type scale is a table of font-size steps, and the golden ratio is one candidate ratio (1.618) for building those steps (A List Apart's modular scale)." },
    { slug: "balance", diff: "Balance is the principle of spreading weight evenly, and the golden ratio is one specific ratio for dividing sizes. Smashing Magazine says that even without the golden ratio, using the same ratio throughout can look balanced." },
  ],
  wrong: [
    { text: "Make every size follow the golden ratio", why: "Even Smashing Magazine says a web design doesn't have to use the golden ratio. Say where you want it (a two-column ratio, type steps)." },
  ],
  anatomy: {
    markup: ["grid-template-columns: 1.618fr 1fr; or type steps --step-n = base × 1.618ⁿ (this dictionary's note)."],
    aria: ["It's a ratio, so it has no direct bearing on accessibility. Don't force two columns on narrow screens so the text gets too narrow (this dictionary's note)."],
    keyboard: ["It's a ratio, so keyboard behavior doesn't change."],
  },
};

export default term;
