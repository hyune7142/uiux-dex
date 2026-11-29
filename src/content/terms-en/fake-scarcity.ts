import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "fake-scarcity",
  tagline: "Says 'only a few left' when there are plenty",
  summary:
    "A dark pattern in which \"The user is pressured into completing an action because they are presented with a fake indication of limited supply or popularity\" (deceptive.design). It uses misleading messages about low stock or high demand to stir up the fear of missing out, and, \"By tapping into the scarcity cognitive bias\" — the tendency to value things that seem rare more highly — gets people to buy before fully weighing their options. FTC Appendix A lists, under 'Scarcity', 'False Low Stock Message' (saying stock is low when it isn't) and 'False High Demand Message' (saying demand is high when it isn't).",
  usage: [
    "FTC Appendix A's examples: a message saying only one item is left in stock and urging you to order quickly (False Low Stock Message), and '20 other shoppers have this item in their cart' (False High Demand Message). The FTC report body writes that workshop panelists discussed claims that an item is almost sold out when there is actually plenty of stock.",
    "deceptive.design's example: the shopping app 'Sales & Stock Counter' made it easy for store owners to show fake low-stock messages and fake sales numbers, and its promotional materials explained how to do it.",
    "deceptive.design's reference names: High demand message, low stock message (Mathur et al., 2019).",
    "The line with persuasion (NN/g): if the numbers are real, as with Booking.com's rooms left, and no shady methods are used (such as releasing rooms a few at a time), it is persuasion, not deception.",
    "Honest alternative: take the stock display from the real stock count, and when there is plenty, keep it to low-pressure wording such as 'In stock' — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark patterns are the whole family of deceptive designs; fake scarcity is the type that fakes stock or demand to rush you." },
    { slug: "scarcity-effect", diff: "The scarcity effect is the judgment tendency to value rare things more highly. Fake scarcity is a dark pattern that targets that tendency with made-up stock or demand indicators — deceptive.design writes that it taps into the 'scarcity cognitive bias'." },
    { slug: "badge", diff: "A badge is a small label that shows a status. An 'Almost sold out' or '1 left' badge that doesn't match real stock becomes fake scarcity — this dictionary's note." },
    { slug: "fake-urgency", diff: "Fake urgency fakes 'ending soon' (time); fake scarcity fakes 'only a few left' (stock, demand). The FTC groups them separately as Urgency and Scarcity." },
    { slug: "fake-social-proof", diff: "Fake social proof fakes other people's activity ('24 people are viewing now'). The FTC splits '20 shoppers have this in their cart' as False High Demand (scarcity), which fakes demand, from '24 people are viewing' as False Activity Messages (social proof)." },
  ],
  wrong: [
    { text: "Always show '2 left', regardless of stock", why: "This is 'saying stock is low when it isn't', which FTC Appendix A defines as a False Low Stock Message." },
    { text: "Add a '2 rooms left' indicator", slug: "scarcity-effect", why: "If it's the real number left, it's persuasion using the scarcity effect (NN/g). It becomes fake scarcity when the number is made up." },
  ],
  anatomy: {
    markup: ["Place the stock indicator as short text near the product name and price. If there is no real value, don't show it — this dictionary's note."],
    aria: ["Let the stock text be read just as it appears, and don't interrupt with role=\"alert\" every time it changes — this dictionary's note."],
    keyboard: ["There is no key interaction."],
  },
};

export default term;
