import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "two-factor-auth",
  tagline: "A step that asks for a second proof, like a code, after the password",
  summary:
    "A login step that doesn't stop at the password but asks once more for a second proof, like a text message code or a backup code. Carbon: multi-factor authentication (MFA) requires more than one credential to verify identity — often a password plus a text message (SMS) code or a backup code (though Carbon says it doesn't yet have consolidated guidance). PatternFly: after checking the password, it takes an additional method such as an authentication code, SMS code or backup code, and can let people choose another verification method. GOV.UK: ask users to enter a security code when they sign in or do a higher-risk task, like changing their password.",
  usage: [
    "Right after login, or just before a higher-risk task like changing the password or withdrawing money (GOV.UK).",
    "Say where the code was sent (\"We’ve sent you a text message with a security code.\") and give a way to get it again with a \"Not received a text message?\" link (GOV.UK example).",
    "Add a link to choose another verification method (backup codes, etc.) for when this method can't be used (PatternFly 'More verification options').",
    "Apple HIG also says to require two-factor authentication to increase security.",
  ],
  confusables: [
    { slug: "login-screen", diff: "A login screen is the first step that takes the username and password, while a two-factor authentication screen is the next step that takes the second proof." },
    { slug: "otp-input", diff: "An OTP input is the field for entering a code (a component), while a two-factor authentication screen is the step that holds that field plus instructions, resending and choosing another method." },
  ],
  wrong: [
    { text: "Make 6 OTP boxes", slug: "otp-input", why: "You get only the field shape, and step guidance like where it was sent, resending and other methods is left out. For the whole screen step, say 'two-factor authentication screen'." },
    { text: "Make a login screen", slug: "login-screen", why: "You get only the first username-and-password step. Ask for the second-proof step separately." },
  ],
  anatomy: {
    markup: ["<h1> + a <p> saying where it was sent + <label>Security code</label><input autocomplete=\"one-time-code\" inputmode=\"numeric\"> (GOV.UK example) + a confirm button + resend and other-method links."],
    aria: ["If the code is wrong, link the error text below the field with aria-describedby and set aria-invalid=\"true\" (this dictionary's note)."],
    keyboard: ["When the screen opens, put focus on the code field, and confirm with Enter (this dictionary's note)."],
  },
};

export default term;
