import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chart-zoom",
  tagline: "A control for picking a range of long data and viewing it larger",
  summary:
    "A control for picking a range of long time-series data to zoom into and moving it sideways. Material: zooming and panning are common chart interactions that affect how closely people study the data and explore the chart. PatternFly: brush and zoom properties magnify part of an area, bar, line or stack chart, and you drag to create a window around the range to zoom into. Carbon includes a zoom bar in its chart anatomy.",
  usage: [
    "For picking a range in a time series that turns to mush when drawn all at once, such as a year or thousands of points.",
    "Mark the current window on a small overview (brush) so people don't lose track of where they zoomed (this dictionary's demo).",
    "Don't rely on dragging alone — also allow choosing with start and end inputs or buttons (the same idea as WCAG 2.5.7, this dictionary's demo). Return with 'Show all'.",
  ],
  confusables: [
    { slug: "range-slider", diff: "A range slider is an input for choosing a range of values (price, etc.). A brush is a control for choosing the range of a chart to view, with a small overview behind its handles." },
    { slug: "drill-down", diff: "Drill-down goes one level down into the data (quarter → month). Zoom and pan narrow the range within the same level of data." },
  ],
  wrong: [
    { text: "Attach a range slider to the chart", slug: "range-slider", why: "A separate input slider for filtering values may appear. The chart part for choosing the range to view is a 'brush (zoom and pan)'." },
  ],
  anatomy: {
    markup: ["Main chart + a small overview and window below + start and end <input type=\"range\"> + a Show all button (this dictionary's demo)."],
    aria: ["A name for each range input ('Start: March'), and the visible range in the chart's name (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: ←/→ on a range input moves one month, Home/End to the ends."],
  },
  libraryNotes: {
    "shadcn:Brush": "Recharts component — a bar and small overview for zooming and panning along the X axis",
    "mui:Zoom and pan (ChartsZoomSlider)": "MUI X Charts Pro (paid)",
    "antd:slider 옵션": "Ant Design Charts 缩略轴 (thumbnail axis)",
  },
};

export default term;
