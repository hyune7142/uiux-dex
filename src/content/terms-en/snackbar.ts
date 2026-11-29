import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "snackbar",
  tagline: "A notice strip at the bottom with one button (such as Undo)",
  summary:
    "A notice strip that appears briefly near the bottom of the screen. Along with a short message it can hold one action button, such as 'Undo', and it does not block what you are doing.",
  usage: [
    "When there is one follow-up action to take right away, such as 'Undo' after deleting or 'Retry' after a failed send.",
    "Offer only one action. If there are two or more, use another pattern (a dialog).",
    "If it has a button, users need enough time to press it — keep it from disappearing while it is hovered or focused.",
  ],
  confusables: [
    { slug: "toast", diff: "A snackbar can hold an action button; a toast shows only text and disappears on its own." },
    { slug: "bottom-sheet", diff: "Both appear at the bottom, but a snackbar is a notice strip that does not block the flow, while a bottom sheet is a panel that holds choices." },
    { slug: "floating-action-button", diff: "A floating action button is the primary action button floating in a corner of the screen. When a snackbar appears, the floating button moves up out of the way so they don't overlap." },
    { slug: "confirm", diff: "A confirm asks before running and blocks the flow. A snackbar's Undo runs the action first and offers a chance to reverse it, so it does not block the flow." },
    { slug: "swipe-actions", diff: "Swipe actions are the gesture of swiping a row to delete it. A snackbar is the short notice that offers 'Undo' after deleting." },
    { slug: "undo", diff: "Undo is the whole flow of reversing what you just did (button, shortcut, menu). A snackbar is the notice strip that briefly shows that 'Undo' button." },
  ],
  wrong: [
    { text: "Let me know with a toast when it's deleted", slug: "toast", why: "You get a notice with no button, so there's no way to undo. If undo is needed, say 'a snackbar with Undo'." },
    { text: "Put Undo in a window that slides up from the bottom", slug: "bottom-sheet", why: "You may get a bottom sheet that blocks the screen behind. If it's a strip that doesn't block the flow, say snackbar." },
  ],
  anatomy: {
    markup: [
      "Place the notice region (role=\"status\") in advance and put the message and button inside it.",
      "The action is one real <button>.",
    ],
    aria: ["It is read via role=\"status\". It does not move focus when it appears."],
    keyboard: [
      "The action button must be reachable with Tab.",
      "It must not disappear while focus or the pointer is on it (WCAG 2.2.1 Timing Adjustable).",
    ],
  },
};

export default term;
