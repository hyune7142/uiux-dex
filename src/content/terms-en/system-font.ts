import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "system-font",
  tagline: "The operating system's default font, already on the device",
  summary:
    "The default font a device's operating system uses on its own screens — like Apple's SF, Windows' Segoe UI and Android's Roboto. Fluent says Segoe UI is its signature typeface, but \"the system defaults to native system fonts to ensure a familiar and accessible experience across platforms.\" Apple HIG provides two typeface families, SF and New York, says system fonts automatically follow accessibility features like Dynamic Type and Bold Text, and says not to embed system fonts in your app but to use them through the APIs. On the web, the CSS generic family name system-ui takes glyphs from \"the default user interface font on a given platform\" (MDN).",
  usage: [
    "No font file to download, so it's fast, and it matches the look of that operating system (CSS-Tricks 'System Font Stack').",
    "web.dev: with system-ui you may get the benefits of variable fonts without any font file — more and more system fonts are variable fonts.",
    "MDN caution: system-ui is meant to make UI elements look like a native app, not to typeset long paragraphs; it may not draw Latin characters well, as with Windows' default CJK fonts, and the lang attribute may not be reflected in font selection.",
    "Fonts differ by operating system, so screens look slightly different on each device — that's why this dictionary standardized on Pretendard alone (this dictionary's note).",
  ],
  confusables: [
    { slug: "font-stack", diff: "A system font is the operating system's one default font, and a font stack is a priority list of fonts to use. A list of each operating system's system font names in turn is a 'system font stack' (CSS-Tricks)." },
    { slug: "variable-font", diff: "A variable font is a format that lets you pick weight and more continuously from one file, and a system font is the default font installed on the device. Many system fonts today are variable fonts (web.dev, Apple HIG's SF)." },
  ],
  wrong: [
    { text: "Use the system font so it looks identical on every device", why: "System fonts differ by operating system, so it looks different on each device. If it must look identical, bundle a web font." },
  ],
  anatomy: {
    markup: ["font-family: system-ui, sans-serif; — the generic family name system-ui (MDN). Apple apps shouldn't embed system fonts but use them through the APIs (HIG)."],
    aria: ["Apple HIG: system fonts respond automatically to accessibility features like Dynamic Type and Bold Text — if you use a custom font, you have to build the same behavior yourself."],
    keyboard: ["It's a font, so keyboard behavior doesn't change."],
  },
};

export default term;
