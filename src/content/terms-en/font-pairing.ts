import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "font-pairing",
  tagline: "Pairing up to two fonts, one for headings and one for body text",
  summary:
    "How to use different fonts together on one screen (document). Butterick's Practical Typography says \"Mixing fonts is never a requirement—it’s an option\" and that the size, weight and italics of one font are enough on their own, and writes \"Most documents can tolerate a second font. Few can tolerate a third. Almost none can tolerate four or more.\" IxDF also recommends to \"stick to two typefaces, preferably different-enough-looking ones\", using one for headings and one for body text in an interface. Sources differ on how to pair — see the table below.",
  table: {
    head: ["Aspect", "Butterick", "IxDF"],
    rows: [
      ["How many", "A second is usually fine; a third only rarely", "Up to two typefaces (one for headings, one for body)"],
      ["How to pair", "Any two fonts that are noticeably different — \"If you’ve heard that you can only mix a serif font with a sans serif font, it’s not true\"; a low-contrast pair can sometimes work better", "Try pairing a serif with a sans serif"],
      ["Tips", "Give each font a consistent role, don't mix within a paragraph, pair fonts by the same designer", "An eye-catching typeface for headings, a simple one for long text — or a single family with many weights and styles"],
    ],
  },
  usage: [
    "Split roles like headings and body so each font always appears in the same place (Butterick).",
    "If one font is enough, don't mix — build hierarchy with size and weight differences (Butterick, IxDF).",
  ],
  confusables: [
    { slug: "serif-sans-serif", diff: "Serif and sans serif are kinds of typeface, and font pairing is how to use two typefaces together — IxDF recommends pairing the two, while Butterick says you don't have to." },
  ],
  wrong: [
    { text: "Use a different font in every section for personality", why: "Butterick: a third font only rarely, and four or more almost never. IxDF also says mixing too many looks messy and unprofessional." },
  ],
  anatomy: {
    markup: ["Keep fonts as role variables: --font-heading, --font-body (this dictionary's note) — every extra web font is another file to download (web.dev on web font performance)."],
    aria: ["Decorative fonts can hurt legibility, so use them only for short headings (this dictionary's note — NN/g: oddly shaped typefaces are less legible)."],
    keyboard: ["It's a font, so keyboard behavior doesn't change."],
  },
};

export default term;
