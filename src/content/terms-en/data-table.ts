import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "data-table",
  tagline: "A table that compares items of the same kind side by side in rows and columns",
  summary:
    "A table that puts items of the same kind (orders, members, files) one per row and the same attribute (amount, date, status) in the same column, so you can compare them up and down. Clicking a column header sorts it, and filtering, pagination and multi-row selection are sometimes added. It must be built as a real <table> (caption, column headers <th scope=\"col\">) so screen readers read things like 'Amount column, row 3'. The spreadsheet kind, where you move between cells with the arrow keys and edit them, is a separate 'grid' pattern (role=\"grid\").",
  usage: [
    "When several items need to be compared and sorted by number, date or status (admin screens, order history, price comparisons).",
    "Right-align numbers with fixed-width digits (tabular-nums), left-align text. Nielsen Norman Group sums up what people do with tables as four tasks: finding rows that match criteria, comparing, viewing or editing one row, and acting on several rows at once.",
    "On narrow screens, let only the table scroll sideways (give the scrolling region focus so it works with the keyboard too), or switch to cards if there are few columns. If there's nothing to compare, a list or cards work better.",
    "Providing the same values as a chart in a data table lets screen reader users read the values too — a text alternative for charts (USWDS, GSS, W3C).",
  ],
  confusables: [
    { slug: "list-detail", diff: "A list-detail (master-detail) layout shows the details of one item next to the list when you pick it. A data table compares the attributes of many items side by side in columns — a table is sometimes used as the list side of a master-detail layout." },
    { slug: "card-grid", diff: "A card grid puts one item on each card for browsing (photo, short text). A data table lines up the same attribute in the same column so you can compare numbers." },
    { slug: "sortable-list", diff: "In a sortable list, people drag items one by one to set the order. Sorting a table arranges everything at once by a rule, such as by name or by date." },
    { slug: "list", diff: "A list shows a title and secondary text on each row, without columns. A data table lines up the same attribute in the same column for comparison." },
    { slug: "description-list", diff: "A description list lays out 'name: value' pairs for one subject from top to bottom. A data table compares many items in columns." },
    { slug: "kanban-board", diff: "A kanban board makes a column for each status and moves task cards between them. A data table shows the status as a value in a 'Status' column." },
    { slug: "tree-grid", diff: "A treegrid has child rows with the same cells inside a row, which expand and collapse. In a data table all rows are on the same level." },
    { slug: "chart", diff: "A chart draws the same values as bars or lines to show trends and differences. A data table lists the values as text so you can read them exactly and sort them." },
    { slug: "list-screen", diff: "A list screen (resource index) is the whole screen where you browse items of one kind and pick one to open. Shopify's resource index template uses a table inside it — the table is one part of the screen." },
    { slug: "comparison-table", diff: "A comparison table puts a few products in columns and attributes in rows to weigh them against each other (Nielsen Norman Group). A data table sorts and compares many records, one item per row." },
    { slug: "chart-text-alternative", diff: "A text alternative for charts conveys the same content as a chart through a short description, a long description and a data table. A data table is the component among these that lays out the values in rows and cells." },
  ],
  wrong: [
    { text: "Make an order list", slug: "card-grid", why: "You get a list or cards with one card per order, which makes it hard to compare amounts in columns. To compare attributes side by side, say 'data table'." },
    { text: "Make it like Excel", why: "You get a spreadsheet-style grid where every cell is editable (role=\"grid\"), which is far more complex. If people only read and sort, say 'sortable data table'." },
  ],
  anatomy: {
    markup: [
      "<table><caption>Table name</caption><thead><tr><th scope=\"col\">…</th></tr></thead><tbody><tr><th scope=\"row\">…</th><td>…</td></tr></tbody></table>",
      "Sorting: a <button> inside the column header th, and aria-sort=\"ascending|descending\" only on the sorted th (WAI-ARIA APG Sortable Table).",
      "Don't fake a table's look with a div grid. If the table overflows, give the wrapping div overflow-x: auto + tabindex=\"0\" + role=\"region\" aria-labelledby (the caption).",
    ],
    aria: [
      "Name the table with a caption or aria-labelledby. Header cells need scope so the header name is read along with each cell.",
      "Use role=\"grid\" only when people move between cells with the arrow keys and edit them (APG Grid pattern). Don't put grid on an ordinary table.",
    ],
    keyboard: ["Tab: to the sort buttons and the buttons inside rows", "Enter, Space: change the sort", "(Only for a grid) Arrow keys move between cells"],
  },
  libraryNotes: {
    "mui:DataGrid": "MUI X",
  },
};

export default term;
