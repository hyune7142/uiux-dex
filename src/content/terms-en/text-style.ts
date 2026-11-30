import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "text-style",
  tagline: "Size, weight and line height bundled together under a usage name like 'title' or 'body'",
  summary:
    "Values like font size, weight and line height defined as one bundle and given a usage name like 'title' or 'body'. Apple HIG says \"A text style specifies a combination of font weight, point size, and leading values for each text size\", and as examples writes that the body style makes multiple lines comfortable to read and the headline style sets headings apart from the surrounding content. Material 3 divides styles into five roles that indicate usage — display, headline, title, label and body — with three sizes per role: large, medium and small. Atlassian says text styles and typography tokens are made up of values like font family, size and line height, and are used as text styles in design and as tokens in code.",
  table: {
    head: ["Source", "Style (role) names", "Values bundled"],
    rows: [
      ["Apple HIG", "body · headline, etc. (the two given as examples in the text)", "Weight + point size + leading; system styles follow Dynamic Type"],
      ["Material 3", "display · headline · title · label · body × large·medium·small", "Font · line height · size · tracking · weight, each a token"],
      ["Atlassian", "heading · body · code (+ metric)", "Font · size · line height"],
      ["Fluent 2 (web)", "Caption · Body · Subtitle · Title · Large Title · Display", "Weight + size/line height"],
    ],
  },
  usage: [
    "When placing text, don't pick size and weight separately — pick the one style that fits the usage (Atlassian: styles in design, tokens and components in code).",
    "Material 3: role names tell you where to use them — label is small text inside components like buttons and tabs, body is long text, and display is the largest short text on the screen.",
    "Apple HIG: traits like bold create one more level of hierarchy within a style, and wide columns or long text can use wider line spacing (loose leading).",
  ],
  confusables: [
    { slug: "type-scale", diff: "A type scale is the series of size steps; a text style bundles weight, line height and a name onto one of those steps." },
    { slug: "line-height", diff: "Line height is one of the values that make up a text style. Apple HIG's text styles define three values together: weight, size and line height." },
    { slug: "prose", diff: "Prose is a region that automatically applies text roles to the basic HTML elements inside long text, and a text style is the bundle for each of those roles." },
  ],
  wrong: [
    { text: "Make the heading h1 size", why: "You get the browser's default h1 look, which won't match other screens. Name the heading level (h1) and the look (the 'title' text style) separately (this dictionary's note)." },
    { text: "Make font size steps", slug: "type-scale", why: "You get only sizes, without weight, line height or usage names. If you need the bundle, say 'text style'." },
  ],
  anatomy: {
    markup: ["CSS: keep them as the font shorthand property or a set of variables, like .text-body { font: 400 1rem/1.5 var(--font-sans); } (this dictionary's note). Apple says using system text styles makes them follow Dynamic Type size adjustments."],
    aria: ["Look (style) and meaning (heading level) are separate — mark up headings with h1–h6 (Atlassian: use the correct heading level)."],
    keyboard: ["It's a text bundle, so keyboard behavior doesn't change."],
  },
};

export default term;
