import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "negativity-bias",
  tagline: "Bad things weigh more than good things",
  summary:
    "The tendency to pay more attention to, and give more weight to, negative experiences than neutral or positive ones (NN/g). The Decision Lab writes that even at the same size, negative events have a greater effect on our state of mind, and cites Paul Rozin & Edward Royzman's 2001 paper \"Negativity Bias, Negativity Dominance, and Contagion\" as the research that first set out this bias.",
  usage: [
    "In UX (NN/g): a single usability flaw outweighs several good features you worked hard on. Users say nothing when things work, then criticize and remember for a long time when something doesn't match their expectations — like the participant who was still complaining an hour later about a typo seen early in a test. In NN/g's research, sites got better year after year but satisfaction stayed flat: failures weigh more than successes, and people compare against other sites.",
    "What to do (NN/g): follow design conventions (moving the logo from the left to the center made getting back to the homepage 6 times harder), match flows to expectations, use short reassuring copy that addresses worries in advance, write polite and helpful error messages, add moments of delight, and test, and test again.",
    "In reviews (The Decision Lab): just a few bad reviews can make people reconsider a purchase. It writes that responding to bad reviews publicly and constructively helps reduce their impact.",
    "Relation to loss aversion: NN/g gives a loss-side example — \"the bad feelings from losing $20 are stronger than the happy feelings of finding $20\" — as one example of negativity bias, and The Decision Lab also writes that negativity bias is connected to loss aversion.",
  ],
  confusables: [
    { slug: "peak-end-rule", diff: "The peak-end rule is remembering a whole experience by its most intense moment and its end; negativity bias is giving more weight to bad things. When a bad moment becomes the peak, the two overlap — this dictionary's note." },
    { slug: "loss-aversion", diff: "Loss aversion is the choice bias of feeling the 'loss' more strongly when weighing losses against gains; negativity bias is the tendency to pay more attention to, and give more weight to, bad experiences and information in general. Both NN/g and The Decision Lab explain loss aversion together with negativity bias." },
  ],
  wrong: [
    { text: "Add more good features to cover up the complaints", why: "NN/g writes that a single flaw outweighs several good features — get rid of the flaws first." },
    { text: "End on a nice last screen", slug: "peak-end-rule", why: "That's a peak-end rule request, polishing the final moment." },
  ],
  anatomy: {
    markup: ["It's a judgment phenomenon, not a UI component. On screen it shows up in error messages, reassuring copy, and reviews and star ratings."],
    aria: ["Link error messages to their field with aria-describedby, and announce errors that appear after submitting with role=\"alert\"."],
    keyboard: ["When an error occurs, move focus to the first field with an error or to the error summary so it can be fixed right away."],
  },
};

export default term;
