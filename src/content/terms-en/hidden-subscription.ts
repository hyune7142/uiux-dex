import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "hidden-subscription",
  tagline: "You thought it was a free trial, but you're charged every month",
  summary: "A dark pattern that signs users up for a recurring subscription or repeat payments without their knowing, with no clear notice or explicit consent (deceptive.design). You think you're making a one-time purchase, but a hidden clause in the terms enrolls you in a recurring subscription, and after sign-up no emails or notifications announce the recurring charges, so the payments go on for a long time. It is typically paired with hard to cancel. Appendix A of the FTC report calls it 'Hidden Subscription or Forced Continuity'.",
  usage: [
    "The two forms in FTC Appendix A: offering a free trial and then, when it ends, automatically charging a recurring fee without notice to anyone who didn't cancel. Or selling with a small one-time fee and then automatically enrolling people in a subscription or recurring purchase without consent.",
    "An experiment in the FTC report body (presented at its workshop): one version clearly stated that the first month was free and a monthly fee followed; the other said only that terms apply and mentioned the automatic monthly charge only in small gray text at the bottom of the page. More than twice as many people accepted the free trial in the hidden version.",
    "FTC report body: the US ROSCA allows internet recurring-payment (negative option) sales only when they (1) clearly and conspicuously disclose all material terms of the transaction before obtaining billing information, (2) obtain the consumer's express informed consent before charging, and (3) provide a simple mechanism to stop recurring charges.",
    "deceptive.design's example: in Figma, choosing 'can edit' in the share dialog created a new monthly subscription for the recipient, automatically charged to the inviter's card, and the cost was not shown anywhere on the screen. Reference names: Forced continuity (Brignull, 2010), negative option marketing (FTC, 2009).",
    "An honest alternative: right next to the start-trial button, state in body-size text 'when the trial ends, from when and how much is charged each month', and show auto-renewal as a setting you can turn on and off. Send a reminder before charging — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark pattern is deceptive design as a whole; a hidden subscription is the type that signs you up for recurring payments without your knowing." },
    { slug: "hard-to-cancel", diff: "A hidden subscription 'gets you in' without your knowing; hard to cancel 'keeps you from getting out' when you try to leave. deceptive.design writes that the two are typically paired." },
    { slug: "toggle", diff: "A toggle is a component that turns a single setting on and off immediately. Showing auto-renewal as a toggle with the amount and date beside it isn't hiding it; leaving it on and stating it only in the terms makes it a hidden subscription — this dictionary's note." },
  ],
  wrong: [
    { text: "Put the auto-payment notice only inside the terms link", why: "As in the FTC report's experiment, putting the automatic charge only in small text or inside the terms greatly increases the number of people who accept without knowing — the textbook hidden subscription." },
    { text: "Accept cancellations only by calling customer service", slug: "hard-to-cancel", why: "That's hard to cancel, blocking the way out. It is typically paired with a hidden subscription." },
  ],
  anatomy: {
    markup: ["Put the recurring payment terms (amount, frequency, first charge date) in the body text on the same screen as the start button. Show auto-renewal's state with a role=\"switch\" toggle or a checkbox — this dictionary's note."],
    aria: ["Link the payment terms sentence to the start button with aria-describedby so it becomes the button's description — this dictionary's note."],
    keyboard: ["Both the auto-renewal toggle and the cancel button are reachable with Tab and change with Space or Enter."],
  },
  sourceTitles: {
    "https://www.ftc.gov/reports/bringing-dark-patterns-light": "FTC — Bringing Dark Patterns to Light (report page, September 2022)",
  },
};

export default term;
