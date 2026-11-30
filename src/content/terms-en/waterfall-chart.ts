import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "waterfall-chart",
  tagline: "Floating bars that show a start value rising and falling to an end value",
  summary:
    "A chart that adds up increases and decreases in turn from a start value to reach an end value, showing the process with bars that float from the end of the previous bar. Morningstar Design System: shows how an initial value increases or decreases through positive and negative contributions to arrive at a final value, making it easy to understand what drives the change between two points in time — the first and last bars are values based on zero, and the bars in between are the increases and decreases continuing from the previous bar. FT: useful for part-to-whole relationships where some components are negative, and designed to show the sequencing of data through a flow, such as a budget.",
  usage: [
    "To show 'what caused it to change by this much', such as from revenue to operating profit, or from last month's balance to this month's.",
    "Use different colors for increases, decreases and totals, and connect the bars with lines so the flow reads (this dictionary's demo).",
    "The total bars (first and last) start at 0 (Morningstar).",
  ],
  confusables: [
    { slug: "bar-chart", diff: "In a bar chart every bar starts at 0 to compare sizes across categories. In a waterfall, the middle bars float from the end of the previous bar to show increases and decreases accumulating." },
  ],
  wrong: [
    { text: "Show the amount per item as a bar chart", slug: "bar-chart", why: "Every bar starts at 0, so you can't see how they built up to the end value. For accumulating increases and decreases, say 'waterfall chart'." },
  ],
  anatomy: {
    markup: ["<svg> bars (<rect>) each spanning [previous running total, new running total], with connector lines (<line>) between bars (this dictionary's demo)."],
    aria: ["Each bar named like 'Cost −200, running total 300' (role=img) (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the group of bars, ←/→ to the next bar."],
  },
  libraryNotes: {
    "antd:Waterfall": "Ant Design Charts",
  },
};

export default term;
