import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "visual-contrast",
  tagline: "Make different things clearly look different so they can be told apart",
  summary:
    "A visual design principle of making different things noticeably different so people can tell they're different. NN/g defines it as \"The juxtaposition of visually dissimilar elements in order to convey the fact that these elements are different (e.g., belong in different categories, have different functions, behave differently)\" and says it gives a noticeable difference such as in size or color — as an example it points to iOS using red for deleting. IxDF also lists \"Contrast – use differences in color, etc. to accentuate elements\" as a visual design principle. It shares its English name (contrast) with the accessibility criterion 'color contrast' (the luminance ratio between text and background), but it's a different concept — NN/g warns that lowering text contrast to fade less important text is dangerous because it reduces legibility.",
  table: {
    head: ["Aspect","Contrast (visual design principle)", "Color contrast (accessibility)"],
    rows: [
      ["Asks", "Do different things look different?", "Is there enough luminance difference between text or elements and the background?"],
      ["Material", "Noticeable differences like size or color (NN/g) — that shape and weight work too is this dictionary's note", "A ratio of relative luminance (WCAG)"],
      ["Standard", "Design judgment", "Numbers like 4.5:1 and 3:1"],
    ],
  },
  usage: [
    "Make things that behave differently look different — NN/g: the red delete in iOS Reminders.",
    "Emphasize with contrast, but don't fade the rest of the text by lowering its color contrast — NN/g: that reduces legibility and may make content inaccessible, so check with a color-contrast checker.",
  ],
  confusables: [
    { slug: "color-contrast", diff: "Color contrast is an accessibility criterion (WCAG) that measures the luminance difference between text and background as a ratio, while contrast (the visual design principle) makes different things look different through any kind of difference, like size or color — NN/g points out that in UX, the word 'contrast' often brings to mind the contrast between text and its background." },
    { slug: "visual-hierarchy", diff: "Visual hierarchy is the order in which things are seen first and later, and contrast is one of the materials that creates that order — NN/g lists them side by side as different principles." },
    { slug: "balance", diff: "Contrast makes things stand out through difference, and balance spreads that weight evenly across the screen." },
  ],
  wrong: [
    { text: "Increase the contrast", slug: "color-contrast", why: "It's easily taken to mean the luminance ratio between text and background (color contrast). To make elements look different from each other, say 'make what different from what (size, color, shape)'." },
  ],
  anatomy: {
    markup: ["There's no CSS property for it — vary size, color, weight and shape (this dictionary's note)."],
    aria: ["Don't make things look different through color difference alone (use of color) — the red delete in NN/g's example also comes with text and an icon (this dictionary's note)."],
    keyboard: ["It's a visual principle, so keyboard behavior doesn't change."],
  },
};

export default term;
