import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "checkout-flow",
  tagline: "The flow from the cart to placing the order, through shipping, payment and review",
  summary:
    "The flow that runs from after the cart to placing the order, going through shipping details, payment method and order review in turn. Baymard Institute's checkout guide says to keep the flow linear and predictable (never showing the same screen twice), to match the progress indicator 1:1 with the actual steps when there are several and let people click back to past steps, and to say what comes next on the button, like 'Continue to Payment' instead of 'Continue'. It says to remove upsells, newsletter popups and forced sign-up in the middle of the flow, not to bring up new fees at the review step but let people fix things right there with 'Edit' links, and to make the 'Place Order' button the most prominent so the review screen isn't mistaken for a confirmation page. Nielsen Norman Group's (Anna Kaley, 2018) article on mobile checkout says to put the order summary (subtotal, tax, shipping) clearly visible near the top of the checkout screens and to make guest checkout the most prominent option.",
  usage: [
    "Cart → shipping → payment → review → place order. Make the progress indicator match the actual steps, and let people click back to past steps (Baymard).",
    "Write the next step on the button that moves forward ('Continue to payment'). Make the last button clear, like 'Place order' (Baymard).",
    "Keep the order summary visible near the top of the screen (Nielsen Norman Group), and don't bring up fees seen for the first time at review (Baymard).",
  ],
  confusables: [
    { slug: "shopping-cart", diff: "A shopping cart screen is where you change what to buy and how many — the screen before the checkout flow starts. The checkout flow is all the steps that follow: shipping, payment and review." },
    { slug: "review-screen", diff: "A review screen is the single last step of a checkout flow. The checkout flow holds the shipping and payment steps as well as that review step." },
    { slug: "confirmation-screen", diff: "A confirmation screen appears after the order has been placed, once the checkout flow is over. The checkout flow is the steps up to pressing the place-order button." },
    { slug: "guest-checkout", diff: "Guest checkout is one option at the first fork of the checkout flow (sign in, sign up or guest) that lets people order without signing up. The checkout flow is all the shipping, payment and review that follows." },
    { slug: "hidden-costs", diff: "Hidden costs is a dark pattern that adds mandatory fees only at the last step of the checkout flow (FTC example: a convenience fee that appears only on the checkout screen)." },
  ],
  wrong: [
    { text: "Make a screen for checking everything before ordering", slug: "review-screen", why: "You only get a single review screen. For all the steps from shipping to payment to review, say 'checkout flow'." },
    { text: "Put a 1 2 3 indicator on the payment steps", slug: "step-indicator", why: "You only get the step indicator. If you want the step screens and buttons too, say 'checkout flow'." },
  ],
  anatomy: {
    markup: [
      "Header with only the logo → progress indicator <ol> → order summary <dl> → the current step's <form> (<fieldset>) → 'Continue to …' primary button.",
      "Review step: each step's answers in a <dl> (an 'Edit' button on each row) → primary 'Place order' button.",
    ],
    aria: [
      "The current step has aria-current=\"step\", and past steps are buttons that go to that step.",
      "This dictionary's demo: when moving between steps, focus moves to that step's heading, and the order result is read out with role=\"status\".",
    ],
    keyboard: ["Tab moves through the past steps in the progress indicator, the options and the buttons. Inside a radio group, use the arrow keys."],
  },
};

export default term;
