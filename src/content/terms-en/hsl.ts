import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "hsl",
  tagline: "Writing a color as three values: hue, saturation and lightness",
  summary:
    "A way of writing a color as three values: hue, saturation and lightness. web.dev explains: \"Hue describes the value on the color wheel, from 0 to 360 degrees, starting with red (being both 0 and 360).\" \"Saturation is how vibrant the selected hue is. A fully desaturated color (with a saturation of 0%) will appear grayscale.\" \"lightness is the parameter which describes the scale from white to black of added light. A lightness of 100% will always give you white.\" MDN says hsl() \"expresses a color in the sRGB color space according to its hue, saturation, and lightness components\", and writes that 100% lightness is white, 0% is black and 50% is \"normal\", and that an optional alpha value adds transparency. Unlike hex (#3a86ff), changing just one number can make 'the same color, lighter' or 'a different color at the same lightness'.",
  table: {
    head: ["Value", "Range", "Changing it"],
    rows: [
      ["H hue", "0–360 degrees (0 and 360 red, 120 green, 240 blue)", "Moves around the color wheel — it becomes a different color"],
      ["S saturation", "0–100% (0% gray)", "Changes vividness"],
      ["L lightness", "0–100% (0% black, 50% normal, 100% white)", "Changes brightness"],
      ["A alpha (optional)", "0–1 or 0–100%", "Changes transparency — hsl(220 80% 50% / 40%)"],
    ],
  },
  usage: [
    "Change only the lightness at the same hue to make pairs like a light background and dark text, or color steps (this dictionary's note).",
    "Find the complementary color by adding or subtracting 180 degrees from the hue — MDN: the complement of 10deg is 190deg.",
    "MDN and web.dev cover other color notations besides HSL, such as oklch(). HSL lightness may not look equally bright across hues (at the same 50%, yellow looks bright and blue looks dark), so measure contrast separately (this dictionary's note).",
  ],
  confusables: [
    { slug: "color-harmony", diff: "Color harmony is the relationship among colors that go well together, and HSL is a way of writing one color. Because HSL's hue is an angle on the color wheel, it is handy for scheme calculations (complement ± 180)." },
    { slug: "color-palette", diff: "A color palette is the set of colors decided on for use, and HSL is a notation for writing those colors. Changing only L at the same H and S can produce the steps of a palette." },
    { slug: "gradient", diff: "A gradient is an image painted by gradually joining two or more colors, and HSL is a notation that can be used to write the colors at its ends." },
  ],
  wrong: [
    { text: "Make the color a bit lighter", why: "How much and what (lightness only? saturation too?) are missing, so results vary. Saying it with HSL's L value is precise." },
    { text: "At 50% lightness they're all equally bright, so contrast is fine, right?", slug: "color-contrast", why: "HSL lightness is not the same as perceived brightness (luminance) — calculate color contrast separately (this dictionary's note)." },
  ],
  anatomy: {
    markup: ["hsl(220deg 80% 50%) or hsl(220 80 50) — units can be omitted (MDN). Transparency is hsl(220 80% 50% / 0.4). hsla() is another name for hsl() (MDN)."],
    aria: ["It is a color notation, so accessibility is judged by the color contrast of the resulting color."],
    keyboard: ["It is a color notation, so keyboard behavior does not change."],
  },
};

export default term;
