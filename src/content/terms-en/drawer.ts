import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "drawer",
  tagline: "A menu panel that slides out from the side",
  summary: "A menu panel that slides out from the side of the screen (usually the left). It holds the site's main menu and covers the screen behind when open (a modal drawer).",
  usage: [
    "To keep the main menu hidden on narrow screens such as phones and expand it on demand (together with a hamburger button).",
    "On wide screens it is also used as an always-open side menu (a standard drawer).",
    "If there are only three to five menus people move between often, a bottom tab bar is faster.",
  ],
  confusables: [
    { slug: "slide-in", diff: "Slide in is the motion of pushing in from outside; a drawer is a panel that opens from the side with that motion." },
    { slug: "bottom-sheet", diff: "A drawer is a menu panel that comes out from the side; a bottom sheet is an options panel that rises from the bottom." },
    { slug: "hamburger-menu", diff: "A hamburger is a three-line 'button'; a drawer is the 'panel' that comes out when you press it." },
    { slug: "sidebar-layout", diff: "A sidebar is always attached beside the content and doesn't cover it. A drawer comes out only when a button is pressed and covers the content. A sidebar on wide screens often turns into a drawer on narrow screens." },
    { slug: "side-sheet", diff: "A side sheet also comes out from the side, but it holds supporting content for the current screen, such as details or filters, not a menu." },
    { slug: "side-navigation", diff: "Side navigation is always open beside the content. A drawer comes out only when a button is pressed and covers the content (side navigation sometimes turns into a drawer on narrow screens)." },
    { slug: "backdrop", diff: "A backdrop is the dark layer laid over the content when the drawer opens. The drawer is the menu panel that comes out on top of it." },
  ],
  wrong: [
    { text: "Show the menu as a sheet", slug: "bottom-sheet", why: "You get a bottom sheet that rises from the bottom. If it's a menu panel that comes out from the side, it's a drawer." },
    { text: "Make a hamburger", slug: "hamburger-menu", why: "You may get only the button, without the panel that expands. Say it all: 'pressing the hamburger button opens a drawer'." },
  ],
  anatomy: {
    markup: [
      "Modal drawer: open a <dialog> with showModal() and attach it to the side of the screen.",
      "The menu is a list of links inside <nav aria-label>. The current page gets aria-current=\"page\".",
    ],
    aria: [
      "aria-expanded and aria-controls (or aria-haspopup=\"dialog\") on the opening button.",
      "Name the drawer with aria-labelledby or aria-label ('Menu').",
    ],
    keyboard: ["On open, focus moves into the drawer, and Tab cycles only within it (when modal).", "Esc closes it and returns focus to the opening button."],
  },
  libraryNotes: {
    "shadcn:Sidebar (collapsible=\"offcanvas\")": "A sidebar that slides in from the left or right",
    "shadcn:Drawer": "By default a panel that rises from the bottom (this dictionary's bottom sheet). Not a menu panel.",
    "antd:Drawer": "A side panel for forms and sub-tasks (this dictionary's side sheet). Not a menu panel.",
  },
};

export default term;
