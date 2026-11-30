import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "password-input",
  tagline: "A field that takes input hidden and briefly shows it with a button",
  summary:
    "A password field that hides the typed characters with ●. A 'Show' button is attached so you can check for typos: press it to see the text, press again to hide it. Not blocking paste or password managers' autofill is today's standard (WCAG 3.3.8).",
  usage: [
    "Sign-in, sign-up and change-password screens.",
    "With a 'Show' button attached, you don't need a separate 'Confirm password' field.",
    "Don't block paste, and let password managers fill it with autocomplete=\"current-password\" (sign-in) / \"new-password\" (sign-up).",
  ],
  confusables: [
    { slug: "text-field", diff: "A text field shows typed characters as they are. A password input hides them by default and briefly reveals them with a Show button." },
    { slug: "otp-input", diff: "An OTP input takes a short number received by text message, one digit per box, and verifies as soon as all are filled. A password is long text the user chose, entered hidden in a single field." },
    { slug: "login-screen", diff: "A login screen is the whole screen holding the password field, the ID field and the forgot-password and create-account links. A password input is one field inside it." },
    { slug: "password-reset", diff: "A password reset flow spans several screens, from the request and receiving a link to the new password; a password input is one field." },
  ],
  wrong: [
    { text: "Make a password input field", slug: "text-field", why: "You may get a field that only hides without a Show button, or the reverse, one where the text stays visible. Say 'a password input with a Show/Hide button'." },
    { text: "Add one more field to confirm the password", why: "It only makes people type the same thing twice. With a Show button, people check it right away with their eyes, no confirm field needed." },
  ],
  anatomy: {
    markup: ["<label for> + <input type=\"password\" autocomplete> + a <button type=\"button\">Show</button> beside it.", "Pressing Show switches the input type to text; on submit, switch it back to password."],
    aria: ["The Show button changes its text 'Show'↔'Hide' and announces the change (if you use aria-pressed, keep the text as is).", "Connect password rules (8 characters or more, etc.) to the field with aria-describedby."],
    keyboard: ["Tab: field → Show button. Space/Enter: toggle show/hide (focus stays on the button)."],
  },
  libraryNotes: {
    "radix:PasswordToggleField": "Preview stage — marked Preview in the Radix docs menu",
  },
};

export default term;
