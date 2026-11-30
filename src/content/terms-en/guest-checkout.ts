import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "guest-checkout",
  tagline: "A flow that lets people order without signing up and puts sign-up off until later",
  summary:
    "A flow that doesn't make people who want to order create an account first, but lets them order as a guest and then create an account later if they want. Baymard Institute says that in its testing it often saw users wrongly conclude that signing up was required when the guest option was hard to see at checkout's account selection step (where people choose between signing in, guest and signing up). Its checkout guide says to put the guest option at the very top of the account selection step, above the sign-in and sign-up fields, as a button with the same weight as sign-in rather than a text link, with a name that includes the word 'Guest' ('Checkout as Guest'), and to put off sign-up until after the order is placed. ui-patterns.com's Lazy registration is a pattern that lets people use some features before formally signing up, making sign-up \"a small step, not an obligation\", and it says the light version is the online store's shopping cart (people add items and choose whether to sign up when they buy). Nielsen Norman Group (Anna Kaley, 2018) also says to put guest checkout on mobile above the sign-in and sign-up options, as the most prominent.",
  usage: [
    "The first step of a shop's checkout: 'Check out as guest' as the primary button at the very top, with sign-in below it (Baymard, Nielsen Norman Group).",
    "Suggest creating an account on the confirmation page after the order is done — Baymard says that when account creation was suggested before or during checkout, some participants hesitated and stopped going forward.",
    "Services in general that let people try things first instead of asking them to sign up first (ui-patterns.com Lazy registration).",
  ],
  confusables: [
    { slug: "login-screen", diff: "A login and sign-up screen is the screen for getting in with an account. Guest checkout is the option that lets people order without going through that screen, and the flow that puts sign-up after the order." },
    { slug: "checkout-flow", diff: "A checkout flow is the whole set of steps through shipping, payment and review. Guest checkout is the way in at its first fork without signing up." },
    { slug: "reciprocity-principle", diff: "The reciprocity principle says to give value first and ask afterwards. Guest checkout, which puts sign-up after the order, is a flow that follows it — NN/g gives requiring login before people have even tried something as an example of going against the reciprocity principle." },
    { slug: "forced-action", diff: "Forced action is a dark pattern that makes people sign up in order to order (FTC Forced Registration). Guest checkout is the side that removes that pressure — this dictionary's note." },
  ],
  wrong: [
    { text: "Show a login screen before ordering", slug: "login-screen", why: "You get a screen that asks people to log in first. To let people order without signing up, say 'guest checkout (ordering without an account)'." },
  ],
  anatomy: {
    markup: [
      "Account selection step <h2> → primary 'Check out as guest' <button> and a note <p> → divider → 'Sign in and check out' <button>.",
      "Confirmation page: order complete heading → 'Create an account (optional)' <button>.",
    ],
    aria: [
      "This dictionary's demo: when moving between steps, focus moves to the new step's heading, and the result of creating an account is read out with role=\"status\".",
    ],
    keyboard: ["The Tab order matches the screen order, so 'Check out as guest' comes first. Press with Enter or Space."],
  },
};

export default term;
