import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "legibility",
  tagline: "Are the letters easy to make out, and is the text easy to read?",
  summary:
    "Two layers involved in getting people to read text. NN/g separates them: legibility is \"whether people are able to see, distinguish, and recognize the characters and words\" in text, and is set mainly by visual design, especially typography. Readability measures \"the complexity of the words and sentence structure\", usually expressed as the education level needed to read it (comprehension sits above both). Apple HIG's 'Ensuring legibility' says to use font sizes most people can read easily, follow each platform's default and minimum sizes (iOS 17pt and 11pt, etc.), and use light weights at larger sizes. In Korean, both are often called by a single word, gadokseong ('readability') (this dictionary's note).",
  table: {
    head: ["Layer (NN/g)", "What it asks", "Mainly set by"],
    rows: [
      ["Legibility", "Can you make out the letters and words?", "Font size, contrast, background, clean typeface — typography"],
      ["Readability", "How complex are the sentences?", "Simple words, short sentences, active voice — writing"],
      ["Comprehension", "Do people understand the meaning correctly?", "How the content is organized"],
    ],
  },
  usage: [
    "NN/g legibility guidelines: a generous default font size that users can change, high contrast between text and background, plain backgrounds rather than patterned ones, and clean typefaces (serifs are fine on high-resolution screens, but oddly shaped ones like handwriting or blackletter (gothic style) are less legible).",
    "Apple HIG default and minimum font sizes: iOS and iPadOS 17pt/11pt, macOS 13pt/10pt, watchOS 16pt/12pt — light weights should be larger than these. In general, avoid light weights.",
    "NN/g legibility test: have the same people read short texts in two designs and compare reading speed in words per minute.",
  ],
  confusables: [
    { slug: "color-contrast", diff: "Color contrast is an accessibility measure of the lightness difference between text and background, and legibility is the overall ease of making out letters — including that contrast as well as size, typeface and background. One of NN/g's legibility guidelines is 'high contrast'." },
    { slug: "serif-sans-serif", diff: "Serif and sans serif are typeface shapes, and NN/g says research hasn't settled which is more legible." },
  ],
  wrong: [
    { text: "Make it more readable", why: "It's unclear whether you mean letter shapes (legibility) or simpler sentences (readability), so the wrong side may get fixed (NN/g's distinction). Say what to change, such as size, contrast or weight." },
  ],
  anatomy: {
    markup: ["Legibility comes from a combination of font size (rem), line height, contrast and weight — look at those entries together (relative font size, line height, color contrast, font weight) (this dictionary's note)."],
    aria: ["NN/g: what counts as 'small text' depends on eyesight, and eyesight declines with age — make the default generous and let users enlarge it."],
    keyboard: ["It's a matter of reading letters, so keyboard behavior doesn't change."],
  },
};

export default term;
