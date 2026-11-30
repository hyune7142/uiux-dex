import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "login-screen",
  tagline: "A screen for getting in with an ID and password, or for creating an account",
  summary:
    "The screen where you enter your ID and password to get into a service, and the screen where a newcomer creates an account. Carbon Design System sees login as the screen where users often first meet the product (\"Login is often the first interaction a user has with your product\"), and says IBM uses progressive authentication by default, taking the ID first and moving on with a 'Continue' button. The U.S. Web Design System (USWDS) keeps account creation, sign-in and multiple sign-in methods as one set of templates, and says that explaining why the account is being created is the best help. PatternFly's login page is a screen that lets people into an app by entering a username and password, and the username field is always required.",
  kinds: {
    parent: "Login and sign-up screens",
    children: [
      { name: "Single-step login", note: "The ID and password fields sit together on one screen (PatternFly default)." },
      { name: "Progressive login", note: "The ID is taken first, and pressing 'Continue' moves to the next step (Carbon — IBM default)." },
      { name: "Create account", note: "The screen where a newcomer creates an account. USWDS keeps it in the same set of templates as sign-in." },
    ],
  },
  usage: [
    "Carbon's parts: ID and password fields, 'Remember ID' (fills in the ID field next time — say that it is the 'ID' being remembered), a forgot-password link, and a create-account link (optional).",
    "When the ID or password is wrong, use the same error message that doesn't reveal which of the two was wrong (Carbon example: \"Incorrect IBMid or password. Try again.\").",
    "On the create-account screen, explain why an account is needed (USWDS).",
  ],
  confusables: [
    { slug: "password-input", diff: "A password input is one field on the screen (with hide/show button). A login screen is the whole screen holding that field plus the ID field and the forgot-password and create-account links." },
    { slug: "landing-page", diff: "A landing page is the first screen introducing the service to newcomers. A login screen is the door for people who already have an account or want to create one." },
    { slug: "guest-checkout", diff: "Guest checkout is the option that lets people order without going through login or sign-up, and the flow that puts sign-up after the order. A login and sign-up screen is the screen for getting in with an account." },
    { slug: "forced-action", diff: "Forced action is a dark pattern that makes people create an account to finish a task — FTC example: being told to create an account to continue with a purchase. The problem is not the login and sign-up screen itself but removing any way around it." },
    { slug: "two-factor-auth", diff: "A two-factor authentication screen is the step after the ID and password that asks for a second proof (a security code, etc.), and the login screen is the first step before it." },
    { slug: "password-reset", diff: "A password reset flow is the steps for setting a new password when you forget it, starting from the login screen's 'Forgot password' link." },
  ],
  wrong: [
    { text: "Make a password field", slug: "password-input", why: "You only get one field. For a screen with the ID field and the forgot-password and sign-up links, say 'login screen'." },
    { text: "If the ID doesn't exist, say 'ID not found'", why: "Carbon recommends the same error message whether the ID or the password is wrong. Ask for a message that doesn't reveal which one was wrong." },
  ],
  anatomy: {
    markup: [
      "Inside <form>, an ID <input autocomplete=\"username\"> with a <label>, a password <input type=\"password\" autocomplete=\"current-password\">, and a submit <button>.",
      "Forgot password and create account are links (<a>) to other screens.",
    ],
    aria: [
      "The error message is shown as text above the fields, and this dictionary's demo reads it out with role=\"alert\" (a general way of announcing errors, not guidance from the sources).",
      "For progressive login, this dictionary's demo moves focus to the password field when moving to the next step.",
    ],
    keyboard: ["Enter inside a field submits (Continue, Log in). Tab order is ID → (Remember ID) → password → button → links."],
  },
};

export default term;
