import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "variable-font",
  tagline: "A font that lets you pick weight and width continuously from one file",
  summary:
    "A font that holds variations like weight, width and slant in one file, so you can pick any value in between continuously. MDN calls variable fonts \"an evolution of the OpenType font specification that enables many different variations of a typeface to be incorporated into a single file\", so you don't need a separate file for every width, weight or style. Apple HIG says the format \"combines different font styles together in one file, and supports interpolation between styles\", creating intermediate styles. The axes of variation are the five registered ones — weight (wght), width (wdth), slant (slnt), italic (ital) and optical size (opsz) — plus custom axes each font defines (MDN, web.dev). This dictionary also draws every weight from a single Pretendard variable font (weight axis).",
  kinds: {
    parent: "Registered axes (MDN, web.dev)",
    children: [
      { name: "Weight wght", note: "Set with font-weight" },
      { name: "Width wdth", note: "Set with font-stretch (font-width)" },
      { name: "Slant slnt · Italic ital", note: "Set with font-style" },
      { name: "Optical size opsz", note: "Turned on and off with font-optical-sizing — see the optical size entry" },
    ],
  },
  usage: [
    "When you use several weights of one typeface — web.dev: one variable font file is usually larger than one regular font file, but likely smaller than several combined, so using many weights gives a big performance win.",
    "MDN: without a variable font, loading the separate files shows the type design accurately, rather than letting the browser imitate (synthesize) bold and italic — but then body text alone needs four files (regular, italic, bold, bold italic), adding requests and download size.",
    "Which axes and value ranges exist differs by font — check the font's documentation (web.dev). Material 3's Roboto Flex has many axes, including weight, width, slant, grade and optical size.",
  ],
  confusables: [
    { slug: "font-weight", diff: "Weight is the property of stroke thickness, and a variable font is a font format that lets you choose that weight as a continuous value (e.g. 437) rather than a few set steps (MDN: variable fonts usually support finer-grained weights)." },
    { slug: "optical-size", diff: "Optical size is one registered axis of a variable font (opsz). Not every variable font has an optical size axis — the type designer decides the axes (web.dev)." },
    { slug: "system-font", diff: "A system font is the default font installed on the device, and many of them today are variable fonts (web.dev, Apple HIG's SF)." },
  ],
  wrong: [
    { text: "font-variation-settings: 'wght' 550", why: "MDN: set registered axes with their original properties like font-weight wherever possible, and use font-variation-settings only for axes with no other way." },
    { text: "It's a variable font, so optical size works too, right?", slug: "optical-size", why: "The font needs an opsz axis. For example, the Pretendard variable font only has a weight axis (based on the file this dictionary uses)." },
  ],
  anatomy: {
    markup: [
      "@font-face { font-family: X; src: url(x.woff2) format(\"woff2\"); font-weight: 100 900; } — declaring a range lets you use any weight in between (this dictionary's note).",
      "font-variation-settings: \"wght\" 550, \"XTRA\" 400; — axis names are case-sensitive: registered axes in lowercase, custom axes in uppercase (MDN).",
    ],
    aria: ["Even with a variable font, accessibility is judged by the resulting shape — very light weights are hard to read (MDN font-weight)."],
    keyboard: ["It's a font format, so keyboard behavior doesn't change."],
  },
};

export default term;
