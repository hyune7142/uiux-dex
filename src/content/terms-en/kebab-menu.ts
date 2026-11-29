import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "kebab-menu",
  tagline: "A three-vertical-dot (⋮) button that opens an item's 'more' actions",
  summary: "A button shaped like three vertically stacked dots (⋮). Attached to an item in a list or to a card, it opens a menu of actions for that target (Rename, Delete and so on) when pressed.",
  usage: [
    "When each list item or card has several actions and laying out buttons for all of them would be cluttered.",
    "Because it is icon-only, always give it a name such as 'More' (aria-label).",
    "Hiding even frequently used actions makes them hard to find — keep the main actions outside.",
  ],
  confusables: [
    { slug: "hamburger-menu", diff: "A kebab opens one item's 'more' actions; a hamburger (three lines) opens the whole site's menu." },
    { slug: "menu-button", diff: "A kebab menu is a menu button shaped like a three-dot icon. Its behavior and keyboard rules are the same as a menu button's." },
    { slug: "meatball-menu", diff: "A meatball (three horizontal dots ⋯) differs only in shape; its role is the same. It is usually used where there is plenty of horizontal space." },
    { slug: "swipe-actions", diff: "Swipe actions are a hidden shortcut revealed only by sliding a row. A kebab menu is visible and works from the keyboard, so it serves as their alternative." },
    { slug: "context-menu", diff: "A context menu is a hidden shortcut opened by right-click or long press. A kebab menu's three-dot button is visible, so anyone can find it." },
  ],
  wrong: [
    { text: "Add a three-line menu", slug: "hamburger-menu", why: "You get a hamburger that opens the site menu. For per-item 'more' actions, it's a kebab." },
    { text: "Three-dot button", slug: "meatball-menu", why: "It leaves out whether the dots are horizontal (meatball) or vertical (kebab), and what opens when pressed." },
  ],
  anatomy: {
    markup: ["<button aria-label=\"More\" aria-haspopup=\"menu\" aria-expanded> — the icon (⋮) is aria-hidden.", "The list it opens uses the same role=\"menu\" / \"menuitem\" as a menu button."],
    aria: ["Because it is icon-only, a name (aria-label) is essential. Several kebabs in the same list can be told apart by including the target, as in 'More for Meeting notes'."],
    keyboard: ["Same as a menu button: open with Enter / Space, move with ↑/↓, and closing with Esc returns focus to the button."],
  },
};

export default term;
