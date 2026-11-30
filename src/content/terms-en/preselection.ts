import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "preselection",
  tagline: "A dark pattern that hands you an already-chosen default to steer your decision",
  summary:
    "A dark pattern that presents a default option that has already been chosen in order to influence a decision (deceptive.design). It exploits the default effect, people's tendency to leave a chosen option as it is — pre-checked boxes are common, and it can also mean putting products in the cart or preselecting options across several steps. FTC Appendix A describes it as preselecting a default that is good for the company and not for the user, and the EDPB calls it 'Deceptive snugness' (turning on by default the features and settings that use the most personal data).",
  usage: [
    "Examples from FTC Appendix A: add-on products like travel insurance or an extended warranty are added automatically unless the customer notices and removes them. A box allowing tracking cookies is pre-checked. The most expensive option is shown first instead of a cheaper or free one.",
    "deceptive.design: it is powerful because the burden of noticing, reading and working out the meaning falls on the user — if they miss it, it goes through as is. As an example it gives a pre-checked box for a monthly recurring donation on a political campaign's donation screen (reported by The New York Times). Reference names: Bad defaults (Bösch et al., 2016), interface interference (Gray et al., 2018).",
    "EDPB 'Deceptive snugness': because of the default effect, users rarely change a preselected option even when they can. The same guidelines write that if one option is emphasized in privacy settings, it should be the one that collects the least. NN/g groups the two together as 'Sneaking or preselection', writing that preselecting unnecessary options means users have to find them and uncheck them.",
    "Not every default is bad — the problem, per the FTC's definition, is preselecting what is good only for the company. For setting what benefits the user as the default (turning on protective settings, etc.), see the default effect entry.",
    "Korean law (current text, in force from 2026-07-21): Article 21-2(1)2 of the Korean Act on Consumer Protection in Electronic Commerce covers, while a purchase or use, membership sign-up, contract conclusion or the like is in progress, presenting optional items that ask whether the consumer wishes to offer to purchase, use, sign up for or contract for other goods etc., and inducing an offer for the other transaction by marking in advance, before the consumer chooses, that the consumer intends to make the offer. This dictionary does not judge whether a given screen falls under it (not legal advice).",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark pattern is the name for deceptive design as a whole, and preselection is one type of it that pushes you through defaults." },
    { slug: "default-effect", diff: "The default effect is people's tendency to leave most defaults as they are, and preselection is a dark pattern that uses that tendency to the company's benefit — deceptive.design and the EDPB both write that it exploits the default effect." },
    { slug: "checkbox", diff: "A checkbox is an on/off input component. Pre-checking boxes for marketing messages, tracking cookies or add-on products makes it preselection (FTC examples)." },
    { slug: "sneak-into-basket", diff: "Sneak into basket puts products you didn't choose into the cart in advance, and preselection chooses options in advance. The FTC gives getting people to buy unwanted products through pre-checked boxes as one form of Sneak-into-Basket, and NN/g groups the two together as 'Sneaking or preselection'." },
  ],
  wrong: [
    { text: "Leave the insurance box checked. They'll remove it if they want", why: "That's exactly what FTC Appendix A gives as an example of preselection — unless people notice and remove it, it's added automatically." },
    { text: "Start with two-factor authentication turned on", slug: "default-effect", why: "Setting the option that protects the user as the default is using the default effect for good. A default that's good only for the company is preselection." },
  ],
  anatomy: {
    markup: ["Leave <input type=\"checkbox\"> for add-on products and marketing consent without checked. Bundle only one thing per box — this dictionary's note."],
    aria: ["Put the price and result in the box's name ('Add travel insurance, ₩5,000'). Decide each box's initial checked state one by one, in the direction that benefits the user — this dictionary's note."],
    keyboard: ["Tab reaches every box and Space toggles it — a default made hard to change is a trick."],
  },
  sourceTitles: {
    "https://www.ftc.gov/reports/bringing-dark-patterns-light": "FTC — Bringing Dark Patterns to Light (report page, September 2022)",
    "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982": "Korean National Law Information Center — E-Commerce Act, Article 21-2(1)2",
  },
};

export default term;
