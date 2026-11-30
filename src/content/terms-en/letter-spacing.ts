import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "letter-spacing",
  tagline: "Widening or tightening the space between all letters evenly",
  summary:
    "Adding or removing horizontal space between letters evenly across a whole text. Butterick's Practical Typography says \"Letterspacing (also known as character spacing or tracking) is the adjustment of the horizontal white space between the letters in a block of text\", and writes that unlike kerning, which works only on designated pairs, \"letterspacing affects every pair.\" CSS letter-spacing \"sets the spacing between text characters. This value is added to the natural spacing between characters while rendering the text\" — positive values spread characters apart and negative values bring them closer (MDN). CSS-Tricks also stresses that the value doesn't change the default spacing but is added on top of it.",
  table: {
    head: ["Source", "Value", "Where"],
    rows: [
      ["Butterick", "5–12% for caps and small caps (CSS 0.05em–0.12em)", "Usually not for lowercase body text — add a little for text smaller than 9pt, and sometimes tighten large headings"],
      ["USWDS tokens", "-0.03 · -0.02 · -0.01em · auto · 0.025 · 0.1 · 0.15em", "6 steps + default"],
      ["Apple HIG", "The system font adjusts tracking automatically at each size", "In mockups you may need to set it yourself"],
    ],
  },
  usage: [
    "Widen it slightly for short all-caps labels and button text (Butterick 5–12%).",
    "Butterick: if you've spread letters far enough that another letter would fit between them, it's too much.",
    "CSS-Tricks: with font-relative units like em and rem, letter spacing changes along with the font size.",
    "MDN: in languages where letters connect, like Arabic script, letter spacing can make the letters look broken apart.",
  ],
  confusables: [
    { slug: "kerning", diff: "Kerning tightens or widens only specific letter pairs set in the font (AV, To), while letter spacing adds the same amount to every pair of letters (Butterick). IxDF writes of \"Letter and Line Spacing\" that \"These also go by the names of kerning and leading, respectively.\", so the two are often mixed up." },
    { slug: "line-height", diff: "Letter spacing is between letters (horizontal), and line height is between lines (vertical)." },
    { slug: "all-caps", diff: "All caps turns letters into capitals, and letter spacing is a value that widens the space between letters — Butterick says to always add letterspacing to capitals." },
  ],
  wrong: [
    { text: "AV looks too far apart, so reduce the letter spacing", slug: "kerning", why: "Letter spacing tightens the space between every letter, crowding everything else too. A gap in a specific pair is kerning (font-kerning)." },
    { text: "Letter spacing 2px", why: "px stays the same when the font size changes, so the ratio breaks (CSS-Tricks: font-relative units recommended). Say something like 0.1em." },
  ],
  anatomy: {
    markup: ["letter-spacing: 0.05em; — a value added to the natural spacing, negative values allowed (MDN). The default is normal."],
    aria: ["MDN: very large positive values make letters look disconnected, and very large negative values make letters overlap so words can't be recognized — font widths differ, so check case by case."],
    keyboard: ["It's text spacing, so keyboard behavior doesn't change."],
  },
};

export default term;
