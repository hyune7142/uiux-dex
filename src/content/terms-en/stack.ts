import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "stack",
  tagline: "A frame that stacks children in one direction with equal spacing",
  summary:
    "A layout frame that stacks child elements in a single vertical (or horizontal) line and sets the spacing between them with one value. Atlassian: a stack uses flexbox to handle the vertical layout of direct children, setting alignment and the spacing between children (design tokens) — horizontal is Inline. Primer: Stack is a layout component that creates responsive horizontal and vertical flows, \"A simple container with gaps between items.\"",
  table: {
    head: ["Design system", "Direction · spacing · alignment"],
    rows: [
      ["Atlassian Stack / Inline", "Stack is vertical, horizontal is Inline. space (token) · alignInline · alignBlock"],
      ["Primer Stack", "direction (vertical · horizontal), gap (condensed to reduce, none to remove), align, justify (space-between, etc.)"],
    ],
  },
  usage: [
    "Things stacked with equal spacing, like form fields, text inside a card and settings rows.",
    "Set the spacing with one gap on the parent rather than margins on the children, so spacing doesn't break when items are added or removed (this dictionary's note).",
    "Pick spacing values from the spacing scale (tokens) — Atlassian's space is a design token.",
  ],
  confusables: [
    { slug: "grid-system", diff: "A grid system divides space in two directions, rows and columns, while a stack is a frame that stacks in only one direction." },
    { slug: "spacing-scale", diff: "A spacing scale is the list of spacing values you can use, while a stack is a layout frame that picks one of those values and places it evenly between children." },
  ],
  wrong: [
    { text: "Give each element margin-bottom 16px", why: "Space remains under the last item too, and hiding an item throws the spacing off. Say 'stack', which sets spacing with the parent's gap." },
    { text: "Lay it out with a grid", slug: "grid-system", why: "You may get a grid with several columns. If you only want to stack things in one line, say 'vertical stack'." },
  ],
  anatomy: {
    markup: ["display: flex; flex-direction: column | row; gap: <spacing>. For a list, make the <ul> the stack (this dictionary's note)."],
    aria: ["It's a layout frame, so no ARIA is needed. Keep the visual order the same as the document order (this dictionary's note)."],
    keyboard: ["There's no keyboard interaction. Changing only the visual order with flex order or row-reverse puts it out of step with the Tab order (this dictionary's note)."],
  },
};

export default term;
