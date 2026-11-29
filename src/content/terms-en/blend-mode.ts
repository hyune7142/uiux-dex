import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "blend-mode",
  tagline: "Which math mixes the top color with the color beneath",
  summary:
    "Deciding how the color of an element on top mixes with the color behind it. web.dev says blend modes \"are commonly used in design tools such as Photoshop\" to create a compositional effect by mixing colors from two or more layers, and that CSS has mix-blend-mode, which blends the whole element, and background-blend-mode, which blends an element's backgrounds with each other. MDN says mix-blend-mode \"sets how an element's content should blend with its backdrop — the content rendered behind the element within the same stacking context\", and CSS-Tricks adds that giving a blend mode any value other than normal creates a new stacking context.",
  table: {
    head: ["Mode", "Result (web.dev)"],
    rows: [
      ["normal", "Default — no blending"],
      ["multiply", "Like stacking several transparent films — white is transparent, black stays black, usually darker"],
      ["screen", "The opposite of multiply — usually lighter"],
      ["overlay", "A combination of multiply and screen — dark backdrops get darker, light ones lighter, 50% gray is unchanged"],
      ["darken / lighten", "Compares the two colors per channel and picks the darker (lighter) one"],
      ["difference", "Like a photo negative — identical colors become black, differences are inverted"],
      ["luminosity", "The top layer's luminosity + the back layer's hue and saturation (the opposite of color)"],
    ],
  },
  usage: [
    "Overlay a color layer on a photo to make a two-tone (duotone) image (web.dev).",
    "Blend an image with a white background using multiply so the background looks transparent (web.dev).",
    "Make large headline text blend with the background behind it (CSS-Tricks).",
    "Values in MDN's list: normal, multiply, screen, overlay, darken, lighten, color-dodge, color-burn, hard-light, soft-light, difference, exclusion, hue, saturation, color, luminosity and more.",
  ],
  confusables: [
    { slug: "css-filter", diff: "A CSS filter changes the color or blur of the element alone (grayscale, brightness, blur). A blend mode is math between the element's color and the color behind it, so the result depends on what is behind." },
    { slug: "glassmorphism", diff: "Glassmorphism lets the background show through with translucency + background blur. A blend mode doesn't blur; it mixes the top and bottom colors with math. Apple HIG lists blur, vibrancy and blending modes side by side as standard materials and effects that convey the structure of content beneath Liquid Glass." },
  ],
  wrong: [
    { text: "Blend the photo blue with filter", slug: "css-filter", why: "filter changes the photo's color on its own (hue-rotate, etc.). 'Mixing' with another color layer is a blend mode." },
    { text: "Multiply the headline text too", why: "The text also blends with what's behind, changing color and making contrast hard to predict. Separate the layer to blend from the text layer (this dictionary's note)." },
  ],
  anatomy: {
    markup: [
      "mix-blend-mode: multiply; — blends the whole element (including pseudo-elements) with what's behind. background-blend-mode — blends an element's multiple backgrounds with each other (web.dev).",
      "Blending reaches only as far as the same stacking context (MDN). isolation: isolate creates a new stacking context so the element doesn't blend with layers behind it outside that context (web.dev).",
    ],
    aria: ["The blended color depends on what's behind, so check the contrast of text on top on the real screen (this dictionary's note)."],
    keyboard: ["It is a style, so keyboard behavior doesn't change."],
  },
};

export default term;
