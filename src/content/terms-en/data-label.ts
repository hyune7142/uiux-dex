import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "data-label",
  tagline: "A value or name written right next to a bar or point",
  summary:
    "Text that writes a value or series name right above a bar, next to a point, at the end of a line or inside a slice. Material: putting text labels on data makes its meaning clear and removes the need for a legend — in simple charts, elements can be labeled directly. Carbon: in-chart labels suit charts with predictable data and plenty of empty space, and labels in a circular chart give the share of the whole for a category. GSS: in a horizontal bar chart, labeling the first cluster directly means you don't have to rely on a legend.",
  usage: [
    "When exact values need to be read but there are only a few bars or points — values above bars, percentages inside slices.",
    "To replace the legend by putting series names at the ends of lines (direct labeling).",
    "When there are many points and text overlaps, only the highest, lowest and last values (this dictionary's note).",
  ],
  confusables: [
    { slug: "chart-legend", diff: "A legend gathers pairs of colors and names in a separate place. Data labels are written right next to the marks and sometimes replace the legend." },
    { slug: "chart-tooltip", diff: "A chart tooltip is a box that appears only when you hover over or select something. A data label is text that's always visible." },
  ],
  wrong: [
    { text: "Show the values on mouse hover", slug: "chart-tooltip", why: "You get a 'chart tooltip' that appears only on hover. To keep values always visible, say 'data label'." },
  ],
  anatomy: {
    markup: ["<svg> <text> at the end of a bar, above a point, at the end of a line or in the middle of a slice (this dictionary's demo)."],
    aria: ["The value is already in the mark's name, so the label text is aria-hidden (this dictionary's demo)."],
    keyboard: ["No interaction."],
  },
  libraryNotes: {
    "mui:barLabel": "MUI X Charts bar series property — set to 'value' to show the value on the bar",
    "mui:arcLabel": "MUI X Charts pie series property — labels in general are in the MUI X Charts Label docs",
    "antd:label 옵션": "Ant Design Charts",
  },
};

export default term;
