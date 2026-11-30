import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "pill-shape",
  tagline: "A rectangle rounded all the way so its short sides become semicircles",
  summary:
    "A shape where the corners of a wide rectangle are rounded all the way so both ends become semicircles. Fluent counts it as one of the four basic shapes for components (rectangle, circle, pill, beak), and says \"A pill can represent paths like a slider's track or a toggle's channel. Pills can also show tags, keywords, or a selection in a list.\" Atlassian's radius.full (999px) is a fully rounded radius used for circular elements such as avatars and for \"pill-shaped elements\". The last step of the Material 3 corner scale, 'Full' (fully rounded corners), is the same shape, and buttons are mapped to Full by default.",
  usage: [
    "Tracks and channels: slider tracks, toggle channels (Fluent).",
    "Small labels: tags, keywords, selected items in a list (Fluent), emoji reactions (Atlassian full).",
    "Buttons: Material 3 buttons default to Full — to make them less round, remap the token to another step such as small or medium.",
    "In CSS, a large value of at least half the height (e.g. 999px) always gives a pill even when the height changes (Atlassian 999px — why it's a large value is this dictionary's note). 50% gives an ellipse when width and height differ (MDN: percentages refer to the width and height separately).",
  ],
  confusables: [
    { slug: "corner-radius", diff: "Corner radius is the whole range of roundness values (from 0), and a pill shape is its end value — rounded until the short sides become semicircles." },
    { slug: "chip", diff: "A chip is a small button component for choosing or filtering. Chips are often pill-shaped, but a pill shape is a shape name, not a component, so it's used in many places — Fluent puts it on tracks, tags and selected items (buttons are rectangles), and Material 3 makes Full the button default." },
  ],
  wrong: [
    { text: "Give the button border-radius 50% to make a pill", why: "50% refers to the width and height separately, so a wide button becomes an ellipse (MDN). For a pill, give a length value of at least half the height (e.g. 999px)." },
    { text: "Make the cards fully rounded like pills too", slug: "corner-radius", why: "Material 3: \"Be careful not to apply large or full corners to information-dense components, such as cards\"." },
  ],
  anatomy: {
    markup: ["border-radius: 9999px (or at least half the height) — this dictionary's note. Atlassian's radius.full value is 999px."],
    aria: ["Shape conveys no meaning. Whether a pill-shaped tag can be pressed or not is conveyed by its role (button, link or plain text) (this dictionary's note)."],
    keyboard: ["It's a style, so keyboard behavior doesn't change. Draw the focus ring in the same pill shape (Atlassian: the focus ring radius is the element's radius + 2px)."],
  },
};

export default term;
