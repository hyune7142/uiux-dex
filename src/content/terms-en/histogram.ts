import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "histogram",
  tagline: "A distribution drawn as bars counting values split into intervals",
  summary:
    "A chart that splits continuous values into intervals (bins) of equal width and draws how many fall in each interval as a bar to show the distribution. Morningstar Design System: it plots the distribution of one continuous variable by interval (bin), and the bar height is the frequency or count within the interval — used to see the distribution of continuous quantitative data such as height, distance or time. DVC: it shows the distribution of data over a continuous interval, and each bar is the frequency counted for its interval. Bar charts differ from histograms in that they don't show continuous change over an interval. FT: the standard way to show a statistical distribution — keep the gaps between bars small to highlight the 'shape' of the data.",
  usage: [
    "When seeing where continuous values such as response time, age or order amount cluster and how widely they spread.",
    "The shape changes with the interval width — too narrow and it's jagged, too wide and it blurs together (this dictionary's demo).",
    "The horizontal axis shows interval boundaries, the vertical axis shows counts (frequency) (this dictionary's note).",
  ],
  confusables: [
    { slug: "bar-chart", diff: "A bar chart compares values of separate categories (channels, regions). A histogram splits continuous values into intervals, counts them and draws touching bars (DVC)." },
    { slug: "box-plot", diff: "A box plot reduces a distribution to five quartile numbers to compare several groups side by side. A histogram shows the shape of one group's distribution in detail." },
  ],
  wrong: [
    { text: "Show a bar for each request's response time", slug: "bar-chart", why: "35 requests become 35 bars and the distribution doesn't show. Use a 'histogram', which groups them into intervals and counts them." },
  ],
  anatomy: {
    markup: ["<svg> touching bars (<rect>), interval boundaries on the horizontal axis, counts on the vertical axis (this dictionary's demo)."],
    aria: ["Each bar's interval and count as its name (role=img) (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the group of bars, ←/→ to the next interval."],
  },
  libraryNotes: {
    "antd:Histogram": "Ant Design Charts",
  },
};

export default term;
