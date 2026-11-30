import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "drill-down",
  tagline: "Selecting one value on a chart to go down to the data one level below",
  summary:
    "An interaction where you select a bar or slice on a chart and go down to the lower-level data that makes up that value (quarter → month, total → region). Cloudscape: drill into chart metrics by starting at the highest level of data and exploring lower levels — split into metric breakdown, single chart filtering and page-level filtering. SAP Fiori (Smart Chart): the interactive breadcrumb shows the history of the drill-down path so people can return to previous views, and if data points are selected, drilling down is based on them.",
  usage: [
    "When you spot an odd value in a total and go down a level to see 'what caused it'.",
    "Show the current level as a path (This year › Q2) and provide a way back up (SAP Fiori).",
    "Name clickable bars like buttons ('Q2, 1,110 — view by month'), and after going down, move focus to the new heading (this dictionary's demo).",
  ],
  confusables: [
    { slug: "progressive-disclosure", diff: "Progressive disclosure is the general principle of expanding details only when needed across a screen. Drill-down is a specific interaction of selecting a value on a chart to go down to the data below it." },
    { slug: "filter-panel", diff: "A filter panel filters lists and charts by chosen conditions. Drill-down goes into a value by clicking the value itself on the chart (Cloudscape treats page-level filtering as one kind of drill-down too)." },
    { slug: "chart-zoom", diff: "Zoom and pan narrow the visible range within the same level. In drill-down, the data itself changes to the level below that makes up one value." },
  ],
  wrong: [
    { text: "Show a detail popup when a quarter bar is clicked", slug: "chart-tooltip", why: "You get a tooltip or popover showing a few values. To switch to the chart one level below, say 'drill-down'." },
  ],
  anatomy: {
    markup: ["A path <nav> + a level heading + the chart; upper-level bars are role=button (this dictionary's demo)."],
    aria: ["aria-current=page on the current level in the path, and '— view by month' in the bar names (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the group of bars, ←/→ to choose and Enter or Space to drill in. After going down, focus is on the new level's heading."],
  },
};

export default term;
