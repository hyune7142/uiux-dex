import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "context-menu",
  tagline: "A list of actions that appears in place on right-click or long press",
  summary:
    "A list of actions that appears right where you are when you right-click on a target (long-press on a phone), with no visible button. On a file you get 'Rename, Copy, Delete'; on a photo, 'Save, Share' — actions that fit the target you pressed. Because it is a hidden shortcut, the same actions are also provided as visible buttons or menus. From the keyboard it opens with Shift+F10 or the Menu key.",
  usage: [
    "On desktop-style screens where each target — a file, a photo, a table cell — has several actions.",
    "Only as a 'shortcut' to frequently used actions. A feature that exists only in a context menu will be found by no one.",
    "Block the browser's default right-click menu (copy, open in new tab) only where truly necessary.",
  ],
  confusables: [
    { slug: "menu-button", diff: "A menu button is opened by pressing a visible button. A context menu has no button; it opens in place (at the pointer) by right-clicking or long-pressing on the target." },
    { slug: "kebab-menu", diff: "A kebab menu's three-dot button is visible, so even first-time users find it. A context menu is a hidden shortcut, so place it together with a visible path such as a kebab menu." },
    { slug: "swipe-actions", diff: "Swipe actions reveal one or two hidden buttons when you slide a row sideways. A context menu brings up the whole list of actions on long press or right-click." },
    { slug: "popover", diff: "A popover is a small panel that holds any content next to a button when you press it. A context menu holds only action items, chosen with the arrow keys." },
  ],
  wrong: [
    { text: "Add a menu button to files", slug: "menu-button", why: "A visible button appears on every row, and right-click still brings up the browser menu. If it appears on right-click, say 'context menu'." },
    { text: "Popover on right-click", slug: "popover", why: "You get a panel of arbitrary content that may lack arrow-key navigation. If it's a list of actions, say 'context menu'." },
  ],
  anatomy: {
    markup: ["On the target's contextmenu event → preventDefault, then show a role=\"menu\" list at the pointer coordinates.", "If it hits the edge of the screen, flip it inward so all of it stays visible."],
    aria: ["The menu is role=\"menu\" + aria-label; items are role=\"menuitem\".", "Because it is a hidden feature, also provide the same actions as visible buttons."],
    keyboard: ["Shift+F10 or the Menu (≣) key opens the menu for the focused target.", "↑/↓ and Home/End move, Enter runs, Esc closes and returns focus to the target."],
  },
};

export default term;
