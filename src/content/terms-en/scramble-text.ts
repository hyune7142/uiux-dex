import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "scramble-text",
  tagline: "Jumbled characters lock into the right letters one by one",
  summary:
    "An effect where random letters and symbols flicker and change rapidly in place of a headline, then settle into the real characters one at a time from the front. Like a code-breaking screen in a movie, it gives a technical feel of 'resolving'. It differs from the typing effect (characters added one by one) in that the number of characters is the same from the start — only the content is jumbled and then resolves. It is also used as decoration that scrambles a menu label once on hover.",
  usage: [
    "For short headlines in portfolios and tech products, or a single line such as numbers or code. Don't use it for long sentences — they can't be read until fully resolved.",
    "Finish within 0.5–1.5 seconds. If it repeats or keeps scrambling for more than 5 seconds, it needs a way to pause it (WCAG 2.2.2).",
    "Have screen readers read only the finished text, once, and show the finished text from the start when the reduce-motion setting is on.",
  ],
  confusables: [
    { slug: "typing-effect", diff: "In the typing effect, characters are written one at a time, growing from an empty space. In scramble text, all the characters are there from the start, and jumbled characters resolve into the right ones one by one." },
    { slug: "count-up", diff: "Count up raises a number in order from a smaller value. Scramble text changes random characters at random and then locks onto the answer — used on numbers, it feels like 'spinning slot reels'." },
  ],
  wrong: [
    { text: "Make the headline appear one character at a time", slug: "typing-effect", why: "You get the typing effect, written one character at a time into an empty space. If it's jumbled and then resolves, say 'scramble' or 'decoding effect'." },
    { text: "Add a glitch effect", why: "You get a 'glitch', where the screen tears and colors misalign. Characters that change randomly and then lock into place are scramble text." },
  ],
  anatomy: {
    markup: [
      "On each requestAnimationFrame, compute the progress p; the first p × (number of characters) positions get the real characters and the remaining positions are rewritten with random characters (textContent).",
      "To keep the text width from jittering, use a fixed-width font (font-variant-numeric: tabular-nums, monospace), or for Korean text swap Hangul positions only with other Hangul syllables.",
    ],
    aria: [
      "Changing characters get aria-hidden=\"true\" and the finished text goes in screen-reader text (sr-only) — so the random characters aren't read out.",
      "With prefers-reduced-motion: reduce, show the finished text immediately (WCAG 2.3.3). Don't create bright areas that flash more than 3 times per second (WCAG 2.3.1).",
    ],
    keyboard: ["There is no keyboard interaction. If it repeats, make a pause button reachable with Tab."],
  },
};

export default term;
