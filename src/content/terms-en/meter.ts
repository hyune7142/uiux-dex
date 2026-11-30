import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "meter",
  tagline: "A bar that shows where the current value sits within a fixed range",
  summary:
    "Shows, as a graphic, a single value within a range with a fixed minimum and maximum, like remaining battery or fuel level. APG defines it as \"a graphical display of a numeric value that varies within a defined range\", and says not to use it for progress like loading or task completion, but to use progressbar. HTML has a <meter> element, and low, high and optimum can say which end of the range is the preferable value; MDN says \"The browser may color the meter's bar differently depending on whether the value is less than or equal to the optimum value.\"",
  usage: [
    "A current value in a fixed range, like remaining battery or fuel level (APG's examples).",
    "Don't use it for values with no fixed end, like the world population (APG).",
    "To show progress, like loading or task completion, use a progress bar (progressbar) (APG).",
    "If a percentage alone is hard to understand, convey the value in understandable text, like '18 GB of 64 GB' (APG aria-valuetext).",
    "It's also drawn as a round gauge chart (MUI and Ant Gauge). NN/g says gauges that imitate analog instruments are harder to read than linear graphs, and to show targets and ranges too, a bullet chart fits narrow spaces.",
  ],
  confusables: [
    { slug: "progress-bar", diff: "A progress bar shows how far a task has progressed (role=\"progressbar\"). A meter shows not progress but the current value within a range, like a battery (role=\"meter\"). APG says not to use a meter for progress." },
    { slug: "circular-progress", diff: "A circular progress indicator shows task progress as a ring. Even if it's shaped like a round dial, if it's not progress but the current value within a range, it's a meter." },
    { slug: "slider", diff: "A slider is an input where you move a thumb to change the value. A meter only displays the value and has no keyboard interaction (APG: \"Not applicable.\")." },
    { slug: "chart", diff: "A chart draws several values together. A meter shows one value within a range as one bar." },
    { slug: "bullet-chart", diff: "A bullet chart adds a target line and rating bands to a performance bar to show performance against a target. A meter shows only one value within a range." },
  ],
  wrong: [
    { text: "Add a storage progress bar", slug: "progress-bar", why: "It isn't progress, but you get <progress> or role=\"progressbar\". A current value within a range is a 'meter' (APG's definition)." },
    { text: "Show a capacity slider", slug: "slider", why: "You get an input you drag to change the value. If it only displays, it's a 'meter'." },
  ],
  anatomy: {
    markup: [
      "<label for> + <meter min max value>. Leave out min and it's 0; leave out max and it's 1 (MDN).",
      "low and high divide the range into low, medium and high, and optimum says which side is preferable. If optimum is between min and low, the lower range is the preferable value (MDN).",
    ],
    aria: [
      "The implicit role of <meter> is meter (MDN). If you build it yourself, use role=\"meter\" with aria-valuenow, aria-valuemin and aria-valuemax (APG).",
      "When conveying it only as a percentage would be hard to understand, give understandable text in aria-valuetext. If there's a visible label, connect it with aria-labelledby (APG).",
    ],
    keyboard: ["No keyboard interaction — the keyboard section of the APG meter pattern says \"Not applicable.\""],
  },
  libraryNotes: {
    "mui:Gauge": "MUI X Charts — a value within a range as an arc (gauge)",
    "antd:Gauge": "Ant Design Charts 仪表盘 (gauge)",
  },
};

export default term;
