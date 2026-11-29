import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "dialog",
  tagline: "A window that floats above the main screen to ask or inform (umbrella term)",
  summary:
    "The name for any window that floats separately above the main screen to ask the user something or inform them. If it blocks the screen behind, it's a 'modal dialog'; if it doesn't, so the screen behind stays usable, it's a 'modeless (non-modal) dialog'. Modal is not a kind of dialog but a property.",
  kinds: {
    parent: "Dialog — a window that floats separately above the main screen",
    children: [
      { name: "Modal dialog", note: "Blocks the screen behind. You can't do anything else until you deal with the window." },
      { name: "Modeless (non-modal) dialog", note: "The screen behind stays usable. You move back and forth between the window and the main screen." },
    ],
  },
  table: {
    head: ["Aspect", "Modal dialog", "Modeless dialog"],
    rows: [
      ["Screen behind", "Blocked (usually dimmed)", "Still usable"],
      ["Examples", "Delete confirmation, login window", "Find and replace window, support chat window"],
      ["HTML", "<dialog> + showModal()", "<dialog> + show()"],
      ["Accessibility", "role=\"dialog\" + aria-modal=\"true\"", "role=\"dialog\""],
      ["Focus", "Trapped in the window; Esc closes it", "Tab can move outside the window; handle Esc yourself"],
    ],
  },
  usage: [
    "Any window used to ask the user something (confirmation, input) or inform them is a dialog.",
    "If the user must answer before moving on, make it modal; if it is used alongside the main screen while viewing it, make it modeless.",
    "In Korean industry practice, 'modal' has hardened into meaning 'a window that pops up in the middle of the screen' and is used as if it were the same word as dialog, but modeless dialogs exist too — tell the AI the property as well.",
  ],
  confusables: [
    { slug: "modal", diff: "Dialog is the name for any such window; a modal is one that has the property of blocking the screen behind (a modal dialog)." },
    { slug: "alert", diff: "An alert is a kind of modal dialog used for warnings and confirmations (role=\"alertdialog\")." },
    { slug: "bottom-sheet", diff: "A bottom sheet is a dialog shaped to rise from the bottom. If it blocks what's behind, it's modal; if not, modeless." },
    { slug: "popover", diff: "A popover is a lightweight overlay attached next to the element pressed, and closes itself when you click outside. A dialog is a separate window for an exchange with the user." },
    { slug: "popup", diff: "Popup is a catch-all word. Precisely, say whether it is a dialog (modal or modeless) or a new browser window." },
    { slug: "confirm", diff: "A confirmation dialog is the modal dialog used to ask 'Are you sure?'." },
    { slug: "backdrop", diff: "A backdrop is the layer (::backdrop) created behind a modal dialog opened with showModal(). It isn't created for a modeless dialog opened with show() (MDN)." },
    { slug: "permission-priming", diff: "Permission priming refers to the app's explanation screen that comes before the system permission prompt, and that sequence. Dialog is a component name for a window that holds an exchange with the user." },
  ],
  wrong: [
    { text: "Open the support window as a modal", slug: "modal", why: "You get a modal dialog that blocks the screen behind, so users can't view products while chatting. If it shouldn't block, say 'modeless dialog'." },
    { text: "Show a support popup", slug: "popup", why: "You may get a new browser window or a promotional layer popup. State the property too, like 'a dialog that doesn't block the screen behind'." },
  ],
  anatomy: {
    markup: [
      "A single <dialog> handles both properties: showModal() for modal, show() for modeless.",
      "Buttons inside <form method=\"dialog\"> close the window without a script.",
    ],
    aria: [
      "<dialog> is exposed as role=\"dialog\", and opening it with showModal() also applies aria-modal=\"true\" (the screen behind becomes inert).",
      "Give it a name by linking aria-labelledby to the window's title.",
    ],
    keyboard: [
      "Modal: on open, focus moves into the window, Tab cycles only within it, and Esc closes it and returns focus to the button that opened it.",
      "Modeless: Tab can move in and out of the window. Closing with Esc and returning focus must be built yourself.",
    ],
  },
};

export default term;
