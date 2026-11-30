import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "color-picker",
  tagline: "An input for choosing a color from swatches or a color area",
  summary:
    "An input for choosing a color. It commonly shows a few predefined swatches and, when more is needed, opens a detailed picker with a color area, a hue slider and a #code field. The browser's <input type=\"color\"> opens the operating system's color selection window. Give each swatch a color name so the swatches aren't distinguished by color alone.",
  usage: [
    "Label and calendar colors, a theme's accent color, a drawing tool's brush color.",
    "In most cases 6–10 swatches are enough. Letting people choose any color easily produces combinations where text can't be seen.",
    "Give each swatch a name ('Sky blue') as its aria-label, and show the chosen one not only by color but with a ✓ mark (WCAG 1.4.1).",
  ],
  confusables: [
    { slug: "picker", diff: "A picker is an input for choosing a value such as a time from spinning wheel columns. A color picker is a dedicated input for choosing a 'color' from swatches or a color area." },
    { slug: "radio-button", diff: "A color picker that chooses one of a few swatches is a radio group underneath. A radio button shows itself as a circle and text; a color picker shows the color square itself." },
    { slug: "color-palette", diff: "A color picker is an input UI where the user chooses a color (the alias 'palette' refers to its swatch squares), while a color palette is the set of colors and steps the designer decided to use in the product." },
  ],
  wrong: [
    { text: "Add a color picker wheel", slug: "picker", why: "It's easily taken as a 'picker' like a time wheel, or you get just a big color area on its own. Say whether swatches or a color area come first." },
    { text: "Make color radio buttons", slug: "radio-button", why: "You get a list of circles with text like 'Red' next to them, which makes the colors hard to compare by eye. If you want color squares, say 'color picker (swatches)'." },
  ],
  anatomy: {
    markup: [
      "Swatches: role=\"radio\" squares inside a role=\"radiogroup\" (or <input type=\"radio\"> + a color label).",
      "Detailed: a color area (saturation and brightness) + a hue slider + a #code field. Simply, <input type=\"color\">.",
    ],
    aria: [
      "Each square has a color name (aria-label); the chosen square has aria-checked.",
      "Show the chosen state with a border or ✓ as well. Don't signal it with color alone (WCAG 1.4.1).",
    ],
    keyboard: ["Tab: once to the swatch group. ←/→/↑/↓: move and select immediately. Space: select the current square."],
  },
};

export default term;
