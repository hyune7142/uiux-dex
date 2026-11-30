import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "scatter-plot",
  tagline: "A chart that shows the relationship between two values by each dot's position",
  summary:
    "A chart that shows each data item as one dot, placing two values on the horizontal and vertical positions to show their relationship. Carbon: data points plot two measures anywhere along a scale, not only at tick marks, to explore correlations between different measures. NN/g: it looks like a line chart, but the points aren't connected with lines. Apple HIG: a set of point marks shows how two properties relate, helping people inspect individual values and find outliers and clusters. FT: the standard way to show the relationship between two continuous variables.",
  kinds: {
    parent: "Scatter plot",
    children: [
      { name: "Basic scatter plot", note: "Two values on the horizontal and vertical positions." },
      { name: "Bubble chart", note: "A third value as dot size (Carbon, Cloudscape). Size circles by area, not radius (DVC)." },
      { name: "Trend line", note: "The line that best fits the points (DVC \"Line of Best Fit or Trend Line\")." },
    ],
  },
  usage: [
    "When seeing whether two numbers move together (correlation), such as ad spend and sign-ups, or height and weight.",
    "When finding outliers and clusters (Apple HIG).",
    "Correlation doesn't mean causation — a trend line only shows a tendency (this dictionary's note).",
  ],
  confusables: [
    { slug: "line-chart", diff: "A line chart connects points in time order to show the flow. A scatter plot doesn't connect the points and shows the relationship between two values (NN/g)." },
  ],
  wrong: [
    { text: "Show ad spend and sign-ups as a line graph", slug: "line-chart", why: "Connecting the points in ad spend order makes it look like a flow over time. For the relationship between two values, say 'scatter plot'." },
  ],
  anatomy: {
    markup: ["<svg> dots with <circle>, two value axes (horizontal and vertical) with axis titles, and optionally a trend line (<line>) and size legend (this dictionary's demo)."],
    aria: ["Each dot's two values (three for a bubble) as its name (role=img). Without axis titles, a dot's position can't be read (this dictionary's note)."],
    keyboard: ["This dictionary's demo: one Tab to the group of dots, ←/→ to the next dot in order of the horizontal value."],
  },
  libraryNotes: {
    "mui:ScatterChart": "MUI X Charts. Bubbles have a separate doc (Bubble)",
    "antd:Scatter": "Ant Design Charts",
    "swiftui:PointMark": "Swift Charts",
  },
};

export default term;
