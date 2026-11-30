import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "line-chart",
  tagline: "A chart that connects points with a line to show trends over time",
  summary:
    "A chart that connects values at regular intervals with a line to show flow and trends. Carbon: it plots data at regular intervals and connects them with lines to show trends over time and compare several data sets. Apple HIG: a line connects all the values in one series, and the slope of the line reveals the size of the change between values. USWDS: well suited to depicting trends over time with a continuous line.",
  kinds: {
    parent: "Line chart",
    children: [
      { name: "Basic line", note: "Connects points with straight lines. Make clear when data was collected with data-point markers (NN/g)." },
      { name: "Stepped line", note: "Steps between one point and the next (Carbon stepped line) — meaning the value stayed the same until the next point in time." },
      { name: "Multi-line", note: "Several series in one chart (Material multi-line). DVC says not to go over 3–4 lines per graph and to split into small multiples instead." },
    ],
  },
  usage: [
    "When looking at the trend of values that continue over time, such as sign-ups, revenue or visits.",
    "Don't connect across periods with missing values — Carbon \"Never interpolate between periods when data is unavailable.\", and GSS also says not to join the points on either side of a missing point.",
    "Where the Y axis starts differs by source — Carbon, ONS and HIG say a line chart doesn't have to start at 0, while USWDS says \"Line charts origin should start at zero, unless clearly noted.\" If you start above 0, say so clearly.",
    "If many series get tangled, color only the lines to emphasize or split them into small multiples.",
  ],
  confusables: [
    { slug: "area-chart", diff: "An area chart fills the space under the line with color to emphasize amounts and accumulation. For data that isn't stacked, use lines instead of areas (Cloudscape)." },
    { slug: "scatter-plot", diff: "A scatter plot doesn't connect the points and shows the relationship between two values. A line chart connects the points in time order to show the flow (NN/g)." },
    { slug: "chart", diff: "'Chart' is the umbrella term for all types. A line chart is the type that shows flow over time with a line." },
    { slug: "combo-chart", diff: "A combo chart draws lines and bars together in one chart (amounts as bars, rates as a line)." },
    { slug: "sparkline", diff: "A sparkline is shrunk to text size with no axes and shows only the flow next to a number. A line chart is a full chart with axes, ticks and a legend." },
  ],
  wrong: [
    { text: "Fill the area under the line to show the trend", slug: "area-chart", why: "Filling under the line makes it an 'area chart'. With several unstacked series, they hide one another and are hard to read." },
    { text: "Plot them as dots", slug: "scatter-plot", why: "Dots alone look like a 'scatter plot' with the order lost. For flow over time, connect them with a line." },
  ],
  anatomy: {
    markup: ["<svg> with <path> for lines, <circle> for data points, a value axis and a time axis, and a legend (this dictionary's demo)."],
    aria: ["The lines are decorative (aria-hidden), and each data point gets a name like 'April, app, 128 sign-ups' (role=img) — this dictionary's demo. Apple HIG: write names out, like 'June 6' rather than '6/6'."],
    keyboard: ["This dictionary's demo: one Tab to the chart, ←/→ for the month, ↑/↓ to move between lines (series). The axis tooltip shows all series' values for that month together."],
  },
  libraryNotes: {
    "shadcn:LineChart + Line": "Recharts components. The gallery has multiple-series, step and dots examples",
    "mui:LineChart": "MUI X Charts",
    "antd:Line": "Ant Design Charts",
    "swiftui:LineMark": "Swift Charts",
  },
};

export default term;
