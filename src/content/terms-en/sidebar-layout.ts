import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "sidebar-layout",
  tagline: "A vertical menu always attached to the side of the screen + the main content",
  summary:
    "A layout that keeps a vertical strip holding a menu or list always attached to one side of the screen (usually the left) and puts the main content in the remaining wide area. The menu sits alongside the content instead of covering it, so it's used for apps, admin screens and documentation sites where people move between many sections often. Apple HIG says a sidebar takes up a lot of horizontal and vertical space, so in tight spaces a smaller control such as a tab bar is better, and that it should be collapsible but not hidden from the start. Material has the 'navigation rail', a collapsed form with only icons left.",
  usage: [
    "Wide screens of work apps, dashboards and documentation sites with many menu items that people move between often.",
    "A collapse button shrinks it to a narrow strip (rail) with only icons, widening the content. On narrow screens, switch it to a drawer opened by pressing a button.",
    "Keep the sidebar to two levels at most. If it goes deeper, use a master-detail structure with one more list column (Apple HIG).",
  ],
  confusables: [
    { slug: "drawer", diff: "A drawer is a panel that slides out from the screen edge only when a button is pressed, and covers the content. A sidebar is always attached beside the content and doesn't cover it. On narrow screens a sidebar often turns into a drawer." },
    { slug: "holy-grail-layout", diff: "The holy grail layout is a whole-page frame with three columns between a header and footer: a left menu, the main content in the middle and a right secondary column. A sidebar layout is a two-column arrangement of one menu strip + the content." },
    { slug: "list-detail", diff: "Master-detail is a structure that shows, on the right, the content of the item chosen from a list on the left, and the left side is data (emails, conversations). A sidebar is a menu for choosing a section of the app. Like a mail app, sidebar + list + detail are sometimes used together as three columns." },
    { slug: "dashboard-layout", diff: "A dashboard layout is a type of screen that gathers numbers and charts on one screen, and a sidebar is the section menu commonly attached beside that dashboard." },
    { slug: "side-navigation", diff: "Side navigation is the link list component (groups, collapsing, current page) that goes in the side column. A sidebar layout is the placement of 'side column + content'." },
    { slug: "landmarks", diff: "Landmarks are not a layout but a role marking. A sidebar's menu strip is marked as navigation and the content as main — this dictionary's note." },
    { slug: "responsive-layout", diff: "A responsive layout is the rule for changing the arrangement by screen width. Nielsen Norman Group gives the example of a left-side menu collapsing under a hamburger icon at a breakpoint." },
  ],
  wrong: [
    { text: "Make a menu that comes out from the side", slug: "drawer", why: "You get a drawer that only slides out when a button is pressed and covers the content. For a menu that is always attached, say 'sidebar'." },
    { text: "Put a hamburger menu on the left", slug: "hamburger-menu", why: "The menu hides behind a three-line button. On wide screens a sidebar that keeps the menu always open is easier to find things in." },
  ],
  anatomy: {
    markup: [
      "display: grid; grid-template-columns: 240px 1fr (72px 1fr when collapsed). The menu is a <ul> inside <nav aria-label=…>.",
      "The collapse button is <button aria-expanded aria-controls=menu id>. Even when the labels are hidden in the collapsed state, keep the links' accessible names (aria-label or sr-only text).",
    ],
    aria: [
      "aria-current=\"page\" on the current page's link.",
      "If there are several navs, distinguish them with aria-label (main menu, documentation contents). When only icons show, supplement the names with tooltips.",
      "Under the reduced motion setting, switch between collapsed and expanded immediately, without movement.",
    ],
    keyboard: [
      "Tab passes through the collapse button and menu links in order. Press the collapse button with Enter or Space.",
      "The menu is a list of links, so don't build separate arrow-key controls (don't use the APG menu role).",
    ],
  },
  libraryNotes: {
    "shadcn:Sidebar": "The SidebarMenu inside it is closer to this dictionary's side navigation",
  },
};

export default term;
