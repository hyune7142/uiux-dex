import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "box-plot",
  tagline: "Boils a distribution down to a quartile box and whiskers for comparison",
  summary:
    "A chart that boils the distribution of a group of values down to a box (the middle half), a median line and whiskers (the spread). Morningstar Design System: it shows the distribution by summarizing the data into five values — minimum, lower quartile, median, upper quartile and maximum — making it easy to see how the data spreads, where it clusters, and outliers. DVC: it conveniently shows the data distribution through quartiles, and the lines extending from the box are called \"whiskers\". FT: it summarizes multiple distributions by showing the median (centre) and the range of the data.",
  usage: [
    "When comparing the distributions of several groups side by side, such as response times by channel, region or version.",
    "Outliers are shown separately as dots beyond the whiskers. Where the whisker ends are placed (minimum and maximum, or 1.5×IQR) differs from chart to chart, so state it in the legend or description (this dictionary's note — this demo uses 1.5×IQR).",
    "Reducing to five numbers hides shapes such as a group having two peaks — show the points too or check with a histogram (this dictionary's demo).",
  ],
  confusables: [
    { slug: "histogram", diff: "A histogram shows the shape of one group's distribution in detail with interval bars. A box plot reduces the distribution to five numbers to compare several groups side by side." },
    { slug: "error-bars", diff: "Error bars show how precise an estimate is (uncertainty). A box plot's whiskers show how far the data spreads (distribution) — they look similar but mean different things." },
  ],
  wrong: [
    { text: "Show the average checkout time by channel as bars", slug: "bar-chart", why: "Only one average is left, and the spread and outliers disappear. To compare distributions, say 'box plot'." },
  ],
  anatomy: {
    markup: ["For each group, a box (<rect>), median line, whiskers (<line>) and outliers (<circle>) (this dictionary's demo)."],
    aria: ["Group each box as one mark named 'Web: median 235 s, middle half 207.5–263.8 s, whiskers 180–300 s, outlier 520 s' (role=img) (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the group of boxes, ←/→ to the next group."],
  },
  libraryNotes: {
    "antd:Box": "Ant Design Charts",
  },
};

export default term;
