import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "css-filter",
  tagline: "An effect that blurs an element itself or changes its colors",
  summary:
    "A CSS property that applies graphic effects such as blur, brightness or grayscale to an element. MDN says filter \"applies graphical effects like blur or color shift to an element\" and that filters are commonly used to adjust the rendering of images, backgrounds and borders. web.dev says \"Blur and opacity are two of many available filters\" and introduces them one by one — blur() is a Gaussian blur that takes only one radius, grayscale() at 1 (100%) is fully grayscale, and drop-shadow() is a shadow that follows the outline of a transparent image. Applying it to the area behind an element is a separate property, backdrop-filter (MDN).",
  table: {
    head: ["Function", "What it does (web.dev, MDN)"],
    rows: [
      ["blur(length)", "Gaussian blur — one radius, length units only (no percentages)"],
      ["brightness() / contrast()", "Adjusts brightness and contrast"],
      ["grayscale() / sepia()", "Grayscale / sepia tone — fully at 1, partial values also possible"],
      ["hue-rotate(angle)", "Rotates all colors around the color wheel"],
      ["drop-shadow()", "A shadow that follows the outline — almost the same as box-shadow but with no inset or spread"],
      ["Several", "Chained functions are applied in the order written (MDN) — if one is invalid, the rest don't work either (web.dev)"],
    ],
  },
  usage: [
    "Gray out disabled or past items; blur only the photo so text over it can be read (this dictionary's note — common uses).",
    "Use drop-shadow() to give a shadow that follows the shape of transparent PNG or SVG icons (web.dev: useful for cut-out images).",
    "web.dev advises checking that text over images is still readable when filters aren't supported.",
  ],
  confusables: [
    { slug: "glassmorphism", diff: "filter blurs the element itself (including the text inside). To blur behind a panel, as in glassmorphism, use backdrop-filter — web.dev: backdrop-filter takes the same functions as filter but applies them only to the background." },
    { slug: "blend-mode", diff: "A filter changes the element's own colors; a blend mode mixes the element's colors with those behind it." },
    { slug: "shadow", diff: "filter: drop-shadow() follows the alpha mask (the image's actual outline) and is almost the same as box-shadow but has no inset or spread values (web.dev). The comparison that box-shadow is drawn around the element's rectangular box is this dictionary's note." },
  ],
  wrong: [
    { text: "Blur behind the modal with filter: blur", slug: "glassmorphism", why: "Putting filter on the whole screen behind the modal blurs that screen itself. The effect that blurs behind a panel is backdrop-filter." },
    { text: "Put grayscale on the whole card to show sold out", slug: "use-of-color", why: "Signaling state with grayscale alone means relying on color only, and the text and buttons in the card change too. Add a 'Sold out' label as well." },
  ],
  anatomy: {
    markup: ["filter: blur(4px) grayscale(0.8); — multiple functions are applied in the order written (MDN). For the area behind an element (the backdrop), use backdrop-filter (web.dev)."],
    aria: ["Filters only change appearance. Convey the meaning of a blurred or grayed-out state (disabled, sold out) separately with text or attributes (disabled, etc.) (this dictionary's note)."],
    keyboard: ["It is a style, so keyboard behavior doesn't change. If blurred content is actually blocked, make sure it doesn't receive focus either (this dictionary's note)."],
  },
};

export default term;
