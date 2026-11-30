import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "tabular-numbers",
  tagline: "Every digit is the same width, so numbers don't shift",
  summary:
    "A digit style in which every digit (0–9) has the same width. GOV.UK calls it \"an alternative style where each digit is given equal width\", and writes that it makes numbers that are compared with each other (figures in tables, reference numbers) easier to read, and that using it for changing numbers like counters stops the digits from moving sideways. Material 3 says \"Use tabular figures (also known as monospaced numbers) rather than proportional digits in tables or places where values may change often, such as clocks\", so the layout doesn't shift when values change. In CSS you turn it on with font-variant-numeric: tabular-nums (MDN) — the font has to include this style.",
  kinds: {
    parent: "Digit width (MDN font-variant-numeric)",
    children: [
      { name: "Proportional numbers (proportional-nums)", note: "1 is narrow and 0 is wide — natural for numbers in running text" },
      { name: "Tabular numbers (tabular-nums)", note: "Every digit is the same width — tables, clocks, counters" },
    ],
  },
  usage: [
    "Numbers you line up to compare or that keep changing, like amount and quantity columns in tables, clocks and timers, count-ups and order numbers (GOV.UK, Material 3).",
    "Butterick: you don't need a monospaced font to line up columns of numbers — most proportional fonts include tabular figures.",
    "Tick numbers on a chart's vertical axis are right-aligned too — GSS 'Right align values on y-axis'. With tabular numbers, the digits line up.",
  ],
  confusables: [
    { slug: "monospaced-font", diff: "A monospaced font has the same width for every letter, symbol and digit, and tabular numbers are a style within a regular font where only the digits have equal width (Butterick: most proportional fonts include them)." },
    { slug: "count-up", diff: "A count-up is the motion of a number rising, and tabular numbers are the type setting that keeps the digit widths from wobbling while it happens — GOV.UK says to use tabular numbers for counters." },
  ],
  wrong: [
    { text: "Change the numbers to a monospaced font", slug: "monospaced-font", why: "The whole font changes, so only the numbers look different. Ask for the same font's tabular numbers (tabular-nums)." },
  ],
  anatomy: {
    markup: ["font-variant-numeric: tabular-nums; (or font-feature-settings: \"tnum\") — it only shows if the font has tabular figures (this dictionary's note). GOV.UK has the class govuk-!-font-tabular-numbers."],
    aria: ["Only the digit shapes change, so the value read out is the same. Don't make screen readers announce constantly changing numbers (timers) every time (this dictionary's note)."],
    keyboard: ["It's a glyph style, so keyboard behavior doesn't change."],
  },
};

export default term;
