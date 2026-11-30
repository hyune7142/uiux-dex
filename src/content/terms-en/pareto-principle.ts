import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "pareto-principle",
  tagline: "Most of the results come from a small share of the causes",
  summary:
    "The principle that, for many events, \"roughly 80% of the effects come from 20% of the causes\" (Laws of UX). It's also called the '80/20 rule' (NN/g, IxDF). It comes from the Italian economist Vilfredo Pareto noticing in the 19th century that 80% of Italy's land was owned by 20% of its people, and according to NN/g, in the 20th century management consultant Joseph Juran popularized the name to mean investing effort in the \"vital few.\"",
  usage: [
    "80/20 is not an exact ratio: NN/g writes that there's no guarantee data will split exactly 80/20 — 5% of web pages may account for 67% of views, and on many social media sites 1% of users write 90% of the content. What matters is not the exact numbers but how lopsided things are, and the principle doesn't predict or explain when or why they're lopsided.",
    "In UX (NN/g): plot analytics data as a Pareto chart (bars sorted from largest plus a cumulative-percentage line) and put effort first into the few things that drive most of a metric — e.g. 3 features that caused 86% of negative feedback. IxDF's example: the hotel booking site LateRooms saw that 98.6% of users didn't use the menu and redesigned its homepage around search.",
    "The trap of looking only at the 20% (NN/g): Juran himself later revised \"the vital few and the trivial many\" to \"the vital few and the useful many.\" Focusing only on the 20% for too long leads to over-optimizing a few metrics, so leave capacity to look after the rest of the experience too.",
  ],
  confusables: [
    { slug: "dashboard-layout", diff: "A dashboard layout is a pattern for arranging metric cards and charts on one screen; the Pareto principle is a principle that helps you pick out which few metrics and features deliver most of the value and put them first — this dictionary's note." },
  ],
  wrong: [
    { text: "Keep only 20% of the features and delete the rest", why: "NN/g names focusing only on the 20% as a trap. Less-used features are still needed by someone, and taken together they can have a big impact." },
    { text: "Lay out metric cards on a dashboard", slug: "dashboard-layout", why: "That's a request to build a layout pattern. The Pareto principle is a criterion for choosing which metrics matter." },
  ],
  anatomy: {
    markup: ["It's a principle for setting priorities, not a UI component. On screen it shows up as layouts that put the most-used features first, and as Pareto charts (bars plus a cumulative line) on analytics screens."],
    aria: ["Don't convey a chart through the graphic alone — give the same values as a table or text too ('the top 3 features account for 82% of use')."],
    keyboard: ["There is no keyboard interaction. When the most-used features come first, keyboard users press Tab less too — this dictionary's note."],
  },
};

export default term;
