import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "font-stack",
  tagline: "A priority list of fonts in case one isn't available",
  summary:
    "A list of font names in priority order, in case the font you want isn't available or doesn't support some characters. MDN's learning docs say \"Since you can't guarantee the availability of the fonts you want to use on your webpages (even a web font could fail for some reason), you can supply a font stack so that the browser has multiple fonts it can choose from\", and explain that the browser starts at the beginning of the list and uses the first font that's available. font-family is \"a prioritized list of one or more font family names and/or generic family names\", and you should always end with a generic family name (serif, sans-serif, etc.) so there's a font to fall back on (MDN). Material 3 calls it font fallback when \"a similar font is used as a replacement when the current font doesn't support the text's characters\", with an order like Roboto Flex → Roboto → Noto Sans as an example.",
  usage: [
    "List them in the order web font → similar system font → generic family name (MDN).",
    "After a Korean web font, put system fonts that include Hangul (e.g. Apple SD Gothic Neo, Malgun Gothic) so Hangul doesn't get mixed in from an unrelated font (this dictionary's note).",
    "Material 3: when one font doesn't support every script (language), a fallback font draws those characters — Noto Sans for multiple scripts.",
  ],
  confusables: [
    { slug: "system-font", diff: "A system font is the operating system's one default font, and a font stack is a priority list of several fonts. A list of each operating system's system font in turn is a 'system font stack' (CSS-Tricks)." },
  ],
  wrong: [
    { text: "font-family: Pretendard on its own", why: "If the web font fails, the browser's default font (often a serif) shows instead. MDN: always end with a generic family name." },
  ],
  anatomy: {
    markup: ["font-family: \"Web Font\", \"System Font\", generic-name; — separate with commas, and quote names that contain spaces (MDN)."],
    aria: ["Fallback fonts have different letter widths, so line breaks can change — pick fonts of a similar size (this dictionary's note)."],
    keyboard: ["It's a list of fonts, so keyboard behavior doesn't change."],
  },
};

export default term;
