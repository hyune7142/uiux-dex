import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "outlined-filled-icons",
  tagline: "Icons drawn as lines only, and icons with their insides filled",
  summary:
    "Keeping the same icon in two forms — drawn with lines only and with the inside filled — and switching between them depending on state. Apple's HIG says \"Outline is the most common variant in SF Symbols. An outlined symbol has no solid areas, resembling the appearance of text\", and that most symbols also have a fill variant you can use to show selection. Material 3 says \"Fill gives you the ability to transition from a more outlined style to a reversed or more filled style\", that it can convey unfilled and filled states, and gives the example of using it for selected and unselected items in bottom navigation. Fluent says Regular icons are for wayfinding and choosing actions, and Filled icons are for highlighting selected states or for small spots that need a bit more weight.",
  usage: [
    "Tab bars and bottom navigation: the chosen tab is filled, the rest are outlined (Material 3, Apple fill variant, Fluent Filled = highlighting selection).",
    "States you turn on and off, like favorites or likes: off is outlined, on is filled (Material 3: switching between unfilled and filled states).",
    "Material 3: outlined icons are light and clean, so they suit dense UIs.",
  ],
  confusables: [
    { slug: "icon-stroke-weight", diff: "Outlined vs. filled is a variant about whether an icon's inside is filled, and stroke weight is how thick the line is — Material 3 treats the two (fill and weight) as separate axes of an icon." },
    { slug: "icon-button", diff: "An icon button is a pressable component with only an icon, and outlined/filled is a shape variant of that icon — you can show an icon button's on state with the filled form (this dictionary's note)." },
    { slug: "illustration", diff: "An illustration is a large picture that explains an idea or situation, and an icon is a small symbol for an action or object (this dictionary's note)." },
    { slug: "icon", diff: "An icon is the small pictorial symbol itself (the broader concept), and outlined and filled icons are two ways of drawing it." },
  ],
  wrong: [
    { text: "Just change the icon color for the selected tab", why: "Then color alone signals the state. Using the fill variant as well means people can tell even when colors are hard to distinguish (Apple: show selection with the fill variant)." },
  ],
  anatomy: {
    markup: ["Keep the two shapes separate (two SVGs), or with a variable icon font like Material Symbols use font-variation-settings: \"FILL\" 0 → 1 (the Material 3 Fill axis, 0 to 1)."],
    aria: ["A change in fill is a visual signal — also announce the state with aria-pressed, aria-selected or aria-current (this dictionary's note)."],
    keyboard: ["It's the shape of an icon, so keyboard behavior doesn't change."],
  },
};

export default term;
