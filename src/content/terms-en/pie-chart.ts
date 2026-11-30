import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "pie-chart",
  tagline: "A circle split into slices to show shares of a single whole",
  summary:
    "A chart that treats one circle as the whole and shows shares by slice angle. Cloudscape: pie and donut charts show portions of a whole unit so users can compare data points within the total, and a donut chart is a pie chart with its center removed that holds a summary metric in the middle. GSS: use it only when there are five categories or fewer and there is a dominant category. NN/g says pie charts (and their even less helpful cousin, donut charts) are notoriously poor at most information-communication tasks.",
  kinds: {
    parent: "Pie chart",
    children: [
      { name: "Pie", note: "Slices filled all the way to the center." },
      { name: "Donut", note: "A circle with the center removed — a summary number such as the total in the middle (Cloudscape, FT)." },
    ],
  },
  table: {
    head: ["Source", "Recommended number of slices"],
    rows: [
      ["GSS", "Five or fewer, when there is a dominant category"],
      ["Cloudscape", "Up to 5 data points for both pie and donut"],
      ["PatternFly", "No more than 6 slices in a pie chart, and no more than 6 categories in a donut either"],
    ],
  },
  usage: [
    "When showing at a glance how big one or two slices are within the whole — sign-up sources, budget breakdown.",
    "If there are many slices or slices of similar size need comparing, use a bar chart (NN/g; try switching to 7 slices in this dictionary's demo).",
    "Write each slice's percentage as text or provide a table too — Carbon states that a value smaller than 1 degree isn't drawn as a slice.",
  ],
  confusables: [
    { slug: "circular-progress", diff: "Circular progress shows how much of one task is done with a single ring. A donut chart shows the shares of a whole split into several categories. PatternFly has a separate \"donut utilization chart\" that shows a single utilization value." },
    { slug: "bar-chart", diff: "A bar chart compares by length, so differences read well even with many slices or slices of similar size (NN/g)." },
    { slug: "treemap", diff: "A treemap also shows part-to-whole by area, but splits rectangles into nested levels. A pie chart has only one level." },
  ],
  wrong: [
    { text: "Add a progress donut", slug: "circular-progress", why: "You get a progress ring for a single value. For shares of several categories, say 'donut chart'." },
    { text: "Put 10 sources in a pie chart", slug: "bar-chart", why: "Too many slices make it hard to read. With many, say 'horizontal bar chart'." },
  ],
  anatomy: {
    markup: ["<svg> with <path> slices (arcs); a donut sets an inner radius with summary text in the center, plus a legend and percentage list beside it (this dictionary's demo)."],
    aria: ["A name for each slice, like 'Web, 180, 43% of total' (role=img). Also put the center number in the chart's title or subtitle (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the group of slices, ←/→ to the next slice."],
  },
  libraryNotes: {
    "shadcn:PieChart + Pie (innerRadius)": "Recharts components. A donut uses innerRadius — gallery 'Pie Chart - Donut with Text'",
    "mui:PieChart (innerRadius)": "MUI X Charts. Set innerRadius above 0 for a donut",
    "antd:Pie (innerRadius)": "Ant Design Charts",
    "swiftui:SectorMark": "Swift Charts. Pie and donut slices",
  },
};

export default term;
