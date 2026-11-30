import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "icon",
  tagline: "A small pictorial symbol that conveys one meaning at a glance",
  summary:
    "A symbol that represents one function, object or state as a small picture. Apple HIG: an effective icon is a graphic that expresses a single concept in ways people instantly understand — interface icons are \"also called glyphs\" and, unlike app icons, are simple. Carbon: icons are visual symbols that represent ideas, objects or actions; they convey meaning, signal that something can be pressed and draw attention.",
  table: {
    head: ["To decide", "Sources' guidance"],
    rows: [
      ["Shape", "Keep it very simple, and match size, level of detail, stroke weight and perspective across all icons in the app (HIG)"],
      ["Size", "The 16px artboard is the default, with 20, 24 and 32px too — keep sizes consistent within a product (Carbon)"],
      ["Color · contrast", "A single color, the same 4.5:1 contrast as text, matched to the color of the text placed with it (Carbon)"],
      ["Tappable icons", "A touch area of 44px or more — extend it with padding (Carbon)"],
      ["Format · alt text", "Vector (PDF, SVG), and alternative text (an accessibility description) for custom icons (HIG)"],
    ],
  },
  usage: [
    "In buttons, menus, tabs and list rows, they support or replace text to convey meaning quickly.",
    "HIG: match icon weight to the weight of the adjacent text, and center asymmetric icons optically.",
    "Flip icons that indicate reading direction in RTL (HIG).",
  ],
  confusables: [
    { slug: "outlined-filled-icons", diff: "Outlined and filled icons are the two branches of how icons are drawn (style), while icon is the parent concept (the small pictorial symbol itself)." },
    { slug: "icon-button", diff: "An icon button is a pressable button holding only an icon (a component), while an icon is a pictorial symbol used anywhere — buttons, tabs, lists." },
    { slug: "illustration", diff: "An illustration is a large picture that conveys a mood or story, while an icon is a small, simple symbol that conveys one meaning." },
    { slug: "icon-stroke-weight", diff: "Icon stroke weight is one rule for matching the thickness of icon lines, while an icon is what those rules apply to." },
  ],
  wrong: [
    { text: "Add an icon button", slug: "icon-button", why: "You get a pressable button. If you only want a picture next to text that supports its meaning, say 'icon'." },
    { text: "Add a cute picture", slug: "illustration", why: "You may get a large illustration. For a small, simple symbol, say 'icon'." },
  ],
  anatomy: {
    markup: ["Inline <svg> (or an icon font or <img>). Size it with width and height attributes or 1em (this dictionary's note)."],
    aria: ["With text, aria-hidden=\"true\". If there's only an icon, give the button or link that holds it a name (aria-label) (this dictionary's note). HIG: alternative text for custom icons."],
    keyboard: ["The icon itself doesn't take focus. If it can be pressed, wrap it in a button or link (this dictionary's note)."],
  },
  libraryNotes: {
    "radix:AccessibleIcon": "A tool that gives an icon an accessible name (label)",
  },
};

export default term;
