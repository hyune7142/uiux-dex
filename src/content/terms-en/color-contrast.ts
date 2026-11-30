import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "color-contrast",
  tagline: "Measures the luminance difference between text and background as a ratio",
  summary:
    "The difference in luminance between text (and icons and borders) and its background. WCAG computes the contrast ratio (L1 + 0.05) / (L2 + 0.05) from the relative luminance of the two colors (L1 is the lighter color, L2 the darker) — ranging from 1:1 to 21:1 — and sets minimum thresholds. 1.4.3 (AA): text at least 4.5:1, large text at least 3:1. 1.4.11 (AA): user interface components and essential parts of graphics at least 3:1 against adjacent colors (W3C). The aim is for people with moderately low vision or reduced contrast sensitivity to be able to read without assistive technology (W3C).",
  table: {
    head: ["Success criterion", "What", "Minimum ratio", "Exceptions (as in the original)"],
    rows: [
      ["1.4.3 Contrast (Minimum), AA", "Text and images of text", "4.5:1", "Large text (18pt, or 14pt bold — about 24px in CSS, or about 18.5px bold, and up) is 3:1. No requirement for text in inactive UI, pure decoration, text not visible to anyone, text in pictures with significant other visual content, and logos or brand names"],
      ["1.4.11 Non-text Contrast, AA", "Visual information needed to identify UI components (borders, state indicators, etc.) and parts of graphics required to understand the content", "3:1 against adjacent colors", "Inactive components, appearance determined by the browser and not modified by the author, graphics where that presentation is essential"],
      ["1.4.6 Contrast (Enhanced), AAA (MDN)", "Text", "7:1 (large text 4.5:1)", "—"],
    ],
  },
  usage: [
    "Calculation (WCAG 2.2 definition): take the 8-bit R, G, B divided by 255 as c; if c is 0.04045 or less use c/12.92, otherwise ((c+0.055)/1.055)^2.4, and relative luminance L = 0.2126R + 0.7152G + 0.0722B. Don't round the ratio when judging — 4.499:1 does not meet 4.5:1 (W3C).",
    "If you set a text color, set the background color too — if you set only one, the user's default colors are unknown, so it's treated as a failure (W3C). If no background is set, measure against white.",
    "MDN says to make contrast as high as possible within your design constraints — AAA (1.4.6) if you can, at least AA (1.4.3). Good contrast is good for all users, but it especially helps people with certain types of color vision deficiency who have trouble telling light and dark areas apart.",
    "Focus outlines are graphical information too, so they follow the 3:1 of 1.4.11 (W3C Understanding 2.4.7).",
    "USWDS keeps color grades (0 = white to 100 = black) at the same lightness across color families, and says a grade difference (the 'magic number') of 40 or more between two colors gives AA large-text contrast, 50 or more gives AA, and 70 or more gives AAA — a shortcut for picking pairs from the palette.",
  ],
  confusables: [
    { slug: "use-of-color", diff: "Color contrast is about whether the luminance difference between text or elements and the background is enough, and use of color is the criterion not to convey information through color (hue) differences alone. W3C writes that if colors also differ enough in lightness to reach a contrast of 3:1 or more, it counts as a visual distinction other than color. However, when the meaning depends on recognizing a particular color (a green = correct / red = incorrect border), another indicator is needed regardless of contrast (W3C)." },
    { slug: "pour", diff: "POUR is the full set of four principles, and color contrast is a pair of success criteria (1.4.3, 1.4.11) under the perceivable principle." },
    { slug: "color-harmony", diff: "In color harmony, saying complementary colors have high contrast (NN/g) means the hues are opposite so they stand out, while color contrast is an accessibility criterion that measures the luminance difference between text and background as a ratio. Complementary colors can still have low color contrast if their lightness is similar (this dictionary's note)." },
    { slug: "opacity", diff: "Lowering opacity blends the text with the background and lowers contrast. MDN says to re-measure contrast for text with changed opacity using the resulting color." },
    { slug: "high-contrast-mode", diff: "Color contrast is a minimum ratio to meet for all users, and high contrast mode is a mode turned on in device settings by users who need higher contrast (Apple HIG Increase Contrast, MDN prefers-contrast and forced-colors)." },
    { slug: "legibility", diff: "Legibility is how easy text is to make out, covering size, contrast, typeface and background together, and color contrast is the criterion within that for measuring the luminance difference — one of NN/g's legibility guidelines is high contrast." },
    { slug: "visual-contrast", diff: "Contrast (the visual design principle) makes different things look different through any difference such as size or color, while color contrast is an accessibility criterion for the luminance ratio between text and background — they only share a name (NN/g)." },
  ],
  wrong: [
    { text: "The gray text is 4.48:1, which rounds to 4.5, so it passes", why: "W3C says not to round the ratio when judging — even 4.499:1 does not meet 4.5:1." },
    { text: "Disabled button text also has to be 4.5:1", why: "1.4.3 makes an exception: there's no contrast requirement for text in inactive UI components. Whether to make it easy to read anyway is a separate judgment." },
  ],
  anatomy: {
    markup: ["Define colors as design tokens and check the contrast ratio for each token pair (the DESIGN.md approach of this dictionary). Specify text color and background color together."],
    aria: ["ARIA can't make up for contrast — it's a criterion for users who read visually."],
    keyboard: ["Draw focus outlines in a color with at least 3:1 against adjacent colors."],
  },
};

export default term;
