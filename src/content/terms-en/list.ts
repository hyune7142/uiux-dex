import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "list",
  tagline: "A set of same-shaped rows stacked top to bottom",
  summary:
    "Items of the same kind — contacts, settings, mail — laid out top to bottom, one row each. A row (list item) is usually made up of a leading image (icon or avatar) · title · supporting text · trailing info (time, count, switch), and it is called a one-line, two-line or three-line list depending on how many lines of supporting text it has. Carbon Design System describes lists as \"vertical groupings of related content\", and says to use an ordered list when order matters and a bulleted list otherwise. Built with HTML <ul> or <ol>, a screen reader announces the count, like 'list, 4 items'.",
  kinds: {
    parent: "List — a vertical set of same-shaped rows",
    children: [
      { name: "One-line", note: "Title only. Settings menus, country lists." },
      { name: "Two-line", note: "Title + one line of supporting text. Contacts (name + number)." },
      { name: "Three-line", note: "Title + two lines of supporting text. Mail (sender + subject + preview)." },
    ],
  },
  usage: [
    "When scanning text-heavy items quickly and choosing one (contacts, settings, search results).",
    "If every item's same attributes (price, date, status) must be lined up in columns and compared, use a data table rather than a list.",
    "If the whole row is pressable, put at most one other button in the row, at the far right.",
  ],
  confusables: [
    { slug: "card", diff: "A card holds one item on a single panel with images and space. A list stacks rows tightly so many items can be scanned quickly." },
    { slug: "data-table", diff: "A data table lines the same attribute up in the same column to compare numbers. A list has no columns and shows a title and supporting text in each row." },
    { slug: "listbox", diff: "A listbox is an input for 'picking' a value from options (role=\"listbox\"). A list is content to show, and pressing a row navigates or runs something." },
    { slug: "sortable-list", diff: "A sortable list is a list whose row order you change by dragging or with buttons. A plain list has a fixed order." },
    { slug: "description-list", diff: "A description list (<dl>) lays out 'name: value' pairs. A list (<ul>, <ol>) lays out items of the same kind." },
    { slug: "tree-view", diff: "A tree view has child rows folded inside rows, expanding down like folders. A list has only one level." },
    { slug: "timeline", diff: "A timeline is a list where chronological order is the point, connecting events with a vertical line and dots. A list doesn't need an order." },
    { slug: "divider", diff: "A divider is a single thin line drawn between list rows or between groups. A list is the whole set of those rows." },
    { slug: "media-object", diff: "A media object is the internal layout of a single list row (image + text) — this dictionary's note." },
    { slug: "virtual-list", diff: "List virtualization is a technique for drawing only the visible rows of a very long list, while a list is the visible component. They look the same." },
    { slug: "sticky-section-header", diff: "A sticky section header is a layout that keeps the group title of a grouped list stuck at the top, while a list is the component that lays out the rows." },
  ],
  wrong: [
    { text: "Show the contacts as a listbox", slug: "listbox", why: "You get an input for picking a value (role=\"listbox\"), and the screen reader reads a 'selected' state. For rows you press to go into, say 'list'." },
    { text: "Put the contacts in a table", slug: "data-table", why: "You get a table with name, number and email columns that overflows sideways on a phone. For a name + supporting text in each row, say 'two-line list'." },
  ],
  anatomy: {
    markup: ["<li> inside <ul> (unordered) or <ol> (ordered). Inside a row: leading image · title · supporting text · trailing info.", "If CSS removes the bullets (list-style:none), Safari may not read it as a list, so add role=\"list\" as well."],
    aria: ["If the list needs a name, use aria-label, or aria-labelledby with the heading right above it.", "Leave the row itself without a role; the links and buttons inside carry the names."],
    keyboard: ["Tab passes through the links and buttons in the rows in turn. The list itself has no key interaction."],
  },
  libraryNotes: {
    "antd:Listy": "List is deprecated — replaced by Listy",
  },
};

export default term;
