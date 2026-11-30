import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "drop-cap",
  tagline: "The first letter of a paragraph enlarged to span several lines",
  summary:
    "A decoration that enlarges the first letter of a paragraph so it sinks down across several lines. MDN says the initial-letter property \"sets the size and sink for dropped, raised, and sunken initial letters\", and that it applies to things like the ::first-letter pseudo-element. CSS-Tricks says the property sets \"the number of lines the letter occupies\", gives the example of news sites making the first letter of the first paragraph larger, and shows Drop Cap, Raised Cap and Block Cap. MDN marks it as a feature that doesn't yet work in some major browsers (not Baseline).",
  kinds: {
    parent: "First-letter styles (CSS-Tricks)",
    children: [
      { name: "Drop Cap", note: "Sinks down across several lines — the most familiar use" },
      { name: "Raised Cap", note: "Stands on the first line's baseline and rises above it" },
      { name: "Block Cap", note: "CSS-Tricks only says it harks back to old fairy tales — there's an example image" },
    ],
  },
  usage: [
    "Use it on the first paragraph of magazines and long reads (CSS-Tricks: the first paragraph on news sites).",
    "In Korean, the first letter is a whole syllable block, so it may not look as natural as in Latin script — the sources above don't cover Hangul (this dictionary's note).",
    "Wrap it in @supports so unsupported browsers just show a normal first letter (this dictionary's note — MDN: not Baseline).",
  ],
  confusables: [
    { slug: "line-height", diff: "A drop cap's size is set by how many lines it spans (CSS-Tricks) — if the line height changes, the same '3-line' drop cap gets bigger too. Line height is the height between those lines itself (this dictionary's note)." },
  ],
  wrong: [
    { text: "Just make the first letter font-size 64px", why: "The letter rises above the first line and the line spacing widens — to sink it across several lines, ask for initial-letter (number of lines) (CSS-Tricks)." },
  ],
  anatomy: {
    markup: ["p::first-letter { initial-letter: 3; } — the number = lines to span; a second number sets how far it sinks (MDN, CSS-Tricks)."],
    aria: ["If you decorate the first letter by putting it in its own <span>, screen readers may read the word in pieces — with ::first-letter the text stays as is (this dictionary's note)."],
    keyboard: ["It's decoration, so keyboard behavior doesn't change."],
  },
};

export default term;
