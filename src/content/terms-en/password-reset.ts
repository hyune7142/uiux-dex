import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "password-reset",
  tagline: "The steps that let someone set a forgotten password anew with a link or code",
  summary:
    "A flow in which someone who forgot their password sets a new one using a link or code received at their registered email or phone. GOV.UK: send users who forgot their password a link or code that starts the reset, and avoid password reset questions and password hints — email isn't a secure channel, so don't send passwords by email. OWASP: a Forgot Password service lets the user request a reset, and returns the same message within the same amount of time for existing and non-existing accounts. The 'Forgot password' link on the Carbon and PatternFly login screens is the entrance to this flow.",
  table: {
    head: ["Step", "What to do (source)"],
    rows: [
      ["1. Request", "Enter email or phone → the same notice ('Sent') whether or not the account exists (OWASP)"],
      ["2. Receive", "A reset link or code with an expiry, sent to the registered email or phone (GOV.UK). Single use, and invalid once it expires (OWASP)"],
      ["3. New password", "Enter the new password → send an email saying it changed — someone else may have started it (GOV.UK)"],
    ],
  },
  usage: [
    "Starts from the 'Forgot your password?' link near the password field on the login screen (Carbon, PatternFly).",
    "Don't use security questions (‘mother’s maiden name’) or password hints (GOV.UK).",
    "Don't reveal whether an account exists with messages like 'No account is registered with that email' (OWASP).",
  ],
  confusables: [
    { slug: "login-screen", diff: "A login screen is where you get in with a password you know, while a password reset flow is the steps for leaving it and setting a new one when you've forgotten." },
    { slug: "password-input", diff: "A password input is a single field (including show/hide), while a password reset flow is several screens: request, receiving the link and the new password." },
  ],
  wrong: [
    { text: "Email the password", why: "GOV.UK: email isn't a secure channel, so don't send passwords by email. Send a reset link or code with an expiry." },
    { text: "If it isn't a registered email, say 'no such account'", why: "OWASP: return the same message for existing and non-existing accounts so accounts can't be fished out." },
  ],
  anatomy: {
    markup: ["Step 1 <form>: <label>Email</label><input type=\"email\" autocomplete=\"email\">. Step 3: <input type=\"password\" autocomplete=\"new-password\"> (this dictionary's note)."],
    aria: ["Announce the 'Sent' notice with the next screen's heading or role=\"status\" (this dictionary's note)."],
    keyboard: ["Each step is a form submitted with Enter. When a new screen opens, move focus to its heading (this dictionary's note)."],
  },
};

export default term;
