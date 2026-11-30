import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chart-annotation",
  tagline: "Short text attached to a specific point, moment or range on a chart",
  summary:
    "Short text and marks placed next to a specific point, moment or range on a chart to say what happened there. Carbon: annotations highlight trends, averages, peaks and valleys and give additional information. ONS: point annotations comment on a specific data point, and a shaded range highlights a specific time period or range of values. Material: annotations highlight data points, outliers and noteworthy content. Apple HIG: descriptive titles, subtitles and annotations make the most important information in a chart stand out.",
  kinds: {
    parent: "Annotation",
    children: [
      { name: "Point annotation", note: "On a single data point (ONS)." },
      { name: "Line annotation", note: "A line with a name at a specific point in time or a limit value on an axis (ONS)." },
      { name: "Range (band) annotation", note: "Shades a time period or range of values (ONS)." },
    ],
  },
  usage: [
    "To show inside the chart 'why' a peak or valley happened (an event, a redesign, an outage).",
    "Keep it short — ONS says about 50 characters (10 to 12 words), one sentence, placed close to what it refers to.",
    "Screen readers may not read text inside the graphic, so provide the same content as text too (this dictionary's demo).",
  ],
  confusables: [
    { slug: "callout", diff: "A callout is a notice box placed in the body of a page. A chart annotation is short text attached to a specific point or range on a chart." },
    { slug: "reference-line", diff: "A reference line is a line drawn at one value on an axis, such as a target or average. In an annotation, the text describing an event or reason is the main thing (line annotations are where the two overlap)." },
  ],
  wrong: [
    { text: "Pop up a callout box on May", slug: "callout", why: "A notice box for the page may appear outside the chart. For an explanation of a specific point on a chart, say 'chart annotation (point annotation)'." },
  ],
  anatomy: {
    markup: ["<circle>, <line> and <rect> (band) plus <text> inside <svg> (this dictionary's demo)."],
    aria: ["Annotation text inside the graphic is aria-hidden, with the same content in a visually hidden list (this dictionary's demo)."],
    keyboard: ["No interaction."],
  },
  libraryNotes: {
    "swiftui:.annotation(position:alignment:spacing:content:)": "Swift Charts — attaches a view to a mark",
  },
};

export default term;
