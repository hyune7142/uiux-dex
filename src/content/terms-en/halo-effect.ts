import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "halo-effect",
  tagline: "One impression colors the judgment of the whole",
  summary:
    "Judging a whole person or thing by one of its traits (NN/g). The Decision Lab describes it as \"a cognitive bias that claims that positive impressions of people, brands, and products in one area positively influence our feelings in another area.\" Edward Thorndike first introduced it to academic circles in a 1920 paper, \"A Constant Error in Psychological Ratings\" (NN/g). In that study, when commanding officers rated their soldiers on intelligence, technical skill, reliability and so on, their overall feeling about each soldier seeped into the scores (The Decision Lab).",
  usage: [
    "It works both ways (NN/g): if one aspect is good, you see the whole as good; if one aspect is bad, you see the whole as bad. The negative side is also called the 'devil effect' or 'pitchfork effect' (NN/g) or the 'horn effect' (The Decision Lab), but NN/g recommends calling both the 'halo effect'.",
    "On the web (NN/g): people judge a whole site — and even the brand and products behind it — by the quality of its site search results. A horribly complicated sign-up lowers expectations for the rest of the service, and users who have had one bad experience carry those bad expectations with them even after the site is fixed.",
    "Looking good masks being easy to use: in a study by Lindgaard & Dudek (2002), sites rated as attractive had task failure rates averaging over 50%, yet satisfaction was high (NN/g). That's why usability evaluations weigh task performance and multiple sources of data rather than comments like 'it looks good'.",
    "Ethics: The Decision Lab writes that companies aim for the halo effect with celebrities and attractive faces, and points out that \"good marketing doesn’t always equate to a good product.\"",
  ],
  confusables: [
    { slug: "aesthetic-usability-effect", diff: "The aesthetic-usability effect is a one-directional phenomenon — 'looks good → seems easy to use'; the halo effect is the broader phenomenon of one trait (appearance, search quality, sign-up experience, etc.) spreading into judgments of every other trait. NN/g explains the high satisfaction with attractive sites as the halo effect." },
  ],
  wrong: [
    { text: "Make the screen pretty so it looks easy to use", slug: "aesthetic-usability-effect", why: "That's the aesthetic-usability effect, which deals only with looking good and seeming easy to use." },
    { text: "It got high marks for 'looks good', so usability is fine", why: "As in the study NN/g cites, attractive sites can still have high task failure rates — that's an illusion created by the halo effect." },
  ],
  anatomy: {
    markup: ["It's a judgment phenomenon, not a UI component. On screen it shows up in the elements that create first impressions (appearance, the quality of search results, the sign-up process)."],
    aria: ["For screen reader users, reading order, labels and error guidance become the first impression instead of appearance — this dictionary's note."],
    keyboard: ["There is no keyboard interaction."],
  },
};

export default term;
