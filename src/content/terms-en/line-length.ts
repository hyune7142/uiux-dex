import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "line-length",
  tagline: "The width of a line of text — usually measured in characters per line",
  summary:
    "The distance between the left and right ends of a block of text — usually measured by the number of characters that fit on one line. Butterick's Practical Typography calls it \"the distance between the left and right edges of a text block\", and writes that the longer the line, the farther the eye has to travel from the end of one line to the start of the next, making it hard to keep your place. web.dev quotes Bringhurst — \"Anything from 45 to 75 characters is widely regarded as a satisfactory line length\" and \"The 66-character line (counting both letters and spaces) is widely regarded as ideal\" — and says that since CSS has no line-length property, you limit the width of the text box with rem or ch. The recommended number of characters differs by source — see the table below.",
  table: {
    head: ["Source", "Recommendation", "Basis"],
    rows: [
      ["Butterick", "45–90 characters on average (2–3 alphabets)", "Including spaces"],
      ["web.dev (quoting Bringhurst)", "45–75 characters, 66 ideal · 40–50 for multiple columns", "A single-column page in a serif text face"],
      ["Atlassian", "60–80 characters for English (about 10–12 words)", "Including spaces; shorter depending on font, size and small devices"],
      ["USWDS tokens", "44 · 60 · 64 · 68 · 72 · 88ex", "ex = the x-height of that font"],
    ],
  },
  usage: [
    "Give the body text box a maximum width even on wide screens — web.dev: max-inline-size: 66ch.",
    "Butterick: a big flaw of responsive web layouts is neglecting line length.",
    "Atlassian states 60–80 characters as \"For the English language\", and the sources above give no standard for Korean. A Korean character is wider than a Latin one, so the same ch value yields a different number of characters — check it directly on screen (this dictionary's note).",
  ],
  confusables: [
    { slug: "line-height", diff: "Line length is horizontal (characters per line), and line height is vertical (between lines). Short lines can take more line height, and large line height on long lines makes it harder to find the next line (web.dev)." },
    { slug: "text-wrap-balance", diff: "Balanced text wrapping evenly divides where lines break within a given width, and line length is that width itself (Chrome docs example: balance in a 50ch box)." },
    { slug: "container", diff: "A container is the maximum width of the whole page's content, and line length is the number of characters in one line of text. Body text is sometimes narrowed again to a line length inside the container." },
    { slug: "prose", diff: "Prose is a formatting bundle applied all at once to the whole of a long text body — line length, heading spacing, list styles and more — and line length is one rule within it (USWDS Prose: 75 characters)." },
  ],
  wrong: [
    { text: "Body width 700px", why: "web.dev: with fixed px, the line length doesn't follow when users change the font size. Say it in rem or ch." },
    { text: "Fill the screen with the text", why: "The longer the line, the farther the eye has to travel from the end of one line to the start of the next, making it easy to lose your place (Butterick). Filling the screen on a wide monitor quickly gets you there (this dictionary's note)." },
  ],
  anatomy: {
    markup: ["article { max-inline-size: 66ch; } — with the ch unit, lines break around the 66th character at that font size (web.dev). CSS has no separate line-length property."],
    aria: ["Use relative units so line length changes in proportion when text is enlarged (web.dev). A fixed-width box can make text overflow when zoomed (this dictionary's note)."],
    keyboard: ["It's a layout value, so keyboard behavior doesn't change."],
  },
};

export default term;
