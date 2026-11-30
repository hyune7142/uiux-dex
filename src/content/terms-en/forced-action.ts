import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "forced-action",
  tagline: "Makes you do something unwanted in return for what you want",
  summary:
    "A dark pattern that makes users do something else they don't want as the price of giving them what they want (deceptive.design). It is sometimes combined with sneaking (so users don't notice) or trick wording (to make it seem more desirable), and sometimes an action that is actually optional is made to look required through visual interference or trick wording. FTC Appendix A defines 'Forced Registration or Enrollment' as making users create an account or share their information to complete a task (example: \"Create an account to continue with your purchase\").",
  usage: [
    "deceptive.design: in cookie consent screens it sometimes appears as \"bundled consent\" — several agreements are combined into a single action, making it hard or impossible to consent selectively.",
    "deceptive.design's example: in 2015, LinkedIn put a harmless-looking page titled \"Get stated by adding your email address\" in its sign-up steps, with a prominent \"Continue\" button. Its real function was to go into the user's inbox and take every email address it could find; the description text was grey on a blue background with low contrast, and the \"skip this step\" link was small, at the bottom right.",
    "Reference names on deceptive.design: Forced disclosure, privacy zuckering, friend spam (Brignull, 2010), forced registration (Bösch et al., 2016), forced action (Gray et al., 2018), forced enrollment (Mathur et al., 2019).",
    "Honest alternative: let users skip sign-up or information that isn't essential to the task, and give skipping the same weight as 'Continue'. For an order, offer guest checkout and suggest signing up after it's done — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark patterns are the whole family of deceptive design; forced action is the type that makes users do something else (sign up, hand over information, bundled consent) in return for what they want." },
    { slug: "login-screen", diff: "A login or sign-up screen is where users enter or create an account. Making users go through this screen to finish a task turns it into forced action — FTC example: \"Create an account to continue with your purchase\"." },
    { slug: "guest-checkout", diff: "Guest checkout is the option to order without signing up. It is an honest alternative that avoids forced action requiring sign-up before ordering (FTC Forced Registration) — this dictionary's note." },
    { slug: "trick-wording", diff: "Trick wording misleads with words; forced action makes users do something else in return for what they want. deceptive.design writes that the two are sometimes combined." },
  ],
  wrong: [
    { text: "Make sign-up mandatory to place an order", why: "That is the shape FTC Appendix A gives as its example of Forced Registration: \"Create an account to continue with your purchase\"." },
    { text: "Also add a way to order without signing up", slug: "guest-checkout", why: "That is guest checkout, which lets people order and put sign-up off. It is the way to avoid forced action." },
  ],
  anatomy: {
    markup: ["For a step that isn't required, put 'Skip' as a button the same size and contrast as 'Continue'. Collect each consent with its own checkbox — this dictionary's note."],
    aria: ["Put the result in the skip button's name ('Order without signing up'). Add required only to fields that are truly required — this dictionary's note."],
    keyboard: ["Skip is also reachable with Tab and activated with Enter. Don't push it far behind 'Continue' in the keyboard order — this dictionary's note."],
  },
};

export default term;
