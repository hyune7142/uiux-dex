import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "menubar",
  tagline: "A horizontal row of command menus like 'File, Edit, View'",
  summary:
    "A menu row at the top of a program window that lays menu names out horizontally, like 'File, Edit, View, Help', and drops a list of commands below whichever one you open. The menu bar at the very top of a Mac screen and the top menus of web document and design tools are this. In the WAI-ARIA APG menubar pattern, as in desktop programs, Tab enters the menubar only once, ←/→ move between menu names, ↓ opens one, ↑/↓ choose commands, and Esc closes it. A website's page navigation menu is usually built as a list of links + disclosure buttons, without this arrow-key interaction.",
  usage: [
    "Apps with many commands, such as document editors, design tools and admin programs that run on the web.",
    "4–8 menu names, with group separators and keyboard shortcut hints alongside the commands.",
    "Don't use it for website navigation menus — users expect Tab to move through the links.",
  ],
  confusables: [
    { slug: "toolbar", diff: "A toolbar lays out icon buttons that run immediately when pressed. A menubar lays out menu names that open a list of commands when pressed. Both use one Tab stop + arrow-key movement." },
    { slug: "menu-button", diff: "A menu button is one button opening one menu. A menubar joins several such menus in one row, and ←/→ move straight to the neighbouring menu." },
    { slug: "mega-menu", diff: "A mega menu spreads out 'where to go' on a website widely as groups of links (Tab movement). A menubar opens 'what to do' commands as a vertical list (arrow-key movement)." },
  ],
  wrong: [
    { text: "Make a toolbar at the top", slug: "toolbar", why: "You get a row of icon buttons that run immediately when pressed. If pressing a name should open a list of commands, it's a 'menubar'." },
    { text: "Make a menubar for the top of the site", slug: "mega-menu", why: "For website navigation menus, links + disclosure buttons (mega menu or disclosure) fit better than an arrow-key menubar. Use menubar only for app command menus." },
  ],
  anatomy: {
    markup: [
      "<ul role=\"menubar\" aria-label> > <li role=\"none\"> > <button role=\"menuitem\" aria-haspopup=\"menu\" aria-expanded>. Next to it, <ul role=\"menu\">.",
      "Commands are role=\"menuitem\", on/off items are menuitemcheckbox, and pick-one items are menuitemradio.",
    ],
    aria: ["Roving tabindex: only one tabindex=\"0\" within the menubar.", "aria-expanded=\"true\" on the open menu's name. Announce keyboard shortcuts with aria-keyshortcuts."],
    keyboard: [
      "Tab: enters and leaves the menubar (stops only once). ←/→: move between menu names; if one is open, opens the neighbouring menu.",
      "↓, Enter, Space: open the menu and go to the first command. ↑/↓: move between commands; Home/End: first and last. Enter: run and close. Esc: close and return to the menu name.",
    ],
  },
  libraryNotes: {
    "mui:Menubar": "A composition example, not a component (requires installing Base UI)",
    "swiftui:CommandMenu": "macOS — inside a Scene's .commands { }",
  },
};

export default term;
