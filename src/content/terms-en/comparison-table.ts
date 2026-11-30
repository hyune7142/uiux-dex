import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "comparison-table",
  tagline: "A table of a few products as columns and attributes as rows, for comparing",
  summary:
    "A table that puts a few products (or services) in columns and attributes in rows so their features can be compared quickly. Nielsen Norman Group (Kate Moran and Taylor Dykes, 'Comparison Tables for Products, Services, and Features') says that when there are few alternatives (usually fewer than 5–7), people weigh each one's pros and cons to choose, and that comparison tables best support that kind of decision. It distinguishes pre-selected static tables (suited to 5 or fewer) from dynamic tables where users pick the products to include, and recommends the standard layout with products as columns and attributes as rows, short text, sticky column headers when the table spans several screens, explanations of unfamiliar attributes, showing differences only, and removing items from the comparison. It says the biggest problem isn't design but missing or inconsistent attribute content. Baymard (Comparison Tool — also called Compare Feature or Comparison Table) says users have great difficulty both choosing products to compare from a list and comparing specs on the comparison screen, and names as common pitfalls specs that are stored and formatted inconsistently and a lack of plain-language explanations.",
  usage: [
    "If there are more than 5 things to compare, let people narrow them to 5 or fewer with other tools such as filters. On mobile, about 2 at a time may be the limit, but if there's room, don't restrict it to just 2 (Nielsen Norman Group).",
    "It's unnecessary for things people don't buy just one of (clothing), things chosen by appearance, cheap and simple things, or things that can't be compared with each other (Nielsen Norman Group).",
    "If there are many rows, let people choose which attributes to show or show only the differences, and let them remove items from the comparison (Nielsen Norman Group).",
  ],
  confusables: [
    { slug: "pricing-table", diff: "A pricing table is a section that puts one product's plans side by side, centered on price, so you choose one and sign up. A comparison table compares the attributes of several products in columns and rows — Nielsen Norman Group says static comparison tables also suit membership tiers and pricing packages." },
    { slug: "data-table", diff: "In a data table each row is one item, with the same attributes aligned in columns to sort and compare many rows. A comparison table turns this around, standing a few products up as columns and comparing attributes row by row (Nielsen Norman Group's standard layout), and recommends 5 or fewer products." },
    { slug: "working-memory", diff: "Working memory is the resource that runs short when you compare several products' pros and cons in your head, and a comparison table is external memory that carries that load for you (NN/g, Laws of UX)." },
    { slug: "comparison-prevention", diff: "Comparison prevention is a dark pattern that breaks common units and aligned rows to make comparison hard (FTC, deceptive.design). A comparison table does the opposite and helps comparison — this dictionary's note." },
  ],
  wrong: [
    { text: "Make the product list into a table", slug: "data-table", why: "You get a data table (sorting, filtering) with one product per row. To stand a few up as columns and compare them, say 'comparison table'." },
    { text: "Put three plans side by side with sign-up buttons", slug: "pricing-table", why: "You get a pricing table for choosing one plan, centered on price, and signing up. To compare product attributes, say 'comparison table'." },
  ],
  anatomy: {
    markup: ["<table> + <caption>, column headers <th scope=\"col\"> (products), row headers <th scope=\"row\"> (attributes) — the standard layout with products as columns and attributes as rows (Nielsen Norman Group)."],
    aria: [
      "This dictionary's demo: announces the number of rows hidden by 'Show differences only' and the products removed from the comparison with role=\"status\".",
      "This dictionary's demo: uses the words 'Yes' and 'No' instead of the ✓ and ✕ symbols, so meaning isn't conveyed by symbols alone.",
      "This dictionary's demo: when a product is removed, focus moves to the next product's remove button (or to 'Restore all' if no more can be removed), and when restored, to 'Show differences only'.",
    ],
    keyboard: ["Tab to 'Show differences only' (Space) → 'Remove from comparison' in each column header (Enter, Space) → 'Restore all'. Tab doesn't stop on the table cells themselves."],
  },
};

export default term;
