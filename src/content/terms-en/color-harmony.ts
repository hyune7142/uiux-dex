import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "color-harmony",
  tagline: "Picking colors that go together by their positions on the color wheel",
  summary:
    "A combination of colors that go well together, and the method of picking them by their positional relationships on the color wheel. NN/g calls color harmony \"a set of colors that work well together\", says you can think of color harmonies \"as the building blocks or the underlying template of a color palette\", and lists analogous, complementary, split-complementary, triadic and monochromatic as common schemes. IxDF calls color harmony \"an application of color theory principles that focuses on the creation of visually pleasing combinations of colors\", and IxDF's article on complementary colors writes, \"Designers use geometric relationships on the color wheel to create pleasing color combinations.\" MDN says that adding or subtracting 180 degrees from the hue angle in HSL gives the complementary color (on the same diameter of the color wheel).",
  kinds: {
    parent: "Color schemes (NN/g)",
    children: [
      { name: "Analogous", note: "Neighboring colors on the color wheel — low contrast" },
      { name: "Complementary", note: "Colors opposite each other on the color wheel — high contrast" },
      { name: "Split-complementary", note: "One color + the colors on either side of its complement — softens the complementary contrast a little" },
      { name: "Triadic", note: "Three colors 120 degrees apart on the color wheel" },
      { name: "Monochromatic", note: "Light and dark variations of a single hue" },
    ],
  },
  usage: [
    "When first building a palette, start by picking one scheme — NN/g says that if you have no color experience, start with the monochromatic scheme, the easiest to build and use.",
    "The more colors, the harder it is to establish balance and hierarchy — NN/g: some schemes use four colors, but start with two or three.",
    "IxDF: complementary colors make each other appear brighter, so they can be used to make CTA buttons or important information stand out.",
    "NN/g: it is safest to assume that the meaning of colors can vary from culture to culture (the color of money is red in China and green in the US).",
  ],
  confusables: [
    { slug: "color-palette", diff: "A color scheme is the relationship by which colors go together (complementary, analogous); a color palette is the set of colors and steps actually chosen for use based on that relationship." },
    { slug: "hsl", diff: "HSL is a way of writing colors; a color scheme is a relationship between colors. Because HSL's hue (H) is a color-wheel angle, schemes are easy to compute — complementary is H ± 180 (MDN), triadic is every 120 degrees (NN/g)." },
    { slug: "60-30-10-rule", diff: "A color scheme is about 'which colors' to pick; the 60-30-10 rule is the ratio of 'how much area' to paint with the chosen colors." },
    { slug: "color-contrast", diff: "Luminance contrast is an accessibility criterion that measures the brightness difference between text and background as a ratio. Complementary colors have opposite hues, so even if 'color contrast' looks high, luminance contrast can be low if their brightness is similar (this dictionary's note) — NN/g gives the example of UberEats' green logo vibrating against an orange background and being hard to read." },
  ],
  wrong: [
    { text: "Any colors that go well together", why: "Without a relationship the results are inconsistent. Name the scheme (monochromatic, analogous, complementary, etc.) and the base color." },
    { text: "Make the text and background complementary colors", slug: "color-contrast", why: "Complementary colors only have opposite hues; they don't guarantee a brightness difference. For text, ask separately for a luminance contrast of 4.5:1." },
  ],
  anatomy: {
    markup: ["Written in HSL, schemes can be computed numerically: complementary hsl(h+180 …), triadic h+120 and h+240, analogous h±30 (the analogous spacing is this dictionary's example)."],
    aria: ["When colors chosen by a scheme are used for text and icons, check luminance contrast separately and do not convey meaning by color alone (NN/g: people with color blindness may not be able to distinguish some colors)."],
    keyboard: ["It is a way of choosing colors, so keyboard behavior does not change."],
  },
};

export default term;
