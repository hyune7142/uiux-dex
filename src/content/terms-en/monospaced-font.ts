import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "monospaced-font",
  tagline: "A font where every character is the same width",
  summary:
    "A font in which every character is the same width. Butterick's Practical Typography gives Courier, Menlo and Consolas as examples of \"monospaced fonts, so named because every character is the same width\", and says \"When the characters vary in width, the font is called proportional.\" IxDF also writes \"A typeface that displays all characters with the same width is known as Monospace.\" The CSS generic family name monospace picks a font where \"All glyphs have the same fixed width\" (MDN). Butterick says there's no reason to use a monospaced font for ordinary body text, and that the tabular figures in a proportional font are enough for lining up columns of numbers.",
  usage: [
    "Places where character positions need to line up vertically, like code, terminal output and key names (this dictionary's note).",
    "Butterick: don't use it for ordinary body text — use a proportional font.",
    "MDN: if font-family is just monospace and you don't set a font size, the browser uses the user's monospace font-size setting (often smaller than other text).",
  ],
  confusables: [
    { slug: "tabular-numbers", diff: "Tabular numbers are a style within a regular font where only the digits have equal width, and a monospaced font has every character at the same width. Tabular numbers are enough for lining up columns of numbers (Butterick)." },
    { slug: "serif-sans-serif", diff: "Serif vs. sans serif is about stroke endings, and monospaced is about character width, so they're different axes (this dictionary's note)." },
  ],
  wrong: [
    { text: "Make the whole table a monospaced font so the numbers line up", slug: "tabular-numbers", why: "The letters change too, and the table looks unfamiliar. To line up only the digits, use tabular numbers (tabular-nums)." },
  ],
  anatomy: {
    markup: ["font-family: ui-monospace, monospace on <code>, <pre> and <kbd> elements (MDN generic family names)."],
    aria: ["Keep code as text, not images, so screen readers can read it (this dictionary's note)."],
    keyboard: ["It's a font, so keyboard behavior doesn't change."],
  },
};

export default term;
