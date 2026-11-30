import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "side-navigation",
  tagline: "A vertical list of section links at the side (with groups and collapsing)",
  summary:
    "A navigation component that lines up an app's or site's section links vertically at the side of the screen. Links are split into groups (child links under a heading), groups can be collapsed and expanded by pressing them, and the current page is highlighted. If the sidebar layout is the placement 'side column + main content', the side navigation is the menu component itself that goes in that side column. Material 3's 'navigation rail' is a narrow form that keeps only icons and short labels, and this dictionary treats it as one kind of side navigation.",
  kinds: {
    parent: "Side navigation",
    children: [
      { name: "Expanded side nav", note: "About 240px wide. All labels visible, down to groups and child links (Carbon UI shell left panel)" },
      { name: "Navigation rail", note: "About 80px wide. 3–7 icons + short labels, no child levels (Material 3)" },
    ],
  },
  usage: [
    "Wide screens of admin screens, documentation sites and settings screens with more than 5 sections that people move between often.",
    "Up to two levels of children. Group headings are disclosure buttons, child items are links.",
    "At tablet width shrink it to a rail, and at phone width switch to a drawer or bottom tab bar.",
  ],
  confusables: [
    { slug: "sidebar-layout", diff: "A sidebar layout is the page arrangement (the slot) 'side column + main content'. Side navigation is the link-list component that goes in that side column — a sidebar can also hold other things, like filters." },
    { slug: "drawer", diff: "A drawer comes out from the edge and covers the content only when you press a button. Side navigation is always open beside the content (it sometimes turns into a drawer on narrow screens)." },
    { slug: "bottom-tab-bar", diff: "A bottom tab bar is 3–5 section buttons at the bottom of a phone. On wide screens the same sections move to a left rail or side nav (Material 3)." },
    { slug: "table-of-contents", diff: "A table of contents is links that jump to headings 'within the current page'. Side navigation moves to 'other pages or sections'. Documentation sites put a side nav on the left + a table of contents on the right together." },
    { slug: "tree-view", diff: "A tree view is a role=\"tree\" widget you expand and move through with arrow keys. Side navigation is a page-navigation menu where you Tab to each link." },
  ],
  wrong: [
    { text: "Set up a left menu layout", slug: "sidebar-layout", why: "Only the side column + main content placement gets set up, and the groups, collapsing and current-page indication inside the menu tend to be left out. For the menu component, say 'side navigation'." },
    { text: "Make a menu that comes out from the left", slug: "drawer", why: "It becomes a drawer that appears only when a button is pressed. If it should stay open, say side navigation." },
  ],
  anatomy: {
    markup: [
      "<nav aria-label> > <ul> > <li>. A child group is <button aria-expanded aria-controls> + a child <ul>.",
      "The rail form is icon + short label. If labels are hidden, keep the links' accessible names.",
    ],
    aria: [
      "aria-current=\"page\" on the current page's link. If the current page is inside a collapsed group, make the group button stand out too.",
      "Don't add menu (role=\"menu\") or tree (role=\"tree\") roles — it's a list of links + disclosure buttons.",
    ],
    keyboard: ["Tab moves through links and group buttons in turn. Enter follows a link; Enter or Space collapses and expands a group."],
  },
  libraryNotes: {
    "shadcn:Sidebar (SidebarMenu)": "The menu component inside Sidebar",
    "swiftui:NavigationSplitView + .listStyle(.sidebar)": "The sidebar column of NavigationSplitView",
  },
};

export default term;
