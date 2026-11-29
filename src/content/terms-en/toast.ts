import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "toast",
  tagline: "A short, read-only notice that disappears on its own",
  summary: "A notice that briefly reports the result of what you just did and disappears on its own after a few seconds. It has no buttons and does not block what you are doing.",
  usage: [
    "To confirm a result, such as 'Saved' or 'Copied'.",
    "Include only information that is fine to miss. Because it disappears on its own, it is not suited to errors that must be read.",
    "The name comes from Android's Toast. Web libraries sometimes call notices with buttons 'toast' too.",
  ],
  confusables: [
    { slug: "snackbar", diff: "A toast has only text and disappears on its own. A snackbar holds one button, such as 'Undo'." },
    { slug: "alert", diff: "An alert closes only when you press 'OK' and blocks what you are doing. A toast does not block and disappears on its own." },
    { slug: "banner", diff: "A toast disappears on its own after a few seconds; a banner stays until the issue is resolved or it is closed." },
    { slug: "copy-button", diff: "A copy button usually does not show a separate notice; the button itself briefly changes to 'Copied'. A toast is a notice that appears in a corner of the screen and disappears." },
    { slug: "inline-error", diff: "An inline error message stays right next to the wrong field until it is fixed. If you report an input error with a toast, you can't tell which field it is, and it disappears quickly." },
    { slug: "notification-center", diff: "A notification center is a list that collects past notifications so you can view them later. A toast appears briefly and disappears." },
    { slug: "confirmation-screen", diff: "A confirmation screen is a single screen that stays, holding a reference number, next steps and a way to save a record. A toast is a short result notice that appears briefly and disappears." },
    { slug: "added-to-cart", diff: "An added-to-cart confirmation shows the added product's details and next paths until closed — Nielsen Norman Group advises avoiding overlays that disappear quickly. A toast shows one line and disappears on its own." },
    { slug: "change-blindness", diff: "Change blindness is the failure to notice changes outside your attention; a toast is a notice UI that appears briefly in a corner. NN/g writes that notifications can also be ignored due to change blindness — content that must not be missed should not be left to a toast alone (this dictionary's note)." },
  ],
  wrong: [
    { text: "Let me know with a popup when it's saved", slug: "modal", why: "You can easily get a modal that blocks the flow. If it's a notice that appears briefly and disappears, say toast." },
    { text: "Add Undo to the toast", slug: "snackbar", why: "If you need a button, it's a snackbar. If it disappears in 3 seconds like a toast, it's gone before you can press it." },
  ],
  anatomy: {
    markup: [
      "Place the region for notices (role=\"status\") on the screen in advance and swap in only the text. If the region is created together with the text, screen readers may miss it.",
      "Do not include buttons.",
    ],
    aria: [
      "role=\"status\" (read when it is its turn). Only urgent errors use role=\"alert\".",
      "Do not move focus — the key is not interrupting what the user is doing (WCAG 4.1.3).",
    ],
    keyboard: ["There is no keyboard interaction. So do not put essential information or actions only in a toast."],
  },
  libraryNotes: {
    "shadcn:Sonner": "shadcn Toast is deprecated — replaced by Sonner",
  },
};

export default term;
