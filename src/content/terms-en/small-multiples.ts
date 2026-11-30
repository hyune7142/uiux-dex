import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "small-multiples",
  tagline: "Splitting the same chart by group and laying the copies out in a grid",
  summary:
    "A method of drawing one small chart of the same type for each group of data (region, product) and laying them out in a grid. ONS: made of two or more panels, each showing the same type of chart with different data, and also called facet charts. GSS: also called 'panel charts' or 'lattice plots'. The EU data visualisation guide (data.europa.eu): drawing many observations or time series in one chart gets crowded, so small copies of the same chart are placed in a grid, each holding part of the data — to compare them, keep the x and y scales the same.",
  usage: [
    "When there are more than four lines (GSS recommends up to four lines in a line chart), or small series get squashed by large ones, split them by group.",
    "Use the same axis scale in every panel — different scales make comparison much harder (EU guide).",
    "12 panels or fewer, in a logical order (ONS). On narrow screens, two columns or one (this dictionary's demo).",
  ],
  confusables: [
    { slug: "card-grid", diff: "A card grid is a layout that places cards with different content in a grid. Small multiples repeat the same chart and axes for each group so they can be compared." },
    { slug: "dashboard-layout", diff: "A dashboard gathers different metrics and charts on one screen. Small multiples are one block that splits the same chart by group to answer one question." },
  ],
  wrong: [
    { text: "Four lines by region in one chart", slug: "line-chart", why: "The lines tangle and small regions get squashed at the bottom. Say 'small multiples' split on the same axes." },
  ],
  anatomy: {
    markup: ["A <ul> grid, each cell with a heading + a small chart on the same scale (this dictionary's demo)."],
    aria: ["Put the group and the axis range in each cell's chart name — 'Busan monthly sign-ups, Y axis 0–420' (this dictionary's demo)."],
    keyboard: ["No interaction."],
  },
};

export default term;
