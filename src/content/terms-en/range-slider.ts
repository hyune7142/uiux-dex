import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "range-slider",
  tagline: "A track with two handles for picking a minimum–maximum span",
  summary:
    "A slider with two handles on one track, for picking a 'minimum – maximum' span in one go. It's common in price filters when shopping. The two handles can't pass each other (the lower handle's maximum = the upper handle's value), and each is a separate slider that stops on Tab.",
  usage: [
    "When filtering 'from how much to how much', such as price, area or time of day.",
    "If exact values matter, put minimum and maximum number fields next to it.",
    "Give each handle its own name ('Minimum price' / 'Maximum price'). If both are 'Price', screen reader users can't tell them apart.",
  ],
  confusables: [
    { slug: "slider", diff: "A slider picks one value with one handle. A range slider picks a span (minimum–maximum) with two handles." },
    { slug: "date-range-picker", diff: "A date range picker also picks start–end, but by tapping two dates on a calendar. A range slider drags two handles on a number track." },
    { slug: "chart-zoom", diff: "A brush (zoom and pan) is a control for picking the visible span of a chart, with a small overview drawing behind the handles. A range slider is an input for picking a value range such as price." },
  ],
  wrong: [
    { text: "Add a price slider", slug: "slider", why: "You get a one-handle slider, so people can only pick a 'maximum price'. For a span, say 'range slider (two handles)'." },
    { text: "Pick the price range like a calendar", slug: "date-range-picker", why: "If it isn't dates, a calendar shape doesn't fit." },
  ],
  anatomy: {
    markup: ["Track + filled span + two handles. Natively, it's sometimes built by overlapping two <input type=\"range\">.", "The current span in text beside it ('100,000 – 300,000 won')."],
    aria: ["Each handle gets role=\"slider\", aria-label, aria-valuenow/min/max and aria-valuetext.", "The lower handle's aria-valuemax = the upper handle's value; the upper handle's aria-valuemin = the lower handle's value."],
    keyboard: ["Tab: minimum → maximum handle. ←/→: one step, PageUp/PageDown: a large step, Home/End: as far as it can move."],
  },
  libraryNotes: {
    "shadcn:Slider": "An array of two values for a range",
    "radix:Slider": "Multiple thumbs",
    "mui:Slider": "An array for value",
  },
};

export default term;
