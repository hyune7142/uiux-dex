import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "review-screen",
  tagline: "A screen just before sending that gathers the answers so they can be checked and changed",
  summary:
    "A screen shown just before an application or order is sent that gathers all the answers entered so far on one screen, so people can change anything that needs it and then send. The GOV.UK Design System (Check answers) puts one check answers screen just before the confirmation page in small to medium-sized processes, uses the page heading to say what to do, splits the content into sections, and gives each section a 'Change' link. After pressing Change and fixing an answer, pressing 'Continue' returns to the check answers screen without going through the process from the start again. It makes clear that the process is not finished until the user has confirmed their information is correct, and the send button clearly says what it does (e.g. 'Accept and send'). Baymard Institute's order review step is the step where nothing is final until the user confirms the order; 68% of the sites it studied send users who want to make changes at the review step back to earlier parts of the checkout, and some review screens are easily mistaken for an 'order complete' screen.",
  usage: [
    "The last step of an application or order where information was entered over several steps, just before the confirmation page (GOV.UK).",
    "Show the answers as a 'question: answer' list by section, with a 'Change' on each section (GOV.UK's text says \"next to each section\" — the example puts one on each row). After changing, people come straight back to the check answers screen (GOV.UK).",
    "Make it clear that nothing has been sent yet — don't let it look like a confirmation page (Baymard) — and have the button say what it does, like 'Accept and send' (GOV.UK).",
  ],
  confusables: [
    { slug: "confirmation-screen", diff: "A confirmation screen comes after sending and says 'it's done' along with the reference number and what happens next. A review screen comes before sending, while things can still be changed — Baymard says review screens are easily mistaken for confirmation screens." },
    { slug: "description-list", diff: "A description list (question: answer) is the part a review screen uses to show the answers (GOV.UK's example is a summary list with a Change link on each row). A review screen is the whole screen holding that list and the send button." },
    { slug: "shopping-cart", diff: "A shopping cart is the earlier step where you change what to buy and how many. A review screen is the step of checking everything one last time after shipping and payment have been entered." },
    { slug: "confirm", diff: "A confirm is a single small dialog asking 'Are you sure?'. A review screen is a whole screen gathering every answer entered." },
    { slug: "checkout-flow", diff: "A checkout flow is the whole set of steps from shipping to payment to review. A review screen is the single last step of it." },
  ],
  wrong: [
    { text: "Show a 'Done' screen when it's all finished", slug: "confirmation-screen", why: "You get the confirmation screen shown after sending. For a screen that checks and changes the answers before sending, ask for a 'review screen'." },
    { text: "Show an 'Are you sure you want to send?' dialog before sending", slug: "confirm", why: "You only get a yes/no dialog. To gather the answers and let people change them, say 'review screen'." },
  ],
  anatomy: {
    markup: [
      "<h1> (what to do) → for each section an <h2> + <dl> (each row a <dt> question, a <dd> answer, and a 'Change' link inside a <dd>) → confirmation text <p> → send <button>.",
      "Give each 'Change' link hidden text saying what it changes (e.g. 'Change <span class=\"sr-only\">delivery method</span>') — the same approach as GOV.UK's summary list example.",
    ],
    aria: [
      "This dictionary's demo: after changing an answer and coming back, focus returns to that row's 'Change'.",
      "This dictionary's demo: the result of sending is read out with role=\"status\".",
    ],
    keyboard: ["Tab moves through each row's 'Change' → the send button in that order. On the editing screen, Enter or 'Continue' brings you back."],
  },
};

export default term;
