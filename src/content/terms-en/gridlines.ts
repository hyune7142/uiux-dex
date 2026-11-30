import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "gridlines",
  tagline: "Light lines that run from the ticks across the plot area",
  summary:
    "Light lines that extend from the ticks across the plot area, helping people estimate the value of marks far from the axis. Apple HIG: they extend from a tick across the plot area so people can estimate a value when a mark isn't near an axis — too many can be visually overwhelming, and too few make values hard to estimate. GSS: lines that sit in the background of a chart, generally a maximum of ten is advised.",
  table: {
    head: ["Source", "Number of gridlines"],
    rows: [
      ["GSS", "Generally a maximum of 10"],
      ["ONS", "6 to 10 on desktop, 3 to 6 on phones"],
      ["Apple HIG", "No number — neither too many nor too few"],
    ],
  },
  usage: [
    "A few lines along the value axis of line and bar charts where values need to be estimated.",
    "Use fewer lines on small screens (ONS).",
    "A light color so they stand out less than the data, with only the line at 0 darker (ONS, this dictionary's demo).",
  ],
  confusables: [
    { slug: "chart-axis", diff: "The axis is the reference ruler at the edge (ticks, labels, title). Gridlines are background lines that extend from those ticks into the plot area." },
    { slug: "reference-line", diff: "A reference line is drawn darker (usually dashed) at one meaningful value, such as a target or average. Gridlines are laid down lightly at equal intervals." },
  ],
  wrong: [
    { text: "Draw lots of lines on the graph so the values are easy to see", why: "With too many gridlines, the grid stands out more than the data (Apple HIG). Say how many lines." },
  ],
  anatomy: {
    markup: ["An <svg> <line> at each tick, as wide as the plot area (this dictionary's demo)."],
    aria: ["Decorative, so aria-hidden (this dictionary's demo)."],
    keyboard: ["No interaction."],
  },
  libraryNotes: {
    "shadcn:CartesianGrid": "Recharts component — the docs' 'first chart' example adds a grid with it",
    "mui:ChartsGrid": "MUI X Charts Composition docs: 'Use ChartsGrid to add a grid to the component.'",
    "antd:axis 옵션 (격자선)": "Ant Design Charts — gridlines within the axis config",
    "swiftui:AxisGridLine": "Swift Charts",
  },
};

export default term;
