import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "pricing-table",
  tagline: "A section that lines up each plan's price and features so you pick one",
  summary:
    "A section that puts one product's plans (free, team, enterprise and so on) side by side, shows how the features change as the price goes up, and lets you choose one. ui-patterns.com (Pricing table) says to use it when users want to see at a glance which plans exist and how they differ and when there are two or more versions to choose from, and not to use it when several products can be bought at once. The table lines up prices and features for comparison, and frequently asked questions such as how the free plan works, refund guarantees and billing methods are often placed right below it. Because the prices at the top can't be seen from the bottom of a long table, ui-patterns.com says to put prices at both the top and bottom or keep the table short. Baymard (Plan Matrix — also called Pricing Page, Subscription Plans, Plan Selector or Plan Options) says this screen is a key destination for users considering a subscription, letting them compare plans' prices and features side by side, and that users who can't quickly find a feature they need tend to assume no plan has it and drop the service from consideration.",
  usage: [
    "When there are two or more plans and you choose just one (ui-patterns.com). Don't use it where several products go into the cart at once.",
    "Make it quick to see which plan has the feature the user is looking for (Baymard). If the table is long, put prices at both the top and bottom (ui-patterns.com).",
    "ui-patterns.com also describes adding a middle plan to push people toward the pricier option (the Goldilocks effect) as \"a way of exploiting our psychological biases and manipulating us into choosing the option that yields greater profit\".",
  ],
  confusables: [
    { slug: "comparison-table", diff: "A comparison table compares the attributes of several products (or services) in columns and rows (Nielsen Norman Group). A pricing table is a section that puts one product's plans side by side, centered on price, so you choose one and sign up. Nielsen Norman Group says pre-selected static comparison tables suit membership tiers and pricing packages, so the two sometimes overlap." },
    { slug: "card-grid", diff: "A card grid is a layout that repeats same-size cards in a grid. Pricing tables also often place plans side by side as cards, but the purpose is to compare prices and features aligned row by row (ui-patterns.com)." },
    { slug: "hidden-costs", diff: "Hidden costs is a dark pattern that first shows only part of the price, leaving out mandatory fees, and adds them later — the FTC writes that drip pricing hinders price comparison. On a pricing table, state the total that must be paid." },
    { slug: "comparison-prevention", diff: "Comparison prevention is a dark pattern that makes comparison hard by varying units or tax inclusion across plans or hiding the cheap plan (FTC Price Comparison Prevention, deceptive.design's T-Mobile example)." },
  ],
  wrong: [
    { text: "Make a table comparing the specs of three products", slug: "comparison-table", why: "You get a comparison table of product attributes. To let people pick and sign up for one of a service's plans, say 'pricing table (plans)'." },
    { text: "Lay out several price cards in a grid", slug: "card-grid", why: "You only get a grid of same-shaped cards, without the aligned feature comparison, the recommended mark and the billing period switch." },
  ],
  anatomy: {
    markup: ["<section aria-labelledby> → billing period <fieldset> (two radio buttons) → an <li> per plan: name <h3> → price → description → feature <ul> → button (this dictionary's demo)."],
    aria: [
      "This dictionary's demo: the recommended plan is marked with the word 'Recommended' (not color alone), and changing the billing period is announced with role=\"status\".",
      "This dictionary's demo: the plan goes in the button name ('Start with Team') so the buttons can be told apart just by scanning them.",
    ],
    keyboard: ["Tab to the billing period radio buttons (change with ←/→) → the plan buttons, in that order."],
  },
};

export default term;
