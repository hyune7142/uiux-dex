import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "heatmap",
  tagline: "A grid that shows values between two dimensions by the shade of each cell",
  summary:
    "A chart that shows a value in each cell of a grid split by two dimensions, horizontal and vertical, by the shade of its color. Carbon (Spatial charts): a two-dimensional visualization in which each value in a matrix is shown as a color, letting you see complex data at a glance, and the color range is most commonly sequential or diverging depending on the nature of the data. DVC: it shows data through variations in color, and when applied to a table format it is good for cross-examining data with several variables. A heatmap always needs a legend. FT: good for showing patterns between two categories, but less good at showing fine differences in amounts. A calendar heatmap made of date cells shows daily, weekly and monthly time patterns at the expense of precision in amounts (FT).",
  kinds: {
    parent: "Heatmap",
    children: [
      { name: "XY heatmap", note: "A grid of two categories, such as weekday × time slot (FT XY heatmap)." },
      { name: "Calendar heatmap", note: "A color for each calendar cell — like a daily activity record. 'Jandi' (Korean for grass) is an alias this dictionary gave it (a word not found in the sources)." },
    ],
  },
  usage: [
    "When looking for 'when things peak' patterns, such as visits by weekday × time slot or activity by date.",
    "When the shape of highs and lows matters more than comparing exact values (FT). Give exact values in a tooltip or data table.",
    "Always attach a color legend (fewer to more) (DVC). Use shades of one color from a sequential color palette (this dictionary's note).",
  ],
  confusables: [
    { slug: "calendar", diff: "A calendar is a screen where you see events written in date cells. A calendar heatmap shades date cells by color to show patterns in amounts." },
    { slug: "chart-color-palette", diff: "A chart color palette is a set of colors for data (categorical, sequential, diverging). A heatmap is a chart type that shades cells with the sequential or diverging colors among them." },
  ],
  wrong: [
    { text: "Color the visit count table", slug: "data-table", why: "You get a data table where the value text is the main point. To show patterns with color shades, say 'heatmap'." },
  ],
  anatomy: {
    markup: ["<svg> grid of <rect> cells, row and column header text, a color legend (gradient bar) (this dictionary's demo)."],
    aria: ["Each cell has its row and column names and value (role=img). Don't convey values by color alone — give them through names and a data table too (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the grid, ←/→ for the time slot, ↑/↓ for the weekday."],
  },
  libraryNotes: {
    "mui:Heatmap": "MUI X Charts Pro (paid)",
    "antd:Heatmap": "Ant Design Charts",
    "swiftui:RectangleMark": "Swift Charts. A rectangle mark — not a heatmap-specific name",
  },
};

export default term;
