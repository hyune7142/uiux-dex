import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "border",
  tagline: "A line that draws a surface's boundary — width and color",
  summary:
    "A line that draws the boundary of a surface or component. Atlassian says borders \"define boundaries and add emphasis\", with width tokens setting how prominent a border is and color tokens setting its meaning — 1px by default, 2px for the selected state, and a 2px focus ring. Fluent says \"Borders identify the bounding container on unfilled shapes, like cards\", and sets stroke thickness to Thin 1px, Thick 2px, Thicker 3px (4 on mobile) and Thickest 4px (6 on mobile).",
  table: {
    head: ["Source", "Width", "Use"],
    rows: [
      ["Atlassian", "border.width 1px", "The default for all component borders and dividers"],
      ["Atlassian", "border.width.selected 2px", "Selected things (active tab, selected item) — paired with color.border.selected"],
      ["Atlassian", "border.width.focused 2px", "Focus ring — paired with color.border.focused"],
      ["Fluent 2", "Thin 1 · Thick 2 · Thicker 3/4 · Thickest 4/6px (web/mobile)", "Pick the width to match the element's size — an avatar's activity ring is 2px when small and 4px when large"],
    ],
  },
  usage: [
    "The boundary of unfilled cards, around input fields, and dividers (Atlassian: the default width is the same for dividers).",
    "Showing state: the selected state changes both width and color — Atlassian says to check the selected and focused states separately, and that each stays visible when they overlap.",
    "When a subtle background color alone doesn't show the boundary, pair it with an emphasis border to reach 3:1 contrast (Atlassian).",
    "Atlassian says not to overuse elevation (raised) and to group things with borders or spacing when that's enough. Flat cards are the default surface + a border.",
  ],
  confusables: [
    { slug: "divider", diff: "A divider is a single line (a component) that separates content, while a border is a boundary that surrounds a surface. Atlassian uses the same default width (1px) for both." },
    { slug: "shadow", diff: "A border shows a boundary with a line, and a shadow shows elevation with a soft spread. Fluent says that on Windows it uses a stroke instead of the short shadow that defines edges (key)." },
    { slug: "corner-radius", diff: "Corner radius is the shape of the boundary's corners; a border is the width and color of the boundary line." },
    { slug: "brutalism", diff: "Neo-brutalism uses thick borders, instead of shadows and gradients, as the main way of creating structure (NN/g)." },
    { slug: "icon-stroke-weight", diff: "Icon stroke weight is the thickness of the lines that draw an icon, while a border is a line around a surface (this dictionary's note)." },
  ],
  wrong: [
    { text: "Use the same focus border on the selected card", slug: "focus-visible", why: "Atlassian separates the selected and focused states into different token pairs, and says the selected indication must remain when the selected item receives focus." },
    { text: "Separate the cards with borders between them", slug: "divider", why: "If it's a single line separating content, that's a divider. To wrap around a surface, it's a border." },
  ],
  anatomy: {
    markup: ["border: 1px solid <color> — use width tokens paired with color tokens (Atlassian). Focus rings are often drawn with outline (+ outline-offset), which doesn't push the layout (this dictionary's note)."],
    aria: ["Borders needed to identify a component need at least 3:1 against adjacent colors (WCAG 1.4.11 — Atlassian also says 3:1)."],
    keyboard: ["The focus ring shows where you are as you move with Tab (Atlassian border.width.focused)."],
  },
};

export default term;
