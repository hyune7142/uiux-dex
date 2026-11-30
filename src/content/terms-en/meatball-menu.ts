import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "meatball-menu",
  tagline: "A button with three horizontal dots (⋯) that opens more actions",
  summary: "A button shaped like three dots laid out horizontally (⋯). It does the same job as a kebab menu and differs only in being horizontal — pressing it opens a menu of more actions for that item.",
  usage: [
    "The 'more' option in places with plenty of horizontal room, like a card's header row or the top of a post.",
    "Within one screen, settle on either kebab (vertical) or meatball (horizontal) — mixing them makes them look like different features.",
    "It is icon-only, so always give it a 'More' name (aria-label).",
  ],
  confusables: [
    { slug: "kebab-menu", diff: "A meatball is three horizontal dots (⋯), a kebab is three vertical dots (⋮). The role is the same; only the shape differs." },
    { slug: "menu-button", diff: "A meatball menu is a menu button in the shape of a three-horizontal-dots icon. Its keyboard rules are the same as a menu button's." },
  ],
  wrong: [
    { text: "Three-dot menu", slug: "kebab-menu", why: "It tends to come out vertical (kebab). If you need horizontal, say 'meatball (three horizontal dots)'." },
    { text: "Just add a more icon", slug: "menu-button", why: "You may get a decorative icon that opens nothing when pressed. Specify the menu button behavior too." },
  ],
  anatomy: {
    markup: ["<button aria-label=\"More\" aria-haspopup=\"menu\" aria-expanded> — the icon (⋯) is aria-hidden.", "The list that opens is role=\"menu\" / \"menuitem\"."],
    aria: ["It needs a name. For several meatballs on the same screen, include the target, like 'More post options'."],
    keyboard: ["Same as a menu button: Enter, Space or ↓ opens it, ↑/↓ moves, and Esc closes it with focus back on the button."],
  },
};

export default term;
