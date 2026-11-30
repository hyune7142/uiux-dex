import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "occams-razor",
  tagline: "If they fit equally well, choose the one with the fewest assumptions",
  summary:
    "The principle that among several hypotheses that fit equally well, you should choose the one with the fewest assumptions (Laws of UX). Its Latin name is lex parsimoniae (the law of parsimony), and it is named after William of Ockham (c. 1287–1347), a 14th-century English Franciscan friar and philosopher. Ockham didn't state the principle explicitly himself, but he often wrote about similar ideas (IxDF).",
  usage: [
    "In design (Laws of UX): the best way to reduce complexity is not to create it in the first place. Examine each element and remove as much as possible without hurting function, and consider the work done only when nothing more can be removed.",
    "Applications IxDF gives: simple navigation, uncluttered screens, plain language, forms with few fields, information shown only when needed (progressive disclosure), and clear action buttons.",
    "Caution (IxDF): oversimplifying can drop needed features or make things harder to use. The right degree differs by user group, and complex tasks sometimes need complex solutions.",
    "IxDF's KISS article writes that Occam's razor is \"often misquoted\". It also isn't the same as KISS (Keep it simple, stupid) — IxDF writes that both value simplicity, but Occam's razor is a problem-solving principle of choosing the simpler of several alternatives (more strategic), while KISS is a principle of avoiding unnecessary complexity in design (at the tactical, execution level). So this dictionary doesn't list KISS as an alias.",
  ],
  confusables: [
    { slug: "aesthetic-usability-effect", diff: "The aesthetic–usability effect is the phenomenon of 'feeling' that a good-looking screen is easier to use, while Occam's razor is a design principle of removing unneeded elements. A pared-down screen can also look good, but they're different matters — this dictionary's note." },
    { slug: "hicks-law", diff: "Hick's law says decision time grows logarithmically with the number of options, while Occam's razor is a principle of removing assumptions and elements. IxDF writes that, though from different fields, both recommend simplicity and reducing unneeded elements." },
    { slug: "teslers-law", diff: "Tesler's law is the principle that some complexity can't be removed and someone has to bear it, while Occam's razor is the principle of removing what can be removed — this dictionary's note." },
  ],
  wrong: [
    { text: "Polish the screen to look nice", slug: "aesthetic-usability-effect", why: "This is a request to change the appearance. Occam's razor is a principle for weighing which elements to remove." },
    { text: "Cut the options to reduce the time it takes to choose", slug: "hicks-law", why: "That's Hick's law, the relationship between the number of options and decision time. Occam's razor is a principle of removing not just options but assumptions and elements in general." },
  ],
  anatomy: {
    markup: ["It's a design principle, not a UI component. On screen it shows up as removed menus, fields and decoration, settings merged into one, and shortened copy."],
    aria: ["When removing things, keep elements assistive technology relies on, like labels, skip links and error messages — they aren't decoration (this dictionary's note)."],
    keyboard: ["No keyboard interaction. After removing elements, check that the focus order of the remaining elements still matches the screen order."],
  },
};

export default term;
