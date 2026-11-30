import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "tree-view",
  tagline: "A multi-level list you expand and collapse like folders as you go down",
  summary:
    "A multi-level list where items contain child items, and you press ▸ to expand and collapse them as you go down. The folder list in a file explorer is the typical example. The WAI-ARIA APG tree view pattern sets keyboard rules — ↑/↓ move between visible rows, → opens a closed folder or moves to an open folder's first child, ← closes an open folder or moves up to the parent, Home/End go to the first and last, and Enter activates the item. The whole tree is a single Tab stop (roving tabindex) and you move around inside it with the arrow keys, which is how it differs from an accordion, which lines up buttons that expand and collapse.",
  usage: [
    "Data with three or more levels, such as files and folders, org charts, or menus with many levels of categories.",
    "If there is only one level, a plain list is easier; if there are only two and the content is long, an accordion is easier.",
    "When 'selection' and 'focus' are different, make them look different too — a background color for the selected row, an outline for focus.",
  ],
  confusables: [
    { slug: "tree-select", diff: "A tree select keeps this tree folded behind a button, and closes after you pick one item and it goes in as the value. A tree view stays expanded on screen and you move around in it." },
    { slug: "accordion", diff: "In an accordion you press a heading button to expand the content below it (text, a form), and Tab stops at each heading. In a tree view, items contain items of the same kind level after level, and you stop on the whole tree once and then move with the arrow keys." },
    { slug: "side-navigation", diff: "Side navigation is a group of links to pages; even if it has collapsible groups, Tab goes to each link. A tree view is a role=\"tree\" widget, so you expand and move through it with the arrow keys (the APG also has a 'navigation tree' example that combines the two)." },
    { slug: "list", diff: "A list has only one level. In a tree view, child rows are folded inside rows, so it goes down several levels." },
    { slug: "tree-grid", diff: "A tree grid is a table (role=\"treegrid\") with several columns, such as size and type, next to the name, and both rows and cells take focus. A tree view is a list (role=\"tree\") with just one name per row." },
    { slug: "treemap", diff: "A treemap is a chart that draws hierarchy and quantity as rectangle areas. A tree view is a hierarchical list you collapse and expand (a navigation widget)." },
  ],
  wrong: [
    { text: "Make the folder list an accordion", slug: "accordion", why: "You get expand buttons that each take a Tab stop, and from the third level on the indentation and key handling go wrong. For multiple levels, say 'tree view'." },
    { text: "Make the left menu collapsible", slug: "side-navigation", why: "You get a site navigation menu (a group of links). To expand and move through files or categories with the arrow keys, say 'tree view'." },
  ],
  anatomy: {
    markup: ["<li role=\"treeitem\"> inside <ul role=\"tree\" aria-label>, with children in <ul role=\"group\">.", "Show levels with indentation and ▸/▾ (aria-hidden)."],
    aria: ["aria-expanded=\"true|false\" on folder items. Don't put it on files (end items).", "aria-selected on the selected item. Level and position (aria-level, aria-setsize, aria-posinset) are computed by the browser from the DOM structure."],
    keyboard: ["↑/↓ between visible rows, → expand → first child, ← collapse → parent, Home/End first and last, Enter activates, and typing a character moves to an item starting with that character.", "The tree is a single Tab stop (only the last focused item has tabindex=0)."],
  },
  libraryNotes: {
    "shadcn:Collapsible": "File Tree example built by nesting",
    "mui:Tree View": "MUI X",
    "swiftui:OutlineGroup": "Or List(_:children:)",
  },
};

export default term;
