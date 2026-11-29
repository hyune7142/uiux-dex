import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "alert",
  tagline: "A window that delivers an important warning and closes only when answered",
  summary: "A warning window that reports something irreversible or an urgent problem and closes only when the user responds. It is a kind of modal dialog and does not close when you click outside it.",
  usage: [
    "To get confirmation right before an irreversible action, such as deleting an account or canceling a payment.",
    "To report a problem the user must know about now, such as an expired session.",
    "Shown too often, people press through without reading. A toast is enough to confirm a result.",
  ],
  confusables: [
    { slug: "modal", diff: "An alert is a modal dedicated to warnings and confirmations, so it doesn't close on an outside click and needs an answer. An ordinary modal has many uses, such as input." },
    { slug: "toast", diff: "An alert closes only when answered and blocks the flow. A toast doesn't block and disappears on its own." },
    { slug: "dialog", diff: "An alert is the kind of modal dialog dedicated to warnings and confirmations." },
    { slug: "confirm", diff: "A confirmation dialog asks 'Do it?' before running something and takes one of two answers, proceed or cancel. An alert is a window that informs, so it can close with a single button. An irreversible confirmation is where the two overlap, built as an alert dialog." },
    { slug: "inline-error", diff: "Input mistakes are not blocked with an alert; they are reported with an inline error message beside the field." },
    { slug: "callout", diff: "A callout is a note or caution box that always sits within the content without blocking. An alert blocks the screen and asks for confirmation." },
    { slug: "error-summary", diff: "An error summary is a box placed in the page, so it doesn't block, and its links go straight to the wrong fields. An alert blocks the screen and closes only when answered." },
  ],
  wrong: [
    { text: "Show a notification before deleting", slug: "toast", why: "You get a brief notice (a toast), and the item may be deleted without confirmation. If you need an answer, say alert." },
    { text: "Delete confirmation modal", slug: "modal", why: "You get an ordinary modal that closes on an outside click and the like, weakening its character as a warning." },
  ],
  anatomy: {
    markup: [
      "Open a <dialog role=\"alertdialog\"> with showModal().",
      "Name the buttons after their actions, such as 'Cancel' and 'Delete'. 'OK/Cancel' alone doesn't say what happens.",
    ],
    aria: [
      "aria-labelledby (title) + aria-describedby (warning text) — the screen reader reads the content as soon as it opens.",
      "It is different from role=\"alert\" (a notice region that is only read aloud, with no window).",
    ],
    keyboard: ["On open, focus the button on the reversible side ('Cancel').", "Tab cycles only within the window, and Esc is the same as Cancel."],
  },
  libraryNotes: {
    "shadcn:Alert": "A notice box placed within the page (this dictionary's callout). Our alert (a warning window that closes only when answered) is AlertDialog.",
    "mui:Alert": "A notice strip that doesn't block the flow. Our alert is a window that blocks the flow.",
    "antd:Alert": "A static notice box within the page. Our alert is a window.",
  },
};

export default term;
