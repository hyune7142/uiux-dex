import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "trick-wording",
  tagline: "Wording that makes skim readers choose the opposite",
  summary:
    "A dark pattern that uses confusing or misleading language to get users to take an action they didn't want (deceptive.design). People scan-read online rather than reading every word, and this pattern exploits that habit, making a piece of content look like it says one thing when it actually says something else that is not in the user's best interests. FTC Appendix A defines 'Trick Questions' as using ambiguous or confusing language, often double negatives, to steer users toward things they don't want.",
  usage: [
    "FTC Appendix A's examples: \"Uncheck the box if you prefer not to receive email updates\"; a checkbox next to the phrase \"Decline the option of renewing your loan\", which if left unchecked is taken as agreeing to auto-renewal; and, when trying to cancel a subscription, a button labeled \"No, cancel\" that doesn't cancel but instead takes you out of the cancellation path.",
    "deceptive.design's example: from 2010 to 2013, Ryanair wrote \"Please select a country of residence\" prominently on a dropdown during flight booking. Choosing a country there also bought travel insurance, and \"No travel insurance required\", the option to leave insurance out, sat inside the country list (between Latvia and Lithuania) — an example of trick wording combined with visual interference.",
    "NN/g gives, as an example of 'visual or wording tricks', wording questions and answer options in misleading ways (double negatives and so on). A close type in EDPB Guidelines 03/2022, 'Ambiguous wording or information', informs users about how personal data is processed in vague, imprecise language so that they are left unsure (example: \"Your data might be used to improve our services\").",
    "Reference names on deceptive.design: Trick questions (Brignull, 2010; Mathur et al., 2019).",
    "Honest alternative: one action per box; phrase every box the same (positive) way, as in 'check to receive', and don't stack negatives. Name buttons for exactly what happens when pressed ('Cancel subscription', 'Keep subscription') — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark patterns are the whole family of deceptive design; trick wording is the type that misleads through words (double negatives, ambiguous options)." },
    { slug: "checkbox", diff: "A checkbox is an on/off input. Mixing 'check = receive' and 'check = don't receive' across boxes makes trick wording — FTC example: \"Uncheck the box if you prefer not to receive email updates\"." },
    { slug: "framing-effect", diff: "The framing effect is the tendency for choices to change depending on whether the same fact is framed as a gain or a loss. Trick wording is language that makes people misunderstand the fact itself — this dictionary's note." },
    { slug: "forced-action", diff: "Forced action makes users do something else to get what they want. deceptive.design writes that an optional action is sometimes made to look required through trick wording." },
  ],
  wrong: [
    { text: "Write 'uncheck if you don't want to receive' so people just skip past it", why: "That is exactly the wording FTC Appendix A gives as an example of Trick Questions." },
    { text: "Change '30% off' to 'Save $30'", slug: "framing-effect", why: "That is framing — saying the same fact in a different frame. If it doesn't make people misunderstand the fact, it isn't trick wording." },
  ],
  anatomy: {
    markup: ["Pair each consent box's <input type=\"checkbox\"> with a <label>, and have the label say in positive form what checking it does — this dictionary's note."],
    aria: ["Labels and button names are read the same way by screen readers. Don't add an aria-label that differs from the visible text and changes its meaning — this dictionary's note."],
    keyboard: ["A checkbox is toggled with Space. If the wording is confusing, keyboard users end up choosing the opposite just the same."],
  },
};

export default term;
