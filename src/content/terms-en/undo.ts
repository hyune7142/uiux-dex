import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "undo",
  tagline: "A flow that lets people reverse what they just did, and redo it if needed",
  summary:
    "A flow that lets users reverse what they just did (undo) and do again what they reversed (redo). For the problem of wanting to reverse an accidental input, ui-patterns.com says to let users easily reverse their own actions; it says undo matters more the more valuable the data that could be lost, to offer it wherever work could be lost, and \"Never use a warning when you mean undo\". It says undo builds trust that mistakes aren't permanent so people feel safe to explore, and that multi-level undo lets people build and examine a work path step by step. Apple Human Interface Guidelines (Undo and redo) says to let people predict the result of undoing (e.g. the menu name 'Undo Typing'), to show the affected place if the result is off screen, and not to put unnecessary limits on the number of undos. On macOS it says to put them at the top of the Edit menu and support Command–Z and Shift–Command–Z.",
  usage: [
    "Actions that could lose work, such as deleting, moving and overwriting (ui-patterns.com). Instead of an 'Are you sure you want to delete?' warning, do it first and let people undo it.",
    "Name what is being undone ('Undo: delete “Groceries”'). Make the undone result visible (Apple HIG).",
    "Allow undoing several times, and support the standard shortcuts (Command–Z, Shift–Command–Z) (Apple HIG, macOS).",
  ],
  confusables: [
    { slug: "snackbar", diff: "A snackbar is a notification strip that appears briefly at the bottom of the screen and can be the container for an 'Undo' button. Undo is what that button or shortcut does — the flow of reversing what you just did itself." },
    { slug: "confirm", diff: "A confirmation dialog asks 'Are you sure?' before running and blocks the flow. Undo runs first and lets people reverse it later — ui-patterns.com says never to use a warning when you mean undo." },
    { slug: "usability-heuristics", diff: "Nielsen's heuristic #3, 'User control and freedom', is the basis for undo — NN/g gives supporting undo and redo as a tip for this principle." },
    { slug: "slips-and-mistakes", diff: "Slips and mistakes are a classification of why errors happen, while undo is the safety net that cheaply reverses an error already made (NN/g)." },
  ],
  wrong: [
    { text: "Ask whether they really want to delete before deleting", slug: "confirm", why: "You get a confirmation window that blocks the flow. To delete at once and allow reversing, say 'undo'." },
    { text: "Show a notification at the bottom when something is deleted", slug: "snackbar", why: "You may get just a notification strip without a reversing action. Mention reversing too, as in 'a snackbar with an Undo button'." },
  ],
  anatomy: {
    markup: [
      "Toolbar: an 'Undo: (what)' <button> and a 'Redo: (what)' <button> (disabled when there's nothing to do) → a list <ul> (a 'Delete' <button> on each item).",
      "If you use shortcuts, announce them on the buttons with aria-keyshortcuts.",
    ],
    aria: [
      "This dictionary's demo: the results of deleting, undoing and redoing are read out with role=\"status\".",
      "This dictionary's demo: the restored item is briefly highlighted and focus moves to that item's button (following Apple HIG's 'show the result').",
    ],
    keyboard: [
      "This dictionary's demo: inside the demo area, Ctrl+Z (⌘Z) undoes and Shift+Ctrl+Z (⇧⌘Z) redoes. Reach the buttons with Tab and press Enter or Space.",
    ],
  },
};

export default term;
