import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "bullet-chart",
  tagline: "A chart that overlays a target line and rating bands on an actual-value bar",
  summary:
    "A chart that overlays a target marker and rating bands (poor, fair, good) on a single actual-value bar, showing in a small space where you stand against the target. PatternFly: it can be thought of as an extension of a bar chart that measures a dynamic value against thresholds and target values. DVC: Stephen Few developed it as an alternative to dashboard gauges and meters, and the line marker pointing to the target is called the \"Comparative Measure\".",
  usage: [
    "When stacking several rows on a dashboard for metrics that have targets, such as revenue or throughput — it takes up less space than a donut chart (PatternFly). DVC says it came about as an alternative to dashboard gauges and meters.",
    "When also showing how far a value is above or below the target (over or under) (PatternFly).",
    "Rating bands in shades of grey, the actual-value bar in a dark color, and the target as a vertical line (this dictionary's demo).",
  ],
  confusables: [
    { slug: "meter", diff: "A meter shows one value within a range as a single bar. A bullet chart adds a target line and rating bands to show 'against the target'." },
    { slug: "progress-bar", diff: "A progress bar shows how much of a task is done (0–100%). A bullet chart compares a metric's actual value with a target and bands — without the target line it looks like a progress bar." },
  ],
  wrong: [
    { text: "Add a revenue gauge", slug: "meter", why: "You get a round gauge (meter), which makes it hard to show the target and bands and takes up a lot of space. For performance against a target, say 'bullet chart'." },
  ],
  anatomy: {
    markup: ["<svg> rating band strips (several <rect>) + actual-value bar + target line (<line>) + ticks (this dictionary's demo)."],
    aria: ["The whole chart as one role=img — 'Actual 92, 92% of target, good range' (this dictionary's demo)."],
    keyboard: ["The chart itself has no interaction. This dictionary's demo lets you change the actual value with a range input (←/→)."],
  },
  libraryNotes: {
    "antd:Bullet": "Ant Design Charts",
  },
};

export default term;
