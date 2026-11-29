import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "color-palette",
  tagline: "The colors chosen for this product, and their steps",
  summary:
    "The collection of colors chosen for a project or brand. NN/g describes color palettes as \"a range or set of colors that have been selected for a particular project, brand, or set of designs\", and writes that each color is purposely added and the whole set shows the product's aesthetic. In design systems each color has lightness steps: the GOV.UK web palette gives each color group a 'primary' color, tints (lighter variants) and shades (darker variants), and USWDS divides a color family of the same hue into grades (0 = pure white to 100 = pure black). Atlassian calls the steps of its neutrals a color ramp (a ramp for light and a ramp for dark), and Fluent has three palettes: neutral, shared and brand.",
  table: {
    head: ["How many colors to start with", "Source"],
    rows: [
      ["Limit to three colors — the fewer colors, the stronger the visual hierarchy and contrast", "NN/g"],
      ["3–5 core colors — a primary color for main actions, a secondary color for emphasis, and a range of neutrals for structure", "IxDF"],
    ],
  },
  usage: [
    "NN/g's order: pick a color scheme (color harmony) and refine it by trying different colors — if you are new to this, a monochromatic scheme is easiest. If there are brand color guidelines, follow them.",
    "With steps defined, it is easy to pick pairs such as a light background and dark text of the same color. USWDS aligns grades so they have the same lightness across color families, and writes that a grade difference (the 'magic number') of 50 or more meets AA contrast.",
    "A palette is the material; where it is used is decided by color roles (Carbon: themes set the values, tokens set the roles).",
    "Colors for charts are chosen separately as categorical, sequential or diverging according to the nature of the data — data visualization color palette (T-18).",
  ],
  confusables: [
    { slug: "color-picker", diff: "A color picker is an input UI in which users choose a color (its alias 'palette' refers to its swatches). A color palette is the set of colors a designer has decided to use in the product." },
    { slug: "color-harmony", diff: "Color harmony is the relationship of which colors go well together (complementary, analogous, etc.), and a color palette is the set of colors chosen through that relationship and decided on for actual use — NN/g calls color harmonies \"the building blocks or the underlying template of a color palette\"." },
    { slug: "color-role", diff: "A color palette is the colors and steps available to choose from (the material); color roles are the labels that decide which of them are used for background, text and primary actions." },
    { slug: "hsl", diff: "HSL is a way of writing one color as hue, saturation and lightness, and a color palette is a collection of colors. Changing only the lightness at the same hue can produce the steps of a palette (this dictionary's note)." },
    { slug: "token-tiers", diff: "The bottom of the token tiers (reference, global) is the collection of raw color values — the palette — and the usage tier points to those colors (this dictionary's note)." },
    { slug: "chart-color-palette", diff: "A data visualization color palette is colors chosen as categorical, sequential or diverging to represent data values and categories. A color palette is the color steps for the brand and screen elements." },
  ],
  wrong: [
    { text: "Add a palette", slug: "color-picker", why: "You may get swatches for choosing a color on screen (a color picker). If you want the product's color system, say 'define a color palette (color ramp)'." },
    { text: "Pick a bunch of pretty colors", why: "The more colors, the weaker the hierarchy (NN/g: limit to three). Say how many colors and how many steps." },
  ],
  anatomy: {
    markup: ["This dictionary's note: keep palette values under value names like --blue-50 … --blue-900, and have components use role variables (--color-primary) that point to those values (Fluent: global tokens are values without context, alias tokens give context)."],
    aria: ["When defining a palette, noting each step's contrast on white and on black makes it easy to choose accessible pairs (USWDS magic number: a grade difference of 40+ is AA for large text, 50+ is AA, 70+ is AAA)."],
    keyboard: ["It is a color system, so keyboard behavior does not change."],
  },
};

export default term;
