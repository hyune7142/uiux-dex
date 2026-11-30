import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "treemap",
  tagline: "A chart that shows values by area and hierarchy by nested rectangles",
  summary:
    "A chart that splits the whole into rectangles, showing values by each rectangle's area and hierarchy by rectangles split again inside them. DVC: an alternative way to show the hierarchical structure of a tree diagram while also showing each category's quantity by area. FT: used for hierarchical part-to-whole relationships, but can be hard to read when there are many small segments. NN/g: it shows hierarchical data as nested rectangles of different sizes and is useful for fitting a complex data space into a compact overview.",
  usage: [
    "When fitting a hierarchical part-to-whole, such as a budget, disk usage or revenue breakdown, onto one screen.",
    "Names don't fit in small cells — supplement with a tooltip or data table (this dictionary's demo).",
    "When showing 'which part is big' rather than comparing exact sizes. For exact comparison, use a bar chart (this dictionary's note).",
  ],
  confusables: [
    { slug: "tree-view", diff: "A tree view is a hierarchical list that expands and collapses like folders (a navigation widget). A treemap is a chart that draws hierarchy and amounts as rectangle areas." },
    { slug: "pie-chart", diff: "A pie chart shows shares of only one level by slice angle. A treemap uses area and nests the hierarchy as well." },
    { slug: "sankey-diagram", diff: "A Sankey shows where amounts flow between stages by band thickness. A treemap shows the hierarchical makeup at one point in time by area." },
  ],
  wrong: [
    { text: "Show spending as a tree structure", slug: "tree-view", why: "You may get an expanding and collapsing hierarchical list. To show amounts as area, say 'treemap'." },
  ],
  anatomy: {
    markup: ["<svg> rectangles (<rect>) split according to the hierarchy, with name and value text inside cells that are big enough (this dictionary's demo)."],
    aria: ["A name for each cell, like 'Parent › item value, N% of total' (role=img). Text inside cells is hidden as decoration (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the group of rectangles, ←/→ to the next cell."],
  },
  libraryNotes: {
    "shadcn:Treemap": "Recharts component — there's no shadcn/ui gallery example. MUI Treemap is still in the works, so it isn't included",
    "antd:Treemap": "Ant Design Charts",
  },
};

export default term;
