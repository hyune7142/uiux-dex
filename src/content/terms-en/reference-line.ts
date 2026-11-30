import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "reference-line",
  tagline: "A line drawn at one value, such as a target, average or limit",
  summary:
    "A line drawn horizontally (or vertically) at one meaningful value, such as a target, average or limit, so the data can be compared against it. Cloudscape: a threshold is a dashed line shown in the chart's data area that helps define the metrics just before or after it, and it's a fixed number that doesn't change across the chart. Material: threshold lines give context to the data displayed. PatternFly: a threshold chart visually specifies a threshold for variables on the chart. ONS: a line annotation marks a specific point in time or a threshold value on an axis.",
  usage: [
    "To show right away which months beat or missed a target (target line), whether values are above or below average (average line), or an alert limit (threshold line).",
    "Give it a different color, a dashed style and a name ('Target 150') so it's distinct from gridlines (this dictionary's demo).",
    "There are also reference areas that shade a range of values as a band (MUI and Recharts Reference area).",
  ],
  confusables: [
    { slug: "gridlines", diff: "Gridlines are light background lines laid at equal intervals. A reference line is drawn darker at only one meaningful value." },
    { slug: "chart-axis", diff: "The zero baseline is part of the axis and marks where 0 is. Target and average lines are reference lines that add context to the data." },
    { slug: "chart-annotation", diff: "In an annotation, the text describing an event or reason is the main thing. In a reference line, showing one value as a line is the main thing." },
  ],
  wrong: [
    { text: "Draw one more gridline at 150", slug: "gridlines", why: "A light gridline doesn't show its meaning. To show a target, say a named 'reference line (target line)'." },
  ],
  anatomy: {
    markup: ["<svg> <line stroke-dasharray> + a name <text> (this dictionary's demo)."],
    aria: ["The line is aria-hidden; the target value and the count that met it are given as text (status message, heading) (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: try changing the target value with a range input (←/→)."],
  },
  libraryNotes: {
    "shadcn:ReferenceLine": "Recharts component — draws a line in data coordinates. There's no example in the shadcn/ui gallery",
    "mui:ChartsReferenceLine": "MUI X Charts. The docs say it's used for thresholds, averages and targets",
    "swiftui:RuleMark": "Swift Charts — a single horizontal or vertical line",
  },
};

export default term;
