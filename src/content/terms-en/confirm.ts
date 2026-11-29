import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "confirm",
  tagline: "A window that asks 'Are you sure?' before running an action",
  summary:
    "A modal dialog that asks 'Are you sure you want to …?' before actually carrying out the action the user pressed, and takes one of two answers: proceed or cancel. It is one use of a dialog. Unlike an alert, which only informs (closed with one button), it lets the user choose whether to go ahead. If the action is dangerous and irreversible, build it as an alert dialog (role=\"alertdialog\") — so a 'delete confirmation' is both an alert and a confirmation dialog.",
  table: {
    head: ["Aspect", "Alert", "Confirmation dialog", "Undo (snackbar)"],
    rows: [
      ["What it does", "Informs", "Asks whether to go ahead", "Does it first and offers a chance to undo"],
      ["Buttons", "Usually one 'OK' (two for a dangerous confirmation)", "Two: proceed and cancel", "One 'Undo'"],
      ["Browser built-in", "window.alert()", "window.confirm()", "None"],
      ["Role", "role=\"alertdialog\"", "role=\"dialog\" (alertdialog if dangerous)", "role=\"status\""],
      ["Flow", "Blocks", "Blocks", "Doesn't block"],
    ],
  },
  usage: [
    "To confirm once more right before an action that is irreversible or costly, such as paying, sending or deleting.",
    "Label the buttons with the action names ('Place order', 'Go back') instead of 'OK/Cancel' — people know what will happen even if they press without reading (Nielsen Norman Group).",
    "Ask too often and people press 'Yes' out of habit. For reversible actions, don't ask: run the action, then offer undo with a snackbar.",
    "Ant Design describes Popconfirm as a small confirmation shown in a bubble, lighter than a confirm window that covers the whole screen (alias 'popconfirm').",
  ],
  confusables: [
    { slug: "alert", diff: "An alert is a window that reports something urgent (it can close with a single button); a confirmation dialog asks yes or no before running something. A dangerous confirmation is where the two overlap, built as an alert dialog." },
    { slug: "dialog", diff: "Dialog is the name for any separate window; a confirmation dialog is the modal dialog used to ask 'Do it?'." },
    { slug: "modal", diff: "Modal is the property of blocking the screen behind. A confirmation dialog is always modal, but not every modal is a confirmation dialog (input forms, login windows and so on)." },
    { slug: "snackbar", diff: "A snackbar's undo doesn't ask; it runs the action first and then offers a chance to reverse it. When an action is reversible, it blocks the flow less than a confirmation dialog." },
    { slug: "review-screen", diff: "A review screen is a single screen that gathers all the answers entered and lets you fix them. A confirmation dialog is one small window asking 'Are you sure?'." },
    { slug: "undo", diff: "Undo runs the action first and lets you reverse it later — ui-patterns.com advises against using a warning when you mean undo. A confirmation dialog asks before running and blocks the flow." },
    { slug: "slips-and-mistakes", diff: "Slips and mistakes are the kinds of error a confirmation dialog tries to prevent. NN/g says confirmation dialogs shown every time get clicked through out of habit and can actually increase errors, so they should be combined with other methods." },
    { slug: "hard-to-cancel", diff: "Hard to cancel is a dark pattern that delays cancellation by piling on confirmations or inserting retention offers. One confirmation is fine, but the FTC writes that businesses should not make save attempts that unreasonably delay cancellation." },
    { slug: "confirmshaming", diff: "Confirmshaming has a similar English name but is not a confirmation dialog; it is a dark pattern that plays on shame through the wording of the decline option. Word a confirmation dialog's cancel button neutrally, like 'Go back' — this dictionary's note." },
  ],
  wrong: [
    { text: "Show an alert before ordering", slug: "alert", why: "You may get a notice window with only an 'OK' button and no way to cancel. To ask whether to go ahead, say 'confirmation dialog'." },
    { text: "Ask with window.confirm", why: "The browser's built-in window can't change its look or button text ('OK/Cancel'). If you need buttons named after actions, build it with <dialog>." },
  ],
  anatomy: {
    markup: [
      "Open a <dialog> with showModal(). Tell which answer was given from the value of the two buttons in <form method=\"dialog\"> (returnValue).",
      "The proceed button gets the action name and primary-button styling; cancel gets secondary-button styling.",
    ],
    aria: [
      "aria-labelledby (the question) + aria-describedby (the consequence) — what is being asked is read as soon as it opens.",
      "If it confirms a dangerous, irreversible action, build it as role=\"alertdialog\" (an alert dialog).",
    ],
    keyboard: [
      "On open, focus the safe side ('Go back'). Tab cycles only within the window, and Esc is the same as cancel.",
      "On close, focus returns to the button that opened the window.",
    ],
  },
  libraryNotes: {
    "shadcn:AlertDialog": "The default example is 'Are you sure?' with Cancel and Continue buttons",
    "antd:Popconfirm": "A lightweight bubble-style confirmation, not a modal window",
  },
};

export default term;
