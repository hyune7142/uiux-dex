import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "shadow",
  tagline: "A shadow beneath a surface shows that it floats",
  summary:
    "An effect that draws a shadow around or beneath an element to show depth and that it floats. In CSS, box-shadow \"adds shadow effects around an element's frame\", drawn with X and Y offsets, blur and spread radius, and color, and several can be layered with commas (MDN). text-shadow gives text a shadow — almost the same as box-shadow but without the spread value and inset (web.dev). Fluent says \"sharp and crisp shadows indicate closeness to a surface, while larger, softer shadows indicate a greater distance\", and layers a sharp directional shadow that defines the edges (key) with a soft, diffused shadow that suggests distance (ambient). USWDS says shadow tokens are \"Often used to indicate elevation\" and determine the size of a drop shadow (box-shadow).",
  kinds: {
    parent: "Shadow",
    children: [
      { name: "Outer shadow (drop shadow)", note: "The box-shadow default — the surface looks like it floats" },
      { name: "Inner shadow (inset)", note: "The inset keyword — the shadow falls inside the border, so it looks pressed in (MDN, web.dev)" },
      { name: "Text shadow", note: "text-shadow — follows the shape of the text, no spread or inset (web.dev)" },
    ],
  },
  usage: [
    "Express elevation with shadow size: the numbers in Fluent's shadow levels are blur in px (shadow 2 = 2px blur, shadow 64 = 64px blur).",
    "Keep the shadow direction consistent so it looks like there is a single light source (Fluent).",
    "On colored surfaces the same shadow looks less elevated — Fluent uses brand shadow tokens that change the shadow opacity based on the luminance of the surface color.",
    "MDN: if both offsets are 0, the shadow sits behind the element, and with blur or spread it bleeds around the edges. A negative spread makes the shadow shrink.",
  ],
  confusables: [
    { slug: "elevation", diff: "Elevation is the level (distance) at which a surface floats, and a shadow is a means of drawing it. Material 3 sometimes expresses elevation with color instead of shadows." },
    { slug: "neumorphism", diff: "Neumorphism is a specific style that gives a panel the same color as the background two shadows, one light and one dark, so it looks raised or pressed in." },
    { slug: "css-filter", diff: "filter: drop-shadow() draws a shadow following the alpha mask (the actual outline of a transparent image), and is almost the same as box-shadow but without inset or a spread value (web.dev filters). box-shadow draws around the element's frame (MDN)." },
    { slug: "border", diff: "A shadow shows elevation with a soft spread, and a border shows a boundary with a line. Atlassian makes flat cards with the default surface + a border, and Fluent says that on Windows it uses a stroke instead of the short shadow that defines edges (key)." },
  ],
  wrong: [
    { text: "Shadow on an icon PNG with box-shadow", slug: "css-filter", why: "box-shadow makes a rectangular shadow that includes the transparent parts of the image. To follow the shape, use filter: drop-shadow()." },
    { text: "Give the text a box-shadow", why: "A shadow that follows the shape of text is text-shadow (MDN)." },
  ],
  anatomy: {
    markup: [
      "box-shadow: [inset] X Y blur spread color — several separated by commas (MDN). text-shadow: X Y blur color (MDN).",
      "This dictionary's note: group shadow values into elevation level tokens so the same level uses the same shadow.",
    ],
    aria: ["Signaling a boundary or state with shadow alone can mean low contrast. Show essential boundaries with a border or color difference as well (this dictionary's note). text-shadow on text above a shadow is decorative."],
    keyboard: ["It is a style, so keyboard behavior does not change. If hover grows the shadow, give keyboard focus (:focus-visible) the same cue (this dictionary's note)."],
  },
};

export default term;
