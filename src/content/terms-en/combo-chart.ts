import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "combo-chart",
  tagline: "Bars and a line layered in one chart to show amount and rate together",
  summary:
    "Draws different but related series in one chart with different marks, such as bars and a line. Cloudscape: a mixed chart shows different but related data series in a single chart, with one series as bars and one or more as lines (for example, total data transferred as bars and the average as a line). FT: good for showing the relationship between an amount (columns) and a rate (line). A dual axis, which adds a second axis on the right because the units differ, is generally not recommended by GSS, and ONS says to avoid it because it is often misleading and hard to interpret.",
  usage: [
    "When looking at an amount (sign-ups, revenue) and a rate (conversion rate, growth rate) for the same period together.",
    "Depending on how the scales are set, a dual axis can make two series look as if they cross or overtake each other — if you must use one, make each axis's color and unit clear (this dictionary's note). Otherwise, split it into two charts.",
    "Apple HIG: consider mixing mark types when doing so makes the chart clearer.",
  ],
  confusables: [
    { slug: "bar-chart", diff: "A bar chart has bar series only. A combo chart layers a line series over the bars to show values of a different nature together." },
    { slug: "line-chart", diff: "A line chart has lines only. A combo chart splits them, drawing amounts as bars and rates or averages as lines." },
  ],
  wrong: [
    { text: "Show sign-ups and conversion rate together as a bar chart", slug: "bar-chart", why: "Drawing two values with different units as the same bars squashes the rate against the bottom. Use a 'combo chart', with the amount as bars and the rate as a line." },
  ],
  anatomy: {
    markup: ["<svg> bars (<rect>) + line (<path>), a left axis (bar unit), and with a dual axis a right axis (line unit) and axis titles (this dictionary's demo)."],
    aria: ["Both values for a month in one name — 'March: 324 sign-ups, conversion rate 2.6%' (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the chart, ←/→ for the month."],
  },
  libraryNotes: {
    "mui:ChartsContainer + BarPlot + LinePlot": "MUI X Charts composition",
    "antd:DualAxes": "Ant Design Charts. Dual axes chart — two vertical axes, left and right",
    "swiftui:BarMark + LineMark": "Swift Charts builds charts by combining marks, axes and legends — put BarMark and LineMark together in one Chart. The HIG also recommends mixing mark types",
  },
};

export default term;
