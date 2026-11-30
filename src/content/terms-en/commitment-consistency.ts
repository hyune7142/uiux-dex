import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "commitment-consistency",
  tagline: "Once people commit, even in a small way, they try to act in line with it",
  summary:
    "The tendency to act in line with past decisions and behaviors (NN/g's definition of behavioral consistency). It is 'Commitment & consistency', one of the six principles of influence set out by Robert Cialdini — in his words as quoted by NN/g, \"Once we have made a choice or taken a stand, we will encounter personal and interpersonal pressures to behave consistently with that commitment.\" The Decision Lab separately covers a close relative, commitment bias (which the same article also calls escalation of commitment): clinging to past behaviors, especially those shown in public, even when the outcomes are bad — and it writes that Cialdini deals with this bias in his six principles of persuasion.",
  usage: [
    "In UX (NN/g): the first commitment should be low-stakes (no personal information required) and easy to make. Fitbit has users set an exercise goal on first launch and keeps that goal and their progress on the dashboard at all times, and 23andMe follows a short mandatory survey with a link labeled Continue answering and a progress bar showing how many questions are left. Yelp lets people start writing a review without an account and shows encouraging microcopy while they type.",
    "Requiring account creation up front is a high-stakes commitment involving personal information, even if it's a single button, so it easily backfires (NN/g). Before trust has been built, even an email address feels like a big commitment. \"An all-or-nothing design will deliver nothing from most users.\"",
    "Technique: the \"foot-in-the-door\" approach — making a bigger request of someone who has agreed to a small one — is the classic example (The Decision Lab — giving an email address to get a discount code, which then leads to a purchase).",
    "Ethics: The Decision Lab writes that Cialdini identified principles that, \"when used ethically,\" increase persuasiveness, and it also points out the trap of clinging to past decisions even when the outcomes are bad. NN/g's Yelp example also includes a step where you must create an account to save the review you've written, which goes as far as exploiting the reluctance to lose something — it's more honest to keep a draft of what the user wrote and make sign-up optional (this dictionary's note).",
  ],
  confusables: [
    { slug: "goal-gradient-effect", diff: "The goal-gradient effect is putting in more effort the closer you get to a goal; commitment and consistency is wanting to keep going in line with a commitment or action you've already made. As in NN/g's 23andMe example, a progress bar touches both." },
    { slug: "wizard", diff: "A wizard is a screen flow that splits a long task into ordered steps; commitment and consistency is the principle by which a small commitment in the first step carries into the next ones. Keeping the first step easy and low-stakes lets this principle help — this dictionary's note." },
  ],
  wrong: [
    { text: "Say the review only gets saved once they sign up after finishing it", why: "That holds the user's writing hostage, so it goes as far as exploiting the reluctance to lose something — keep a draft and make sign-up optional (this dictionary's note)." },
    { text: "Add a progress bar so they make it to the end", slug: "goal-gradient-effect", why: "That's the goal-gradient effect, putting in more effort as the end gets closer. Commitment and consistency starts from a small first commitment." },
  ],
  anatomy: {
    markup: ["It's a persuasion principle, not a UI component. On screen it shows up as a light first choice (picking a goal), progress indicators that show that commitment again, and buttons that carry on, such as 'Continue'."],
    aria: ["Announce progress in text as well, with role=\"progressbar\" and aria-valuenow and aria-valuetext ('2 of 3')."],
    keyboard: ["There is no keyboard interaction. Make goal picking a radio group so it can be chosen with the arrow keys."],
  },
};

export default term;
