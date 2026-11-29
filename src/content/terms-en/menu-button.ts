import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "menu-button",
  tagline: "A button that opens a list where you choose something to do",
  summary: "A button that opens a list of actions (a menu) when pressed; choosing one runs that action right away. Unlike a dropdown, which enters a value, it is for choosing 'what to do'.",
  usage: [
    "When one item has several actions, such as edit, duplicate and delete, but there is no room to lay out every button.",
    "Keep the one or two most-used actions outside as buttons and put only the rest in the menu.",
    "A menu button made with a three-dot icon is commonly called a kebab menu.",
  ],
  confusables: [
    { slug: "dropdown", diff: "A menu button runs the chosen action right away; a dropdown holds a chosen value until you save or submit." },
    { slug: "kebab-menu", diff: "A kebab menu is one form of menu button, made with a three-dot icon." },
    { slug: "popover", diff: "A menu holds only action items, chosen with the arrow keys. A popover is a small window that holds any content, such as checkboxes or text." },
    { slug: "meatball-menu", diff: "A meatball menu is a menu button shaped as a horizontal three-dot icon." },
    { slug: "floating-action-button", diff: "A floating action button floats in a corner of the screen and performs one primary action directly; a menu button expands so you can choose one of several actions." },
    { slug: "split-button", diff: "With a split button, pressing the left part runs the default action right away and only the ▾ on the right opens a menu. A menu button only opens a menu when pressed." },
    { slug: "speed-dial", diff: "A speed dial sends small action buttons rising above a floating round button. A menu button expands a text list downward in place." },
    { slug: "context-menu", diff: "A context menu has no visible button; it appears in place on right-click or long-press on the target. A menu button opens from a visible button." },
    { slug: "mega-menu", diff: "A mega menu lays out 'where to go' on a website broadly as several groups of links. A menu button chooses 'what to do' from a single vertical list." },
    { slug: "menubar", diff: "A menubar works like several menu buttons joined in a row, moving to the neighboring menu with ←/→. A menu button is one button with one menu." },
  ],
  wrong: [
    { text: "Add an edit/delete dropdown", slug: "dropdown", why: "You get a value-picking <select>, an awkward screen where you have to press 'Apply' after choosing." },
    { text: "The window that opens when you press the three dots", slug: "popover", why: "It may be built as a popover that holds any content, missing arrow-key navigation. If it's a list of actions, say 'menu button'." },
  ],
  anatomy: {
    markup: [
      "<button aria-haspopup=\"menu\" aria-expanded aria-controls> + role=\"menuitem\" items inside a role=\"menu\" list.",
      "Menu items are actions, not page navigation. A set of navigation links should be built as navigation (a disclosure).",
    ],
    aria: [
      "The open state is announced by the button's aria-expanded.",
      "Only one item in the menu holds focus at a time (roving tabindex or aria-activedescendant).",
    ],
    keyboard: [
      "Enter, Space or ↓: open and focus the first item. ↑/↓: move between items; Home/End: first and last.",
      "Enter: run and close. Esc: close and return focus to the button. Tab: close the menu and move to the next element.",
    ],
  },
};

export default term;
