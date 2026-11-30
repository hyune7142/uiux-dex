import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "confirmation-screen",
  tagline: "A screen after a task that says it's done and gives the reference number and next steps",
  summary:
    "The screen shown once an application or order has been sent and the task is done. The GOV.UK Design System (Confirmation pages) puts a confirmation page at the end of a process and says it must include the reference number (if there is one), what happens next and when, the service's contact details, links to information or services people may need next, a link to give feedback, and a way to save a record (e.g. a PDF). Baymard Institute says that an order is followed by an order confirmation step and an email, that this step is often neglected and users are seen having trouble confirming their purchase, and that it is often the best place for secondary actions unrelated to the order (e.g. creating an account afterwards). The U.S. Web Design System (USWDS) says to let people download or print a record of what they submitted so they can confirm the submission is done. ui-patterns.com's Success state says that when someone has completed a meaningful first action, you should tell them what they achieved and show what to do next.",
  usage: [
    "The end of a process such as an application, order or sign-up (GOV.UK: \"at the end of a transaction\").",
    "A large heading (e.g. 'Application complete') + reference number + what happens next and when + contact details + saving a record (PDF, print) + a link to give feedback.",
    "An order confirmation page is a good place for secondary actions such as creating an account afterwards (Baymard). Celebrating even trivial things makes people feel treated like children (ui-patterns.com Success state: \"patronizing\").",
  ],
  confusables: [
    { slug: "review-screen", diff: "A review screen comes before sending, while things can still be changed. A confirmation screen comes after sending and says the task is done — Baymard says review screens are easily mistaken for confirmation screens." },
    { slug: "toast", diff: "A toast is a short result message that appears briefly and disappears. A confirmation screen is a single screen that stays, holding the reference number, what happens next and a way to save a record." },
    { slug: "checkout-flow", diff: "A checkout flow is the steps up to placing the order. A confirmation screen appears after the order is placed, once the flow has ended." },
  ],
  wrong: [
    { text: "Show a 'Done!' toast when it's sent", slug: "toast", why: "All that's left is a message that disappears after a few seconds, so the reference number and next steps can't be seen again. At the end of a process, ask for a 'confirmation screen'." },
    { text: "Show a confirmation screen before sending", slug: "review-screen", why: "You get a review screen shown before sending. To say the task is done after sending, ask for a 'confirmation screen'." },
  ],
  anatomy: {
    markup: [
      "At the start of <main>, a panel holding the heading <h1> + reference number, then a 'What happens next' <h2> + text, contact details, a save-record button and a feedback link.",
      "GOV.UK says that putting interactive elements such as links or buttons inside the green confirmation panel means they \"will not be accessible\" (along with a note that the panel or the focus style would need changing). This dictionary's recommendation: keep interactive elements outside the panel.",
    ],
    aria: [
      "This dictionary's demo: when the screen changes, focus moves to the confirmation heading so the screen reader reads that the task is done first.",
      "This dictionary's demo: the result of copying the number is read out with role=\"status\".",
    ],
    keyboard: ["Tab passes through copy number → save record → feedback link in that order."],
  },
};

export default term;
