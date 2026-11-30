import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "error-bars",
  tagline: "Marks drawn around an estimate to show where the true value likely lies",
  summary:
    "Marks that draw, as whiskers or shading above and below an estimate (point or bar), the range where the true value likely lies. Cloudscape: visual markers representing uncertainty or variability in data, showing as a range how precise a data point is. DVC: they indicate estimated error or uncertainty, giving a general sense of how precise a measurement is. ONS: uncertainty is shown as a shaded band around a central estimate, and error bars aren't used on bar or column charts (they are harder to interpret).",
  kinds: {
    parent: "Uncertainty marks",
    children: [
      { name: "Error bars", note: "Whiskers above and below a point or bar (Cloudscape, DVC)." },
      { name: "Confidence band", note: "A shaded range around a line (ONS)." },
    ],
  },
  usage: [
    "When values are 'estimates', like survey results or forecasts — if a difference falls within the range, it's hard to call it a real difference (this dictionary's note).",
    "Sources disagree: Cloudscape uses them on line, bar and mixed charts and says not to use them on scatter or grouped bar charts, while ONS uses a dot chart with ranges instead of bars.",
    "State what the range is (standard deviation, 95% confidence interval, etc.) in the subtitle or legend (this dictionary's note).",
  ],
  confusables: [
    { slug: "box-plot", diff: "The whiskers of a box plot show how widely the data is spread (distribution). Error bars show how precise an estimate is (uncertainty) — similar shapes, different meanings." },
  ],
  wrong: [
    { text: "Draw a box plot of satisfaction", slug: "box-plot", why: "You get the distribution of responses (quartiles). To show how precise an estimate is, say 'error bars (confidence interval)'." },
  ],
  anatomy: {
    markup: ["<svg> points (<circle>) + whiskers above and below (three <line>s), or a shaded <path> around a line (this dictionary's demo)."],
    aria: ["Put the estimate and the range together in the point's name (this dictionary's demo)."],
    keyboard: ["No interaction."],
  },
  libraryNotes: {
    "shadcn:ErrorBar": "Recharts component — draws error margins as whiskers. There's no example in the shadcn/ui gallery",
  },
};

export default term;
