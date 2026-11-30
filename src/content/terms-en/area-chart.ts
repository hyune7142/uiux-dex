import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "area-chart",
  tagline: "A chart that fills the space under the line to show amounts and stacked makeup",
  summary:
    "The same as a line chart, but the area under the line is filled with a color or pattern. Carbon: the area under the line is filled. PatternFly: similar to a line chart in form and use, but the fill adds visual emphasis, and the fill below can also indicate cumulative data. Cloudscape: stacking series emphasizes the part-to-whole relationship over time. FT: it shows changes to the total well, but changes in the components are very hard to see, so use it with care.",
  kinds: {
    parent: "Area chart",
    children: [
      { name: "Stacked area", note: "Series are stacked in turn so the top edge is the overall total (Carbon Area (stacked), Material stacked area)." },
      { name: "Overlapping area", note: "Each series is filled from the bottom, overlapping the others. Material doesn't recommend it for more than two series." },
    ],
  },
  usage: [
    "When showing the flow of an overall total together with what makes it up (each channel's share) — stacked area.",
    "Don't use it for data that isn't stacked — Cloudscape \"Don't use area charts for non-stacked data. Instead, use line series.\"",
    "Areas are filled from the baseline (0), so start the Y axis at 0 (this dictionary's note).",
  ],
  confusables: [
    { slug: "line-chart", diff: "A line chart draws only lines to compare the trends of several series. An area chart fills below to emphasize amounts and accumulation." },
  ],
  wrong: [
    { text: "Draw the trends of three channels as overlapping area charts", slug: "line-chart", why: "Three unstacked areas hide one another. To compare trends between series, say 'line chart'." },
  ],
  anatomy: {
    markup: ["Filled areas drawn with <svg> <path>, plus the line on top. When stacked, the top edge of the series below is the bottom of the next series (this dictionary's demo)."],
    aria: ["The areas are decorative (aria-hidden), and the data points get names (role=img). When stacked, put each series' value in the name (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the chart, ←/→ for the month, ↑/↓ for the series."],
  },
  libraryNotes: {
    "shadcn:AreaChart + Area": "Recharts components. The gallery has stacked and 100% stacked (Stacked Expanded) examples",
    "mui:LineChart (series area: true)": "MUI X Charts — there is no separate AreaChart",
    "antd:Area": "Ant Design Charts",
    "swiftui:AreaMark": "Swift Charts",
  },
};

export default term;
