import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "otp-input",
  tagline: "An input where you enter a few received digits, one per box",
  summary:
    "An input for the 4–6 digit number received by text message or email. The boxes are split one digit each so you can see right away how many digits there are; typing moves to the next box, and when all are filled it verifies automatically. Let the phone find the number in the text message and autofill it (autocomplete=\"one-time-code\"), and a single paste must fill every box.",
  usage: [
    "Phone and email verification, two-step sign-in, payment PINs.",
    "Keep a single input underneath and only draw it as split boxes — then paste, autofill and deleting work on their own.",
    "Put a resend button and the time remaining (3:00) alongside. If the time is short, give a way to extend it (WCAG 2.2.1).",
  ],
  confusables: [
    { slug: "password-input", diff: "A password is long text the user chose, entered hidden in one field. A verification code is a short received number entered one digit per box, and it usually isn't hidden." },
    { slug: "date-input", diff: "A date input also has split boxes, but they are boxes with different meanings: year, month and day. Verification code boxes all hold one digit of the same kind, and together form one value." },
    { slug: "two-factor-auth", diff: "A two-factor authentication screen is a step holding the code field plus a note on where it was sent, resend and choosing another method; the OTP input is the field (part) inside it." },
  ],
  wrong: [
    { text: "Add a password field for the verification code", slug: "password-input", why: "You get a long field masked with ●, so you can't tell how many digits are left, and text-message autofill doesn't work either." },
    { text: "Make 6 number boxes", why: "Six real inputs come out, so a paste goes only into the first box and a screen reader reads each box separately. Say to draw a single input as boxes." },
  ],
  anatomy: {
    markup: ["<label> + a single <input inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength pattern=\"\\d*\">. The boxes are decoration drawn on top (aria-hidden).", "Resend button, time remaining."],
    aria: ["Put the number of digits in the label ('6-digit verification code').", "Announce the verification result and errors with role=\"status\"/aria-describedby."],
    keyboard: ["Typing a digit: to the next box. Backspace: delete the previous box. ⌘V/Ctrl+V: fill all at once."],
  },
  libraryNotes: {
    "radix:OneTimePasswordField": "Preview stage — marked Preview in the Radix docs menu",
  },
};

export default term;
