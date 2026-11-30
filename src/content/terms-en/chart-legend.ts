import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chart-legend",
  tagline: "A key that tells what the colors and shapes mean",
  summary:
    "A small key that pairs a chart's colors, patterns and shapes with the series they stand for. Carbon: a legend summarizes visual properties such as colors and textures, helping people understand chart elements and interpret data accurately — when possible, avoid a legend and label the data directly. Apple HIG: a legend describes properties that aren't related to a mark's position (color, shape). Cloudscape: press a legend item to show or hide a series.",
  kinds: {
    parent: "Legend",
    children: [
      { name: "Static legend", note: "Shows only the pairs of color and name." },
      { name: "Interactive legend", note: "Hovering lowers the opacity of the other categories to 30%, and clicking keeps only that category (Carbon). Showing and hiding series (Cloudscape, PatternFly)." },
    ],
  },
  usage: [
    "When there are two or more series and it's hard to label line ends or bars directly.",
    "Position: Carbon puts it below; Material puts it below on desktop and above on phones.",
    "If legend items are buttons, announce whether a series is hidden with the pressed state (aria-pressed) (this dictionary's demo).",
  ],
  confusables: [
    { slug: "data-label", diff: "Data labels write names and values right at the end of bars and lines, replacing the legend (Material, Carbon). A legend is a separate color key." },
    { slug: "fieldset", diff: "A fieldset's legend is the title of a group of form fields (HTML <legend>). A chart legend is a key telling what colors and shapes mean — they only share a name." },
  ],
  wrong: [
    { text: "Add a legend", slug: "fieldset", why: "On a screen with a form, this can be taken as a fieldset title (<legend>). Say 'chart legend'." },
  ],
  anatomy: {
    markup: ["A <ul> list with a color swatch (decorative) and a name per item. If interactive, <button aria-pressed> (this dictionary's demo)."],
    aria: ["Color swatches are aria-hidden, and names are text. A hidden series has aria-pressed=false (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: Tab to each legend button, Enter or Space to hide or show."],
  },
  libraryNotes: {
    "mui:ChartsLegend": "MUI X Charts. A continuous color legend is ContinuousColorLegend",
    "antd:legend 옵션": "Ant Design Charts — the docs also describe using the legend to filter data",
    "swiftui:.chartLegend(_:)": "Swift Charts",
  },
};

export default term;
