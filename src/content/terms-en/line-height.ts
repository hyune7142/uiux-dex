import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "line-height",
  tagline: "The vertical space between lines",
  summary:
    "The vertical space between lines of text. Butterick's Practical Typography says \"Line spacing is the vertical distance between lines of text\", and writes that the traditional term is leading — from print shops putting strips of lead between lines of type. Material 3 says \"Line height is the space between each line of text and is directly connected to type size.\" CSS line-height sets the height of a line box, and \"It's commonly used to set the distance between lines of text\" (MDN). Sources give different recommended values — see the table below.",
  table: {
    head: ["Source", "Recommended value", "Notes"],
    rows: [
      ["Butterick", "120–145% of the point size", "Examples of 110% as too tight and 170% as too loose"],
      ["Material 3", "1.2× for large type (title, headline, display), about 1.5× for small body text (body, label)", "Too tight breaks the flow; too loose makes lines float apart"],
      ["MDN (accessibility)", "At least 1.5 for body text", "Helps people with low vision or dyslexia (see WCAG 2.2)"],
      ["USWDS tokens", "1 · 1.15 · 1.35 · 1.5 · 1.62 · 1.75", "1 for buttons and navigation, 1.62 for most long-form reading text"],
      ["web.dev example", "1.65 for 66ch text, 2 for a 45ch quote", "Shorter lines can take larger line height"],
    ],
  },
  usage: [
    "The larger the type, the smaller the line-height multiplier; the longer the body text, the larger (Material 3's 1.2 / 1.5).",
    "web.dev: short lines can take larger line height, but too much line height on long lines makes it hard to move your eye from the end of one line to the start of the next.",
    "Apple HIG: for wide columns and long passages, loose leading helps people keep their place; list rows with limited height can use tight leading, but avoid tight leading for three or more lines.",
  ],
  confusables: [
    { slug: "letter-spacing", diff: "Line height is between lines (vertical), and letter spacing is between letters (horizontal). IxDF groups them side by side as 'Letter and Line Spacing' and writes \"These also go by the names of kerning and leading, respectively.\"" },
    { slug: "line-length", diff: "Line length is how long one line is (horizontal), and line height is the height between lines (vertical). web.dev sets them together — 1.65 for 66ch, 2 for 45ch." },
    { slug: "text-style", diff: "A text style is a named bundle of size, weight and line height, and line height is one value within it." },
    { slug: "baseline-grid", diff: "A baseline grid / vertical rhythm sets line height and spacing to multiples of the same unit so every line of text on the screen sits on one grid, and line height is one of those values (GOV.UK: line heights are multiples of 5px)." },
    { slug: "drop-cap", diff: "A drop cap is a first-letter decoration sized by how many lines it spans — if the line height changes, the same 3-line drop cap gets bigger too (this dictionary's note)." },
  ],
  wrong: [
    { text: "Set the line spacing to 24px", why: "MDN and web.dev recommend unitless numbers — px stays the same when the font size changes, so it goes wrong in child elements (MDN: the inheritance problem)." },
    { text: "Widen the text spacing", slug: "letter-spacing", why: "'Text spacing' is understood as letter spacing (horizontal). If you want space between lines, say 'line height (line-height)'." },
  ],
  anatomy: {
    markup: ["line-height: 1.5 — a unitless number is multiplied by the element's own font size and, \"In most cases, this is the preferred way to set line-height\" (MDN). em values may produce unexpected results (MDN)."],
    aria: ["MDN: use at least 1.5 for body line height — it helps people with low vision or dyslexia, and unitless values scale proportionally when zoomed."],
    keyboard: ["It's text spacing, so keyboard behavior doesn't change."],
  },
};

export default term;
