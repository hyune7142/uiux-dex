import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "font-weight",
  tagline: "How thick a letter's strokes are — from 100 to 900",
  summary:
    "How thick a letter's strokes are. MDN says font-weight \"sets the weight (or boldness) of the font. The weights available depend on the font-family that is currently set\", and writes that it is commonly paired with names like 100 Thin, 300 Light, 400 Normal, 500 Medium, 600 Semi Bold, 700 Bold and 900 Black. Carbon says \"Font weight is an important typographic variable that can add emphasis and differentiate content hierarchy\", and that at the same size the bolder one always has more emphasis, but a light font much larger than a bold one can rank higher in the hierarchy. Apple HIG gives the system font weights from Ultralight to Black.",
  table: {
    head: ["Number", "Common name (MDN)"],
    rows: [["100", "Thin (Hairline)"], ["300", "Light"], ["400", "Normal (Regular)"], ["500", "Medium"], ["600", "Semi Bold"], ["700", "Bold"], ["900", "Black (Heavy)"]],
  },
  usage: [
    "Set size and weight together to build hierarchy — Carbon: weight and size pairings must be carefully balanced. Atlassian also says it uses different weights and sizes to show what matters most.",
    "Carbon uses Light, Regular and SemiBold in digital, and says SemiBold is good for section headings but not to use it for long text.",
    "Apple HIG: with the system font, use Regular, Medium, Semibold and Bold, and avoid Ultralight, Thin and Light, which are hard to see at small sizes.",
    "If you choose a weight the font doesn't have, the browser draws another weight by a fallback rule — for 400–500, up to 500 first and then down; below 400, down first; above 500, up first (MDN) — and variable fonts usually support a finer-grained range (MDN).",
  ],
  confusables: [
    { slug: "variable-font", diff: "Weight is a property, stroke thickness, and a variable font is a font format that lets you choose that weight (along with width, slant and so on) continuously from a single file." },
    { slug: "optical-size", diff: "Weight is the thickness a designer chooses, and optical size is the font adjusting stroke thickness and contrast to the type size even at the same weight — small text is drawn with thicker strokes (MDN)." },
    { slug: "visual-hierarchy", diff: "Visual hierarchy is the principle that sets reading order, and weight is one of its ingredients — Carbon: large light text can rank higher than small bold text." },
    { slug: "icon-stroke-weight", diff: "Icon stroke weight is the thickness of an icon's lines — Apple says to match the weight of icons to the adjacent text, and pairs SF Symbols' weights with the SF font weights." },
  ],
  wrong: [
    { text: "Make it font-weight 650", why: "If it isn't a variable font there's no 650, so it's drawn as 700 or similar by the fallback rule (above 500, bolder first) (MDN). Mention whether the font supports that weight too." },
    { text: "Make the small help text thin (100)", why: "MDN: weights 100 and 200 are hard to read for people with low vision, more so with low contrast. Apple also says to avoid light weights for small text." },
  ],
  anatomy: {
    markup: ["font-weight: 400 | 700 | bold | bolder … — numbers from 1 to 1000 (common names cover 100–900, MDN). In @font-face, declare a file per weight or the weight range of a variable font (this dictionary's note)."],
    aria: ["MDN: font-weight 100 (Thin) and 200 (Extra Light) can be hard to read for people with low vision, especially with low color contrast. If you've used weight for emphasis, mark up places where the meaning matters with <strong> (this dictionary's note)."],
    keyboard: ["It's letter shape, so keyboard behavior doesn't change."],
  },
};

export default term;
