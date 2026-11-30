import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chart-color-palette",
  tagline: "A set of chart colors chosen to fit the nature of the data",
  summary:
    "A system for choosing the set of colors used in charts to fit the nature of the data. Carbon: categorical (qualitative) palettes are best for distinguishing discrete categories with no relationship to each other, single-hue (sequential) palettes are good for relationship and trend charts, and a red-cyan palette has a natural association with temperature (diverging). Cloudscape: categorical palettes are for qualitative data and series with no set order. GSS: data where the order has meaning uses a sequential palette, and there are also 'focus charts' that use color to highlight only specific elements.",
  kinds: {
    parent: "Chart color palette",
    children: [
      { name: "Categorical", note: "Unordered categories (channels, regions) in different colors (Carbon, Cloudscape)." },
      { name: "Sequential", note: "Ordered values as lightness steps of one color (Carbon monochromatic, GSS sequential)." },
      { name: "Diverging", note: "Different colors on either side of a central reference value (this dictionary's note — Carbon gives the red-cyan palette associated with temperature as an example)." },
      { name: "Status and severity", note: "Status data such as normal, warning and danger (Cloudscape)." },
      { name: "Highlight (focus)", note: "Only one in color, the rest grey (GSS focus chart)." },
    ],
  },
  table: {
    head: ["Source", "Recommended number of series"],
    rows: [
      ["Cloudscape", "Up to 8 for lines and bars, up to 5 data points for pie and donut"],
      ["GSS", "4 categories as good practice for a basic chart"],
    ],
  },
  usage: [
    "First decide the nature of the data (unordered, ordered, either side of a reference), then choose the palette.",
    "Don't rely on color alone — add line styles, textures or direct labels (use of color).",
    "Keep separate light and dark sets and check contrast with the background (this dictionary's demo).",
  ],
  confusables: [
    { slug: "color-palette", diff: "A product color palette is the color steps used for the brand and screen elements. A chart color palette is colors chosen as categorical, sequential or diverging to represent data values and categories." },
    { slug: "semantic-color", diff: "Semantic colors announce states like success, warning and error with the same color across the whole screen. A chart color palette is colors that distinguish data series and values (status and severity palettes are where the two overlap)." },
    { slug: "heatmap", diff: "A heatmap is a chart type that fills cells with sequential or diverging colors. A chart color palette is the system for choosing those colors." },
  ],
  wrong: [
    { text: "Color the charts with the brand color palette", slug: "color-palette", why: "Brand color steps know nothing about the nature of the data (order, reference). Say which one: 'categorical / sequential / diverging'." },
  ],
  anatomy: {
    markup: ["Set colors as CSS variables (--chart-1…) with separate dark mode values (shadcn/ui, this dictionary's demo)."],
    aria: ["Give what each color means as text too — in the legend, names or a data table (this dictionary's demo)."],
    keyboard: ["No interaction."],
  },
  libraryNotes: {
    "shadcn:--chart-1 … --chart-5 (CSS 변수)": "Categorical color variables only — define sequential and diverging yourself",
  },
};

export default term;
