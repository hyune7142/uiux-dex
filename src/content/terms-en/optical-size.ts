import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "optical-size",
  tagline: "Redrawing strokes and shapes to suit the font size",
  summary:
    "Adjusting the letter shapes of the same font differently for small and large use. Apple HIG calls optical sizing \"the adjustment of different typographic designs to fit different sizes\", and writes that the system fonts support dynamic optical sizes, which merge optical sizes like Text and Display with weights into one. MDN describes it as a technique dating back to metal type, \"the practice of varying the overall stroke thickness of letterforms based on physical size\", and says that with optical sizing, small text often gets thicker strokes and larger serifs, while large text is drawn with more delicate contrast between thick and thin strokes. On the web, font-optical-sizing is on by default when a variable font has an optical size axis (opsz) (MDN).",
  usage: [
    "First check whether the font has an opsz axis — without the axis nothing changes (MDN: it's on by default for fonts with an optical size axis). For example, Material 3's Roboto Flex has an Optical Size axis, while the Pretendard variable font this dictionary uses only has a weight axis.",
    "Apple HIG: if you use the variable system fonts that support dynamic optical sizes, you don't need to pick an optical size for each size separately.",
    "Same name, different meaning: USWDS says \"Typefaces vary in optical size\" — at the same pixel value, an optically small typeface looks smaller — and uses optical size for the 'apparent size' that comes from font metrics like x-height. That's different from this entry's meaning of changing letter shapes.",
  ],
  confusables: [
    { slug: "variable-font", diff: "A variable font is a font format that holds several axes, and optical size is one of its registered axes (opsz)." },
    { slug: "font-weight", diff: "Weight is a thickness you choose, and optical size is the font adjusting stroke thickness, contrast and shape to suit the font size. It's different from raising the weight to make small text bolder (this dictionary's note)." },
    { slug: "optical-alignment", diff: "Optical alignment moves a position so it looks centered to the eye, and optical size changes a font's shapes to suit the font size." },
  ],
  wrong: [
    { text: "Make small text bolder with optical size", slug: "font-weight", why: "Optical size is the font adjusting itself to the size, so it can't set the weight you want. To set weight, use font-weight." },
  ],
  anatomy: {
    markup: ["font-optical-sizing: auto (default) | none (MDN). To set the value directly, font-variation-settings: \"opsz\" 12 — only on fonts with the axis (MDN)."],
    aria: ["It's a mechanism that makes small text easier to read, so it's better not to turn it off (this dictionary's note)."],
    keyboard: ["It's font shape, so keyboard behavior doesn't change."],
  },
};

export default term;
