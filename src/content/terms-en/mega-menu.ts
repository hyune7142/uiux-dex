import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "mega-menu",
  tagline: "A large menu that opens from the main menu showing many groups in one panel",
  summary:
    "A navigation menu where opening one item of the site header's main menu reveals a wide panel showing the submenus all at once in several groups (a heading + a list of links). Like a store's 'Categories', it lets a large number of subitems be seen at a glance without scrolling. Nielsen Norman Group says to decide the groups with methods such as card sorting and to keep group headings short and distinct from each other, and that when opening on hover you should wait about 0.5 seconds before opening and also wait 0.5 seconds after the pointer leaves before closing (to prevent accidental opening as the pointer passes by). Build it as a 'disclosure button that opens on press' so it opens with a keyboard and touch too.",
  usage: [
    "The main menu of stores, portals and institutional sites with many subcategories.",
    "Order groups by task sequence or importance, with the most important group at the top left. Don't put the same link in two groups.",
    "Don't hide a search box or complex inputs inside a mega menu. Keep it simple with only links and group headings.",
  ],
  confusables: [
    { slug: "menu-button", diff: "A menu button is a menu for choosing 'what to do with this thing' (edit, delete) in a single vertical column. A mega menu spreads 'where to go' wide as several groups of links." },
    { slug: "header", diff: "A header is the whole top strip with the logo and main menu. A mega menu is the large panel that opens below when one item of that main menu is pressed." },
    { slug: "menubar", diff: "A menubar is a row of menus for choosing application commands like 'File, Edit, View' (moved through with arrow keys). A mega menu is a website's groups of links, so you pass through the links with Tab." },
    { slug: "category-page", diff: "A category page is a single screen holding subcategories as photo tiles. A mega menu is a menu that opens from the header and shows the subcategories all at once." },
  ],
  wrong: [
    { text: "Make a categories dropdown menu", slug: "menu-button", why: "You get a single vertical menu, and dozens of subcategories scroll in a long list. To spread them wide by group, say 'mega menu'." },
    { text: "Make a menubar at the top", slug: "menubar", why: "You get an application-style menu with role=\"menubar\", and links can only be reached with arrow keys. For a website navigation menu, say 'disclosure button + groups of links'." },
  ],
  anatomy: {
    markup: [
      "<nav aria-label=\"Main\"> > <ul> > <li> containing a disclosure <button> and a panel (<div id>). Inside the panel, each group has a heading + a <ul> of links.",
      "The panel floats over the content at full width below the header (it doesn't push the page content down).",
    ],
    aria: [
      "aria-expanded and aria-controls on the disclosure button. Don't use menu/menuitem roles (it's a list of links, so use the APG disclosure navigation approach).",
      "aria-current=\"page\" on the link for the page currently being viewed.",
    ],
    keyboard: [
      "Reach the button with Tab and open it with Enter or Space. Tab moves through the links in the open panel in order.",
      "Esc closes the panel and returns focus to the disclosure button. When Tab moves out of the panel, close it.",
    ],
  },
};

export default term;
