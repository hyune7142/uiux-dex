import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "hidden-costs",
  tagline: "Quote a low price, then add fees right before payment",
  summary:
    "A dark pattern that draws people in with a low advertised price, and only once they've spent time and effort reaching the checkout step lets them discover unexpected fees and charges (deceptive.design). Because of the time and effort already spent, users tend to go ahead and pay. FTC Appendix A splits it into 'Hidden Costs' (adding fees people don't know about) and 'Drip Pricing' (advertising only part of the total price at first and adding other mandatory charges late in the purchase process).",
  usage: [
    "Examples from FTC Appendix A: a convenience fee that appears only on the checkout screen (Drip Pricing), and an undisclosed processing fee taken out of a loan amount (Hidden Costs). The body of the FTC report writes that drip pricing gets in the way of comparing prices, and makes people see the fees only after they've already spent time choosing a product.",
    "Figures (side by side, by source): users of a ticket-selling site who weren't shown fees up front spent about 21% more and were 14.1% more likely to complete a purchase (deceptive.design — citing Blake et al. 2021). The body of the FTC report cites Blake et al. (2020) as about 20% more spent and 14% more likely to complete a purchase.",
    "Reference names on deceptive.design: Hidden costs (Brignull, 2010), Drip pricing (FTC, 2022), hidden legalese stipulations (Bösch et al., 2016), Misleading reference pricing (OECD, 2019).",
    "The honest alternative: from the very first price on product lists and detail pages, show the total including mandatory shipping and fees, so no mandatory amount appears for the first time at checkout — this dictionary's note.",
    "Korean law (current text, in force from 2026-07-21): Article 21-2(1)1 of the Korean Act on Consumer Protection in Electronic Commerce covers luring consumers or trading by a method of displaying or advertising, on the first screen of a display or advertisement announcing a price in a cybermall, only part of the total amount the consumer must pay (including, beyond the price of the goods etc., the costs necessarily incurred in providing them). Proviso: excluded where there is a justifiable reason why the total amount cannot be displayed or advertised and that reason has been made known to consumers in accordance with Ordinance of the Prime Minister. This dictionary does not judge whether a given screen falls under it (not legal advice).",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark pattern is the name for deceptive design as a whole, and hidden costs is one type of it that shows mandatory amounts late." },
    { slug: "checkout-flow", diff: "A checkout flow is the whole set of shipping, payment and review steps; hidden costs is adding mandatory fees only at its last step (the FTC's example: a convenience fee that appears only on the checkout screen)." },
    { slug: "pricing-table", diff: "A pricing table is a section for comparing plans mainly by price. Listing only part of the amount there, leaving out mandatory costs and adding them later, makes it hidden costs — the FTC writes that drip pricing gets in the way of comparing prices." },
    { slug: "sneak-into-basket", diff: "Sneak into basket adds 'products' you didn't choose; hidden costs shows unavoidable 'fees and charges' late. deceptive.design lists both as reference names under 'Sneaking'." },
    { slug: "comparison-prevention", diff: "Comparison prevention is a dark pattern that mixes units and bundles to make comparison hard from the start; hidden costs is showing mandatory fees late. The body of the FTC report writes that drip pricing also gets in the way of comparing prices." },
  ],
  wrong: [
    { text: "Show only the product price big on the list, and show the fees at checkout", why: "That's the shape FTC Appendix A defines as Drip Pricing — only part of the total price is shown at first and mandatory charges are added late." },
    { text: "Make a table comparing three plans side by side", slug: "pricing-table", why: "That's a pricing table for choosing a plan. If the values in the table are the full amount you have to pay, it isn't hidden costs." },
  ],
  anatomy: {
    markup: ["Show the price as one big total, with the breakdown right below in a <dl> (item, amount). Show the same breakdown in the payment summary as well — this dictionary's note."],
    aria: ["Make the total and the breakdown read in the same order. Don't put fees only in a tooltip (text that appears only on mouse hover) — the FTC gives hiding information in pop-ups that appear only on mouse hover as an example of 'Hidden Information'."],
    keyboard: ["There is no keyboard interaction. If there's a button that expands the breakdown, it opens with Enter or Space."],
  },
  sourceTitles: {
    "https://www.ftc.gov/reports/bringing-dark-patterns-light": "FTC — Bringing Dark Patterns to Light (report page, September 2022)",
    "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982": "Korean National Law Information Center — E-Commerce Act, Article 21-2(1)1",
  },
};

export default term;
