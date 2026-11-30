import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "bar-chart",
  tagline: "A chart that compares values across categories by bar length",
  summary:
    "A chart that stands or lays one bar per category and compares values by bar length. Carbon: vertical or horizontal bar marks compare individual values, used to compare discrete data or show trends over time. Cloudscape: whether one series or many, the emphasis is on the \"total amount\" of each data point. NN/g cites research that bar charts (also called column charts when vertical) are much easier to understand than other charts such as pie charts. The value axis starts at 0 (Carbon).",
  kinds: {
    parent: "Bar chart",
    children: [
      { name: "Vertical (column) · horizontal", note: "Use horizontal bars when labels are long (NN/g). Also horizontal when there are many categories or long category names (GSS)." },
      { name: "Grouped (clustered)", note: "Compares series side by side within the same category (Carbon grouped bar). GSS advises up to 4 bars per cluster." },
      { name: "Stacked", note: "Compares the contribution of shares within a category (Carbon). But NN/g says research shows stacked bars are very hard to understand." },
      { name: "100% stacked", note: "All bars are the same length and show the share of the whole (DVC)." },
      { name: "Floating (range) bar", note: "A bar spanning a minimum-to-maximum range instead of starting at 0 (Carbon Bar (floating), DVC span chart)." },
    ],
  },
  usage: [
    "When comparing sizes across categories — values by channel, region or product (Carbon, USWDS \"Bar charts are ideal for displaying categorical data\").",
    "When comparing totals for a few periods such as months or weeks. If the flow itself matters, use a line chart.",
    "Bars start at 0 — because values are read by length (Carbon \"the numerical axis should start at zero\"; GSS says not to break the value axis of a bar chart).",
    "With several series, first decide whether to show grouped (comparison within the same category) or stacked (total and shares) (this dictionary's note).",
  ],
  confusables: [
    { slug: "histogram", diff: "A histogram splits continuous values (such as response times) into intervals, counts how many fall in each, and draws touching bars. A bar chart compares values of separate categories with spaced bars (DVC)." },
    { slug: "chart", diff: "'Chart' is the umbrella term for bars, lines, pies and so on. A bar chart is one type that compares categories by length." },
    { slug: "pie-chart", diff: "A pie chart shows shares of a single whole by slice angle. A bar chart compares by length, so differences read better even with many slices (NN/g)." },
    { slug: "combo-chart", diff: "A combo chart draws bar series and line series together in one chart. A bar chart has bars only." },
    { slug: "radar-chart", diff: "A radar chart spreads several items over circular axes and shows them as a shape. Drawing the same values as bars lets you compare each item directly by length." },
    { slug: "waterfall-chart", diff: "In a waterfall, the middle bars float from the end of the previous bar to show cumulative increases and decreases. In a bar chart, every bar starts at 0." },
  ],
  wrong: [
    { text: "Draw a sign-up graph", slug: "chart", why: "Without a shape, you may get a line chart or a pie chart. To compare across categories, say 'bar chart'." },
    { text: "Show the distribution of response times as a bar chart", slug: "histogram", why: "The distribution of continuous values is a 'histogram', which splits them into intervals and counts them." },
  ],
  anatomy: {
    markup: ["Bars (<rect>) inside <svg>, value axis and category axis, a 0 baseline, legend, title and subtitle (this dictionary's demo)."],
    aria: [
      "A name for each bar, like 'March, web, 150 sign-ups' (role=img + aria-label) — Apple HIG: a chart often needs a name for every important mark.",
      "Hide the axis text from assistive technologies (aria-hidden) and give values through the bar names (this dictionary's demo).",
    ],
    keyboard: ["This dictionary's demo: one Tab to the chart, ←/→ for the month and ↑/↓ for the series, with the value shown in a tooltip. Press to pin the tooltip, Esc to close it."],
  },
  libraryNotes: {
    "shadcn:BarChart + Bar": "Recharts components. The gallery has horizontal, stacked and multiple-series examples",
    "mui:BarChart": "MUI X Charts. Horizontal with layout=\"horizontal\", stacked with the same stack value",
    "mui:BarChartPremium + RangeBarPlot": "Range (floating) bars — MUI X Premium (paid)",
    "antd:Column": "Ant Design Charts. Vertical bars — grouped with group: true",
    "antd:Bar": "Ant Design Charts. Horizontal bars — Ant splits vertical (Column) and horizontal (Bar) by name",
    "swiftui:BarMark": "Swift Charts. Two or more bars in the same position are stacked automatically",
  },
};

export default term;
