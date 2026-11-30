import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chart-axis",
  tagline: "The ruler that measures values — ticks, axis titles and the zero baseline",
  summary:
    "The reference ruler along the edge of a chart that places values or categories. Apple HIG: an axis defines a frame of reference for the data the marks represent, and ticks are reference points that help people visually find important values such as 0, 50% and 100%. GSS: tick marks are the small marks that appear at regular intervals on an axis. Cloudscape: axis titles further explain the axis labels. Material: a labelled axis indicates the scale and scope of the data displayed.",
  kinds: {
    parent: "Axis",
    children: [
      { name: "Axis title", note: "What was measured and in what unit, like 'Sign-ups (people)' (Cloudscape)." },
      { name: "Ticks and tick labels", note: "Familiar intervals such as 0, 50, 100 (Apple HIG)." },
      { name: "Zero baseline", note: "The line at 0 is darker than the other gridlines (ONS). A zero baseline adds emphasis (Cloudscape)." },
      { name: "Axis break", note: "Replaces part of the axis with a wavy line to show an omission (Carbon). GSS says not to break the value axis of a bar chart." },
    ],
  },
  usage: [
    "Bars and areas start the value axis at 0 — because values are read by length and area (Carbon, GSS). Some sources say lines and scatter plots may start above 0 (Carbon, ONS, HIG).",
    "Put the unit in the axis title. Right-align tick numbers and use fixed-width digits so the places line up (this dictionary's note).",
    "Hide the visible axis text as decoration and give values through the marks' names (Apple HIG, this dictionary's demo).",
  ],
  confusables: [
    { slug: "gridlines", diff: "Gridlines are light lines that extend from the ticks across the plot area. The axis is the reference ruler at the edge (ticks, labels, title)." },
    { slug: "reference-line", diff: "A reference line (target, average, limit) is drawn at one meaningful value. The zero baseline is part of the axis and marks where the value is 0." },
  ],
  wrong: [
    { text: "Start the Y axis at 50 so the differences show", slug: "bar-chart", why: "A bar chart must start at 0 for length to match the value. Starting above 0 makes small differences look several times bigger (this dictionary's demo)." },
  ],
  anatomy: {
    markup: ["Axis line, ticks (<line>), tick labels and axis titles (<text>) inside <svg> (this dictionary's demo)."],
    aria: ["Apple HIG: axis text can be hidden from assistive technologies — values come from each mark's name. This dictionary's demo sets the axis group to aria-hidden."],
    keyboard: ["The axis itself has no interaction."],
  },
  libraryNotes: {
    "shadcn:XAxis": "Recharts component — the docs' 'first chart' example adds the X axis with XAxis (the docs have no sentence about the Y axis)",
    "mui:ChartsXAxis, ChartsYAxis": "MUI X Charts",
    "antd:axis 옵션": "Ant Design Charts — not a component but one item in the chart config",
    "swiftui:AxisMarks, AxisTick": "Swift Charts",
  },
};

export default term;
