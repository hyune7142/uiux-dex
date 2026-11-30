import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "sparkline",
  tagline: "A small trend line placed next to a number, without axes",
  summary:
    "A chart placed small and without axes next to a number or table cell to show only the trend. PatternFly: a small chart that helps people analyze data and understand trends and patterns, commonly used in tables, reports and dashboards, and recommended to be shown without x or y axes. CDC (COVE): usually a single-series line chart without many of the details of a regular line chart; it gives information at a glance and is especially helpful when several are grouped to compare trends over time.",
  usage: [
    "Next to a stat card or data table cell, to show 'whether it's going up or down' along with the number.",
    "Only the trend (shape), without axes — exact values come from the number or table beside it. Also used to highlight the highest and lowest values (PatternFly). This dictionary's demo marks them with dots.",
    "When grouping several, stack them vertically if possible, and match the start and end times and the number of points (CDC).",
  ],
  confusables: [
    { slug: "line-chart", diff: "A line chart is a full chart with axes, ticks and a legend. A sparkline drops the axes and shrinks to text size to show only the trend." },
    { slug: "stat-card", diff: "A stat card is a card that shows one metric as a big number. A sparkline is the small trend graphic placed next to that number — the two are often used together." },
  ],
  wrong: [
    { text: "Put a small line chart in each card", slug: "line-chart", why: "A chart with axes, ticks and a legend comes in shrunk down, and the numbers become unreadable. Say an axis-free 'sparkline'." },
  ],
  anatomy: {
    markup: ["One <polyline> inside a small <svg> (a few characters wide); optionally <circle>s for the highest and lowest (this dictionary's demo)."],
    aria: ["One role=img with 'first value → last value, highest and lowest' as its name (this dictionary's demo)."],
    keyboard: ["No interaction."],
  },
  libraryNotes: {
    "mui:SparkLineChart": "MUI X Charts",
    "antd:Tiny.Line, Tiny.Area": "Ant Design Charts 迷你图 (mini chart)",
  },
};

export default term;
