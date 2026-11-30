import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "secondary-action",
  tagline: "Added motion that supports the main action without stealing the eye",
  summary:
    "Motion added to the main movement to support or emphasize it (number 8 of Disney's 12 principles). IxDF: secondary actions are used to support or emphasize the main action going on in a scene, and in UI they can be used to evoke the user's emotions — when a long form that takes a while is submitted, add a celebration animation (such as confetti) to the submit button. Smashing Magazine (Rachel Hinman): when a squirrel runs, the legs are the primary action and the bounce of the tail is the secondary action. A secondary action should emphasize the main action rather than draw attention away from it.",
  usage: [
    "Smashing Magazine's example: tapping a link in iPhone Mail makes the browser window swoop forward (primary action) while the Mail app recedes into the background (secondary action). The two happen at the same time, but the secondary action supports the primary one.",
    "Keep the secondary action smaller and shorter than the primary one, at the same time or slightly after. The meaning should still come through without it — this dictionary's note.",
  ],
  confusables: [
    { slug: "microinteraction", diff: "A microinteraction is a pair of one trigger and a small feedback tailored to it (Nielsen Norman Group); a secondary action is motion added to some primary action. If a button's check mark is the microinteraction's feedback, the sparkle spreading around it is the secondary action — this dictionary's note." },
    { slug: "staging", diff: "Staging is the principle that makes clear what the main subject is; a secondary action is motion that supports the main subject. If the secondary action stands out more, the staging falls apart — this dictionary's note." },
  ],
  wrong: [
    { text: "Blast confetti across the whole screen when sign-up completes", why: "It is bigger than the primary action (the completion mark), so it steals attention instead. Smashing Magazine says a secondary action should emphasize the primary action, not draw attention away from it." },
    { text: "Add a reaction animation when the button is pressed", slug: "microinteraction", why: "You may only get one piece of feedback for the press (a microinteraction). If you want motion that accompanies that feedback, say 'secondary action' separately." },
  ],
  anatomy: {
    markup: ["Put aria-hidden decorative elements (dots, sparkles) inside the same button as the primary action and spread them briefly with opacity and transform — this dictionary's note."],
    aria: ["A secondary action is decoration, so leave it out of screen reader output with aria-hidden, and announce the result (e.g. 'You're signed up') in text — this dictionary's note."],
    keyboard: ["No keyboard interaction. Let the next interaction happen without waiting for the secondary action to finish — this dictionary's note."],
  },
};

export default term;
