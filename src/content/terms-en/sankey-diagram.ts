import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "sankey-diagram",
  tagline: "A diagram between stages that shows the amount of flow by band width",
  summary:
    "A diagram that shows what flows from one stage to the next, and how much, by the width of its bands. Carbon (Flow charts): an alluvial or Sankey diagram is a flow diagram that shows two indicators of a dataset and how records are distributed between them, revealing correlations. DVC: shows flows and their quantities in proportion to one another, with the width of the arrows and lines representing magnitude or quantity. It's commonly used to show flows in a closed system or process, such as energy, money or materials, and flows can merge or split at each stage. FT (also called a river plot): shows changes in flow from one condition to another, and is good for tracing the outcome of a complex process.",
  usage: [
    "To see the amount of flow between stages, such as visit source → outcome (sign-up, leaving) or budget source → spending.",
    "With many stages and nodes the bands tangle — keep it to two or three stages and a few nodes (this dictionary's note).",
    "Give each band a name like 'Search → Signed up: 200' and provide a data table (this dictionary's demo).",
  ],
  confusables: [
    { slug: "treemap", diff: "A treemap shows the hierarchical makeup at one point in time by area. A Sankey diagram shows where amounts flow between stages by band width." },
  ],
  wrong: [
    { text: "Show outcomes by source as a treemap", slug: "treemap", why: "You can see the makeup at one point in time, but not what flowed from where to where. For flow between stages, say 'Sankey diagram'." },
  ],
  anatomy: {
    markup: ["<svg> nodes (<rect>) and wide curves connecting them (<path stroke-width>) (this dictionary's demo)."],
    aria: ["Each band named 'source → destination: amount' (role=img), node text aria-hidden (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the group of bands, ←/→ to the next band."],
  },
  libraryNotes: {
    "shadcn:Sankey": "Recharts component. There's no example in the shadcn/ui gallery",
    "mui:SankeyChart": "MUI X Charts Pro (paid)",
    "antd:Sankey": "Ant Design Charts",
  },
};

export default term;
