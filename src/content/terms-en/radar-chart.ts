import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "radar-chart",
  tagline: "A shape that spreads several items' values across axes radiating from the center",
  summary:
    "A chart that plots each item's value on several axes radiating from the center and connects them into a polygon shape. CDC (COVE): it shows multiple related indicators on separate axes arranged radially, allowing you to see the overall \"shape\" of performance or conditions across dimensions; it is used to compare several variables on the same scale or to see profiles such as strengths and weaknesses, and not used when there are too many variables or the scales differ. DVC: also called a spider chart, web chart, polar chart or star plot, and each variable gets an axis that starts from the center. FT: a way to show the values of several variables in a small space, but the order of variables should make sense to the reader. NN/g: circular graphs such as pie charts, gauges and radar charts don't convey quantitative relationships well.",
  usage: [
    "When summarizing five or six items on the same scale as one shape, such as ability scores or product ratings — don't use it when the scales differ or there are too many items (CDC).",
    "Place the variables in an order that is easy for the reader to understand (FT). Changing the order changes the shape too (this dictionary's note).",
    "If values need to be compared precisely between items, show the same data as a bar chart (NN/g, this dictionary's demo).",
  ],
  confusables: [
    { slug: "bar-chart", diff: "A bar chart places the same values side by side as lengths so each item compares precisely. A radar chart summarizes overall strengths and weaknesses as a shape." },
  ],
  wrong: [
    { text: "Compare five items with a pie chart", slug: "pie-chart", why: "A pie chart shows shares of a whole, so it doesn't suit independent scores. For the shape of per-item scores, say 'radar chart'; for precise comparison, 'bar chart'." },
  ],
  anatomy: {
    markup: ["<svg> axes (<line>), a concentric polygon grid, series polygons (<polygon>) and vertices (<circle>) (this dictionary's demo)."],
    aria: ["A name for each item (vertex), like 'Design: our app 5, competitor 3' (role=img) (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the group of vertices, ←/→ to the next item."],
  },
  libraryNotes: {
    "shadcn:RadarChart + Radar": "Recharts components",
    "mui:RadarChart": "MUI X Charts",
    "antd:Radar": "Ant Design Charts",
  },
};

export default term;
