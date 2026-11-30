import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "comparison-prevention",
  tagline: "Mixing units and bundles to make comparison hard",
  summary:
    "A dark pattern that makes it hard for users to compare products by combining features and prices in a complex way or making essential information hard to find (deceptive.design). When comparing is too hard, people tend to give up and choose hastily, and then they're more easily swept along by biases like social proof, authority and the default effect toward whatever benefits the company. FTC Appendix A defines 'Price Comparison Prevention' as making prices hard to compare by bundling, using different units (price per item versus price per ounce), or listing only a per-installment price ($10 a week) without disclosing the total number of payments or the total amount.",
  usage: [
    "deceptive.design's example: T-Mobile's plans page bundled slightly different features into each plan, and only two of the three plans listed prices including taxes and fees. The cheapest plan was hidden behind a \"Lowest priced plan\" link at the bottom of the page and opened in a window with a different style, so people had to memorize its price and features and come back to compare.",
    "FTC Appendix A puts this type in the 'Obstruction' group. The body of the same report writes that drip pricing also gets in the way of consumers comparing prices.",
    "Reference names on deceptive.design: Price comparison prevention (Brignull, 2010), obstruction (Mathur et al., 2019).",
    "The honest alternative: put the values to compare in the same units (yearly total, tax included), and put every plan in one table with the rows in the same order. Put the cheapest plan in the same place with the same styling too — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark pattern is the name for deceptive design as a whole, and comparison prevention is one type of it that makes comparison hard through units, bundles and hiding." },
    { slug: "pricing-table", diff: "A pricing table is a section that puts plans side by side to choose from. Using different units (weekly, monthly) or different tax inclusion for each plan makes it comparison prevention — FTC Price Comparison Prevention, deceptive.design's T-Mobile example." },
    { slug: "comparison-table", diff: "A comparison table puts products in columns and attributes in rows for comparing. Comparison prevention does the opposite, breaking the same rows and same units so people can't compare — this dictionary's note." },
    { slug: "hidden-costs", diff: "Hidden costs is showing mandatory fees only right before payment. The FTC writes that this kind of drip pricing gets in the way of comparing prices, but comparison prevention is a separate type that mixes units and bundles from the start to make comparison hard." },
  ],
  wrong: [
    { text: "List plan A per week and plan B per month", why: "That's the 'different units' FTC Appendix A gives as an example of Price Comparison Prevention." },
    { text: "Make a table with three products as columns, comparing specs in rows", slug: "comparison-table", why: "That's a comparison table that helps comparing. Keeping the same units and same rows is the opposite of comparison prevention." },
  ],
  anatomy: {
    markup: ["For plan comparisons, use a <table> with plans as columns and prices and features as rows (<th scope=\"row\">) so like rows can be compared — this dictionary's note."],
    aria: ["Write price cells with the unit in text ('$157.08 per year, tax included'). Don't leave the unit only in small print or a footnote — this dictionary's note."],
    keyboard: ["Instead of each 'Details' link in the table opening a different window, show the information right in the table. If you do open a window, it closes with Esc and returns to where you were — this dictionary's note."],
  },
};

export default term;
