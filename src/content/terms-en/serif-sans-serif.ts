import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "serif-sans-serif",
  tagline: "Whether stroke ends have small feet or not",
  summary:
    "Typefaces with small projections (serifs) at the ends of strokes, and typefaces without them. IxDF writes \"A serif is a stroke added to the beginning or end of one of the main strokes of a letter\", calls typefaces with serifs serif typefaces and those without sans serif typefaces (French sans = without), and divides serifs into Old-Style, Transitional, Modern and Slab, and sans serifs into Transitional, Humanist and Geometric. NN/g says the 'sans serif for screens' guideline from the days when poor screens blurred serifs has changed on high-resolution screens, and that \"Legibility research is inconclusive as to whether serif fonts are truly better than sans serif\". In CSS you choose with the generic family names serif (flared or tapering stroke ends, or actual serifs) and sans-serif (plain stroke ends) (MDN).",
  kinds: {
    parent: "IxDF classification",
    children: [
      { name: "Serif", note: "Old-Style (Garamond) · Transitional (Baskerville) · Modern (Bodoni) · Slab" },
      { name: "Sans serif", note: "Transitional (Gill Sans) · Humanist (Helvetica) · Geometric (Futura)" },
    ],
  },
  usage: [
    "NN/g: on high-resolution screens, serifs are fine for body text — but the reading-speed difference between the two seems quite small, so there's no strong usability guideline to use one or the other.",
    "In Korean, Myeongjo (Batang), which has serifs, and Gothic (Dotum), which doesn't, match this distinction (this dictionary's note — the sources above only cover Latin typefaces).",
  ],
  confusables: [
    { slug: "monospaced-font", diff: "Serif vs. sans serif is about the shape of stroke endings, and a monospaced font is about whether every character has the same width — a monospaced font can be a serif (Courier) or a sans serif (this dictionary's note)." },
    { slug: "font-pairing", diff: "Serif and sans serif are kinds of typeface, and font pairing is how to use two typefaces together. IxDF recommends pairing a serif with a sans serif, while Butterick says \"If you’ve heard that you can only mix a serif font with a sans serif font, it’s not true.\"" },
    { slug: "legibility", diff: "Legibility is how easy letters are to make out, and serif vs. sans serif is typeface shape. NN/g says research hasn't settled which is more legible." },
  ],
  wrong: [
    { text: "Always use sans serif for on-screen text", why: "NN/g: 'sans serif for screens' is a guideline from the low-resolution era, and serifs are fine on high-resolution screens. Research hasn't settled the legibility difference." },
  ],
  anatomy: {
    markup: ["font-family: \"Noto Serif KR\", serif; / font-family: Pretendard, sans-serif; — put the generic family name at the end (MDN: fallback fonts)."],
    aria: ["That size, contrast and line height matter more for reading than typeface is this dictionary's note — NN/g's legibility guidelines list a large default size, high contrast and clean typefaces."],
    keyboard: ["It's a font, so keyboard behavior doesn't change."],
  },
};

export default term;
