import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "surface-color",
  tagline: "The background surfaces that text and buttons sit on, and their layers",
  summary:
    "The background surface that text, icons and buttons sit on, and the layers formed when surfaces overlap. Material 3 calls surface \"A role used for backgrounds and large, low-emphasis areas of the screen,\" with the base surface, on-surface for text on top of it, and five surface containers of differing emphasis (lowest to highest) — components such as cards, sheets and dialogs use container colors. Carbon has a layering model in which \"Colors in the neutral gray palette are layered on top of each other to create depth and spatial associations\": the light themes alternate White and Gray 10 from layer to layer, and in the dark themes each added layer gets one step lighter. Atlassian calls elevations \"the layered surfaces that form the foundation of the UI\".",
  table: {
    head: ["Layer", "Carbon White theme (light)", "Carbon Gray 100 theme (dark)"],
    rows: [
      ["Base (global background)", "White", "Gray 100"],
      ["First layer", "Gray 10", "Gray 90"],
      ["Second layer", "White", "Gray 80"],
      ["Third layer", "Gray 10", "Gray 70"],
    ],
  },
  usage: [
    "Separate regions by changing the surface level by one for each overlapping surface, such as page background → card → input inside the card (Carbon layering model).",
    "In dark themes, the higher a surface sits, the lighter it is — Carbon: \"layers become one step lighter with each added layer\"; Atlassian: \"the higher the elevation, the lighter the surface looks\" (in the elevation article).",
    "Carbon: in dark themes, don't place components darker than the background (high-contrast mode is the exception). In light themes, avoid mid-tones.",
  ],
  confusables: [
    { slug: "neutral-color", diff: "Neutral colors are the gray steps (the material), and a surface is where they're painted (the face of a background, card or sheet)." },
    { slug: "elevation", diff: "Elevation is how far a surface is raised (distance on the z axis), and a surface is the color of the face itself. As in Material 3 and Carbon, height is sometimes shown by making the surface color lighter." },
    { slug: "inverse-color", diff: "A surface is a background layered in the same family as its surroundings, and an inverse color (inverse surface) is a background flipped opposite to its surroundings to create contrast (Material 3 inverse roles — e.g. snackbars)." },
  ],
  wrong: [
    { text: "Make cards darker than the background in dark mode", why: "Carbon says not to place components darker than the background in dark themes — make higher layers lighter." },
    { text: "Add shadows to the cards to separate them", slug: "elevation", why: "Shadows (elevation) are one way, but to separate surfaces on a flat screen, describe it with surface color levels." },
  ],
  anatomy: {
    markup: ["Material 3 names: surface, on-surface, on-surface-variant (less emphasized text), surface-container-lowest, low, (default), high, highest. Carbon: the $background (global background) and $layer (layered backgrounds) token sets."],
    aria: ["Check at every level that the contrast of text and icons on top holds when the surface changes (this dictionary's note)."],
    keyboard: ["It's a color, so keyboard behavior doesn't change."],
  },
};

export default term;
