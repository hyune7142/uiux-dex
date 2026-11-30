import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chart-text-alternative",
  tagline: "Short and long descriptions that convey a chart's content as text and tables",
  summary:
    "Text descriptions and data tables that give people who can't see a chart the same content. W3C: complex images such as graphs and charts need a two-part text alternative — first a short description that identifies the image, then a long description that puts the key information into text. USWDS: provide the information in the visualization as a data table screen readers can read, though a data table doesn't tell the same story as the visualization. GSS: provide a table of the chart's data or a text description of the message the chart presents. Apple HIG: if you don't use Audio Graphs, provide a separate overview of the chart's structure and purpose.",
  kinds: {
    parent: "Chart text alternative",
    children: [
      { name: "Short description", note: "The image's name — what the chart is about and what the key point is (W3C)." },
      { name: "Long description", note: "Key points such as trend, highest and lowest, in text (W3C, GSS)." },
      { name: "Data table", note: "The same values as a table (USWDS, GSS). Also a data download (GSS)." },
      { name: "Audio graph", note: "VoiceOver plays values as rising and falling pitch (Apple HIG Audio Graphs)." },
    ],
  },
  usage: [
    "On every chart in dashboards and reports — always a short description, and a table too when the values matter.",
    "In the short description, write the conclusion, like 'web and app grew, store stayed flat', rather than the shape, like 'bar chart' (this dictionary's note).",
    "Whether to show the table on screen (expandable) or only to screen readers depends on the audience — USWDS gives an example of a hidden table for screen readers.",
  ],
  confusables: [
    { slug: "data-table", diff: "A data table is a component that lays out values in rows and cells. A chart text alternative is a way of bundling a short description, a long description and a data table to convey the same content as the chart." },
    { slug: "use-of-color", diff: "Use of color is the principle of distinguishing things by shape and text as well as color. A chart text alternative is a way of conveying the whole chart's content as text to people who can't see it." },
  ],
  wrong: [
    { text: "Add alt to the chart", why: "A one-word name like 'chart' tends to get attached. Ask for the conclusion in the short description, plus a long description or data table (W3C's two-part description)." },
  ],
  anatomy: {
    markup: ["Inside <figure>: <svg role=\"img\" aria-label> + a long description <p id> + an expandable <table> (caption, th scope) (this dictionary's demo)."],
    aria: ["aria-label (short description) and aria-describedby (long description) on the svg. For an interactive chart that names each mark, switch to role=group (this dictionary's demo)."],
    keyboard: ["'Show data table' is an aria-expanded button — Enter or Space expands and collapses it (this dictionary's demo)."],
  },
  libraryNotes: {
    "shadcn:accessibilityLayer": "Turns on keyboard access and screen reader support — build the long description and data table yourself",
  },
};

export default term;
