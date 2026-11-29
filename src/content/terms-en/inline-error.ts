import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "inline-error",
  tagline: "Text right beside a wrong field saying what's wrong and how to fix it",
  summary: "Text attached right next to a field filled in incorrectly in a form (GOV.UK puts it below the label and hint, above the input) that says what is wrong and how to fix it. The field's border changes too, and screen readers read it as a description linked to the field. WCAG 3.3.1 requires identifying the field in error and describing the error in text; color alone is not enough. Instead of a vague 'This field is required', say how to fix it, such as 'Include an @ in the email address'. Validate when the user leaves the field (blur), and while they are fixing it, clear the error as soon as it becomes valid — don't show red text before they have even finished typing.",
  usage: [
    "To point out fields that are in the wrong format or missing in sign-up and payment forms. Do not clear the value entered.",
    "Use the question's own words in the message and say how to fix it: for an empty field, 'Enter your name'; for format, 'Mobile number must be 10 to 11 digits'.",
    "If there are several errors on submit, also put an error summary at the top of the page, linking to each field with the same message (GOV.UK).",
    "Invalid state: WAI-ARIA 1.2 — do not set aria-invalid on a required field merely because the user has not entered anything yet. MDN :user-invalid matches only after the user has interacted with the invalid value.",
  ],
  confusables: [
    { slug: "character-count", diff: "A character count always shows how much is left while you type. An inline error message is text attached beside the field after something goes wrong (such as submitting while over the limit)." },
    { slug: "text-field", diff: "A text field is where you enter a value. An inline error message is text attached beside that field explaining what is wrong, linked to the field with aria-describedby." },
    { slug: "toast", diff: "A toast appears briefly in a corner of the screen and disappears, so you can't tell which field is wrong. An inline error message stays right beside the wrong field until it is fixed." },
    { slug: "alert", diff: "An alert dialog is a window that blocks the screen and requires pressing OK. Showing an alert dialog for a single input mistake means closing the window and finding the field again. An inline error message informs beside the field without blocking." },
    { slug: "callout", diff: "A callout is a guidance box that tells you in advance, before an error happens. An inline error message is the result attached to the field after the input is wrong." },
    { slug: "error-summary", diff: "An error summary gathers the wrong spots at the top of the page as links to each field. An inline error message attaches right beside the wrong field. GOV.UK says to show both." },
    { slug: "error-page", diff: "An error page is a single screen shown when the page itself doesn't exist (404) or the service is down. USWDS says to use field errors and alerts for form validation errors instead of the 404 template." },
    { slug: "change-blindness", diff: "Change blindness is the failure to notice changes outside your attention — NN/g writes that error messages and notifications can be missed this way too. This dictionary's note: an inline error message appears beside the field the user is looking at, which reduces that risk." },
    { slug: "slips-and-mistakes", diff: "Slips and mistakes distinguish the causes of errors; an inline error message is the UI that reports the result beside the field. NN/g says to warn in advance while people are typing, not after they finish." },
    { slug: "shake", diff: "Shake is motion that draws the eye to the wrong field (Cloudscape: a small shake on error); an inline error message is text that says what is wrong. Use them together." },
    { slug: "postels-law", diff: "Postel's law is the principle of accepting input liberally, which reduces the inputs you have to send back as errors. Input that still can't be accepted is reported with an inline error message saying what is wrong — this dictionary's note." },
  ],
  wrong: [
    { text: "Show a notification if the email is wrong", slug: "toast", why: "You get a toast that appears briefly in a corner of the screen, so people don't know which field is wrong and it disappears quickly. If it belongs beside the field, it's an 'inline error message'." },
    { text: "Show a warning popup if the input is wrong", slug: "alert", why: "You get an alert dialog that closes only when you press OK, which breaks the flow." },
  ],
  anatomy: {
    markup: [
      "<label> · (hint) · error text <p id> · <input>. Before the error text, a visually hidden 'Error:' (GOV.UK) or a ⚠ icon signals it by more than color.",
      "If submission was blocked, move focus to the first field in error (or to the error summary at the top).",
    ],
    aria: [
      "On the field, aria-invalid=\"true\" + aria-describedby=\"error text id\". Remove both once it is fixed.",
      "An error raised on leaving the field is read through aria-describedby alone when the user returns to the field. Do not use a live region that announces on every keystroke.",
    ],
    keyboard: ["There is no key interaction. On submit, focus goes to the first field in error, and the user moves between fields with Tab to fix them."],
  },
  libraryNotes: {
    "radix:Form (Form.Message)": "Preview stage — marked Preview in the Radix docs menu",
  },
};

export default term;
