import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "corner-radius",
  tagline: "The value of how round to cut the corners",
  summary:
    "A value setting how round to cut the corners of a rectangular element. CSS border-radius \"rounds the corners of an element's outer border edge\"; one radius makes circular corners, and two make elliptical corners (MDN). Design systems set this as steps (tokens) and use different ones for each component, but the values differ by source — Material 3 has 10 steps from 0 to 'fully round', Fluent uses 4px as the default for most things, and Atlassian has 2px to 16px plus 999px (fully round).",
  table: {
    head: ["Source", "Steps and values", "Where"],
    rows: [
      ["Material 3", "None 0 · 4 · 8 · 12 · 16 · 20 · 28 · 32 · 48dp · Full", "Buttons map to Full by default. Be careful with large and Full corners on information-dense components like cards"],
      ["Fluent 2", "None 0 · Small 2 · Medium 4 · Large 8 · X-Large 12px · Circle 50%", "4px for most things, 2px for things smaller than 32px, 8 or 12px for large components. Components touching the screen edge aren't rounded"],
      ["Atlassian", "xsmall 2 · small 4 · medium 6 · large 8 · xlarge 12 · xxlarge 16 · full 999px", "Buttons and inputs medium, cards and menus large, modals xlarge, avatars full. Focus rings +2px"],
    ],
  },
  usage: [
    "Nested corners (an inner box inside an outer box): Material 3 says using the same radius looks unbalanced, and to match them with 'outer radius − inner padding = inner radius' (e.g. 48 − 14 = 34dp, optical roundness).",
    "Between several elements that are joined (the two sides of a split button, etc.), don't round the inner corners so no awkward gaps appear (Fluent). Material 3 uses asymmetric corners (inner corners) for joined items like menus and split buttons.",
    "The focus ring sits 2px away from the element, with a radius matched to the element's radius +2px (Atlassian).",
  ],
  confusables: [
    { slug: "pill-shape", diff: "Corner radius is the whole range of how round something is, and a pill shape is its end value — the shape rounded all the way so the short sides become full semicircles (Material 3 Full, Atlassian radius.full)." },
    { slug: "border", diff: "A border is the boundary line (width and color), and corner radius is the shape of that boundary's corners. Because the CSS name is border-radius it's confusing, but the background and shadow get rounded even without a border (this dictionary's note)." },
  ],
  wrong: [
    { text: "Round everything the same 16px", why: "Design systems divide radius steps by size and role. Nested boxes look unbalanced with the same value (Material 3)." },
    { text: "Make the button corners fully round (rounded)", slug: "pill-shape", why: "Rounded all the way, it's a pill shape. Saying just 'rounded' doesn't decide how many px." },
  ],
  anatomy: {
    markup: ["border-radius: 8px; for different corners, border-top-left-radius and so on; for ellipses, separate the horizontal and vertical radii with '/' (MDN)."],
    aria: ["Shape doesn't appear in the accessibility tree. Match the focus ring radius to the element radius +2px (Atlassian). The reason — so the rounded corners and the focus outline don't look misaligned or clipped — is this dictionary's note."],
    keyboard: ["It's styling, so keyboard behavior doesn't change."],
  },
};

export default term;
