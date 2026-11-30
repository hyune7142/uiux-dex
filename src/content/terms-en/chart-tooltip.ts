import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chart-tooltip",
  tagline: "A box that shows a point's values when you hover over or select a mark",
  summary:
    "A small box that shows the values and details at a spot when you point to or select a point or bar on a chart. Carbon: repeats the data point's values on both axes and any other relevant details. PatternFly: on hover, shows all the data points that match one position on the x axis. Cloudscape (Details popover): selecting the data area fixes the popover in place, which works well for assistive devices and devices without a mouse. Material: on phones, touch and hold to show a tooltip above the chart.",
  kinds: {
    parent: "Chart tooltip",
    children: [
      { name: "Item tooltip", note: "The values of one selected point or bar." },
      { name: "Axis (crosshair) tooltip", note: "Values of every series at the same x position in one box (PatternFly; MUI separates item and axis)." },
      { name: "Pinned popover", note: "Pinned by pressing — works without a mouse (Cloudscape)." },
    ],
  },
  usage: [
    "When there are too many points to label them all, showing exact values only when needed.",
    "Don't put key information only in a tooltip — Apple HIG says not to make key information visible only through interaction, and USWDS says assuming people can hover with a mouse loses some users.",
    "Also open it with keyboard focus and pressing, and close it with Esc (this dictionary's demo, the same idea as WCAG 1.4.13).",
  ],
  confusables: [
    { slug: "tooltip", diff: "A regular tooltip is a one-line description attached to a button or icon. A chart tooltip shows several values for a data point (series and axis values), and is grouped along an axis or pinned by pressing. Libraries name them differently too — MUI ChartsTooltip, shadcn ChartTooltip." },
    { slug: "data-label", diff: "A data label is text whose value is always visible. A chart tooltip appears only when you point to or select something." },
  ],
  wrong: [
    { text: "Attach a Tooltip component to the graph", slug: "tooltip", why: "The regular MUI or shadcn Tooltip (a speech bubble describing a button) gets attached and isn't tied to the data values. For charts, ChartsTooltip or ChartTooltip." },
  ],
  anatomy: {
    markup: ["An absolutely positioned box over the chart — a heading (category) + a color dot, name and value per series. For an axis tooltip, a dashed vertical line (this dictionary's demo)."],
    aria: ["The tooltip box is aria-hidden; the same values are read from the focused mark's name (role=img + aria-label) (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the chart, and moving between marks with ←/→ and ↑/↓ makes the tooltip follow. Press to pin, Esc to close."],
  },
  libraryNotes: {
    "mui:ChartsTooltip": "MUI X Charts. Separates item tooltips and axis tooltips",
    "antd:tooltip 옵션": "Ant Design Charts — a chart setting, different from the general Tooltip component",
    "shadcn:Tooltip": "A speech bubble describing a button or icon (this dictionary's tooltip). The value tooltip for charts is ChartTooltip.",
    "mui:Tooltip": "A speech bubble describing a button or icon (this dictionary's tooltip). The value tooltip for charts is MUI X's ChartsTooltip.",
  },
};

export default term;
