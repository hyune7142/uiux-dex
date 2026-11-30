import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "tree-grid",
  tagline: "A multi-column table whose rows expand and collapse to show child rows",
  summary:
    "Like a table it has several cells (columns), but rows contain child rows that expand and collapse. The APG defines it as \"a hierarchical data grid consisting of tabular information that is editable or interactive\", and says \"Any row in the hierarchy may have child rows, and rows with children may be expanded or collapsed to show or hide the children.\" Atlassian calls it Table tree (\"an expandable table for showing nested hierarchies of information\"), and Apple HIG calls it Outline view (it shows hierarchical data in a list of rows and columns, revealing children with the parent's disclosure triangle). Unlike a tree view, cells such as size and kind sit beside the name, and focus goes to both rows and cells (APG).",
  usage: [
    "When something hierarchical, like a file list, needs attribute columns such as size and kind side by side (Apple HIG's example: the Finder).",
    "If the data has no hierarchy, use a plain table instead of a treegrid (Apple HIG).",
    "Put the hierarchy (indentation, disclosure indicator) only in the first column, and the row's attributes in the other columns (Apple HIG).",
    "With multiple columns, always include column headings (Apple HIG). Name the table with aria-label, or with aria-labelledby pointing to a visible heading (APG).",
  ],
  confusables: [
    { slug: "tree-view", diff: "A tree view is a list with only a name per row (role=\"tree\"), and ← goes up to the parent. A treegrid is a table with multiple cells (role=\"treegrid\"); by the APG rules, pressing ← on a collapsed row doesn't move focus, and → enters the cells in the row." },
    { slug: "data-table", diff: "In a data table every row is on the same level. In a treegrid rows contain child rows that expand and collapse. Apple HIG says to use a table when there's no hierarchy." },
  ],
  wrong: [
    { text: "Make a folder tree", slug: "tree-view", why: "You get a tree list with only names, without size and kind columns. With several columns, it's a 'treegrid'." },
    { text: "Make a table with expandable rows", slug: "data-table", why: "You may get a table where details open below a row (expandable rows). If there are layered child rows with the same columns, it's a 'treegrid'." },
  ],
  anatomy: {
    markup: [
      "Inside <table role=\"treegrid\" aria-label>, <tr role=\"row\">; cells are gridcell (header cells are columnheader or rowheader) (APG).",
      "Show the level in the first cell with indentation and ▸/▾ (aria-hidden).",
    ],
    aria: [
      "aria-expanded only on rows that have child rows (parent rows) — true when expanded, false when collapsed. Don't put it on rows without children (they would be misread as parent rows) (APG).",
      "The APG example announces level and order on rows with aria-level (top is 1), aria-setsize and aria-posinset.",
      "If only some rows are in the DOM, announce the total row count with aria-rowcount (APG).",
    ],
    keyboard: [
      "→: on a collapsed row, expands it; on an expanded row or a row without children, moves to the first cell; on a cell, moves to the cell on the right (stays put at the rightmost) (APG).",
      "←: on an expanded row, collapses it; on a collapsed row or a row without children, stays put; on the first cell, moves to the row; on another cell, moves to the cell on the left (APG).",
      "↑/↓: one row when on a row, one cell in the same column when on a cell. Home/End: first or last row when on a row, first or last cell of that row when on a cell. Ctrl+Home/End: first or last row (same column when on a cell) (APG).",
      "The APG also has Page Up/Down (by a number of rows the author sets) and selection keys (Shift+Space etc.) — they aren't in this dictionary's demo.",
    ],
  },
  libraryNotes: {
    "mui:DataGrid (Tree data)": "MUI X Pro — paid",
  },
};

export default term;
