import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "text-wrap-balance",
  tagline: "Breaking lines so each line has a similar number of characters",
  summary:
    "Choosing where text that runs over several lines breaks, so lines are even in length or the last line isn't left with a single word. The balance value of the CSS text-wrap property wraps text in the way that \"best balances the number of characters on each line\", improving layout and legibility, but because counting and balancing characters is computationally expensive, it only works on blocks of text up to a set number of lines (6 or fewer in Chromium, 10 or fewer in Firefox) (MDN). pretty is the same as wrap but uses a slower algorithm that favors layout over speed; it's meant for body text, for when you want fewer orphans (MDN). Chrome's docs say an old typesetting technique — breaking headline lines by hand to balance them — has come to CSS, and explain that words left alone — a widow when alone at the top of a block of text, an orphan when alone at the end — interrupt scanning.",
  kinds: {
    parent: "text-wrap values (MDN)",
    children: [
      { name: "wrap (default)", note: "Breaks lines at suitable places to minimize overflow" },
      { name: "balance", note: "Evens out the number of characters per line — headings and short text (up to 6–10 lines)" },
      { name: "pretty", note: "Slower but better layout — body text, fewer orphans" },
      { name: "nowrap", note: "Doesn't break lines" },
    ],
  },
  usage: [
    "Apply balance to short text that runs to two or three lines, like headings and quotes (Chrome docs: headline wrapping examples). But Chrome's docs warn that for headings inside boxes with borders or shadows, like cards, balance shortens the lines and actually creates imbalance inside the box.",
    "For long body text, use pretty instead of balance — balance has a line limit (MDN).",
    "Korean breaks lines between any characters by default, so using it with word-break: keep-all cuts fewer words (this dictionary's note — this site uses keep-all too).",
  ],
  confusables: [
    { slug: "line-length", diff: "Line length is the maximum width of a line (the box width), and balanced wrapping evens out where lines break within that width — Chrome's docs example also applies balance to a max-inline-size: 50ch box." },
  ],
  wrong: [
    { text: "text-wrap: balance on all the long body text", why: "MDN: balance is computationally expensive, so it only works up to a few lines (6 in Chromium). Use pretty for body text." },
    { text: "Break the heading lines by hand with <br>", why: "When screen width or font size changes, it breaks in the wrong place — Chrome docs: the browser knows the font size, language and area, so it can balance the lines." },
  ],
  anatomy: {
    markup: ["h1, h2 { text-wrap: balance; } p { text-wrap: pretty; } — text-wrap is shorthand for text-wrap-mode and text-wrap-style (MDN)."],
    aria: ["Only where lines break changes; the content and reading order stay the same (this dictionary's note)."],
    keyboard: ["It's a layout rule, so keyboard behavior doesn't change."],
  },
};

export default term;
