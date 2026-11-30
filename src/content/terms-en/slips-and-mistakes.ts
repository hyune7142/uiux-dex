import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "slips-and-mistakes",
  tagline: "Errors where the hand slipped vs errors where the goal was wrong",
  summary:
    "The two kinds of user error distinguished by Don Norman (NN/g, IxDF). A slip is doing an action different from (often similar to) the one you intended — an unconscious error that happens on autopilot when you aren't paying full attention. A mistake is when the goal itself doesn't fit the situation — even carrying out the plan exactly leads to an error, and it's a conscious error that usually comes from a wrong mental model of how the screen works (NN/g). NN/g writes that, contrary to the term 'user error', the fault lies with the design that made the error easy to make.",
  table: {
    head: ["Kind", "What went wrong", "Examples from the sources", "How to prevent it (NN/g)"],
    rows: [
      ["Slip", "Execution — the goal is right but the action goes astray", "Typing 'i' instead of 'o', squeezing liquid soap instead of toothpaste onto a toothbrush (NN/g) · swiping too fast and picking the wrong item to delete (IxDF)", "Helpful constraints (the return date can't be picked before the departure date), search suggestions, good defaults, forgiving formatting (phone numbers are formatted automatically however they're typed)"],
      ["Mistake", "Goal — a wrong mental model leads to setting the wrong goal", "Taking the oil pressure warning light for a tire pressure warning and inflating the tires · children tapping a game ad video thinking it's the real game (NN/g)", "Find mental model gaps with user research, follow design conventions, communicate affordances (signifiers), preview results"],
    ],
  },
  usage: [
    "Paradoxically, slips are made often by experts who know the process well — because they pay less attention to familiar tasks (NN/g).",
    "Ways to prevent both (NN/g): reduce memory load (keep showing information needed across several steps), confirm before destructive actions (but confirmation dialogs that ask every time get clicked out of habit and actually increase errors), support undo, and warn before an error happens (remaining characters as you approach a character limit).",
    "IxDF also lists a third, the lapse — forgetting to do what you intended — and cites James Reason's Human Error (1990) as a reference. It writes that lapses can be reduced with reminders.",
    "Heuristic #5 of Nielsen's 10 usability heuristics, 'Error prevention', uses this distinction (NN/g).",
  ],
  confusables: [
    { slug: "confirm", diff: "A confirmation dialog is UI that asks once more before a destructive action, and slips and mistakes are the kinds of error such devices try to prevent. NN/g says overusing confirmation dialogs makes people click them out of habit and actually increases errors, so use them together with other methods." },
    { slug: "undo", diff: "Undo is a safety net that lets you cheaply reverse a slip or mistake already made (NN/g). Slips and mistakes are a distinction of why those errors happen." },
    { slug: "inline-error", diff: "An inline error message is UI that reports an error next to the field where it happened, while slips and mistakes are a distinction of the causes of errors. NN/g says to warn ahead while typing rather than after finishing (a character-limit warning)." },
    { slug: "mental-model", diff: "A mental model is the user's belief about how a system works, and a mistake happens when that belief is wrong and leads to setting the wrong goal (NN/g)." },
    { slug: "usability-heuristics", diff: "Heuristic #5 of Nielsen's 10 heuristics, 'Error prevention', divides errors into slips and mistakes, and this entry covers the two in detail." },
  ],
  wrong: [
    { text: "Add a big 'Please enter carefully' notice so users don't make errors", why: "NN/g writes that instead of scolding users or asking them to try harder, you should change the design so it produces fewer errors." },
    { text: "Show an 'Are you sure?' confirmation dialog on every button", slug: "confirm", why: "Confirmation dialogs that ask every time get clicked out of habit and actually increase errors (NN/g). Use them only for hard-to-reverse actions, together with undo." },
  ],
  anatomy: {
    markup: ["It's not a UI component but a kind of error. On screen it shows up as input constraints (min and max, dates that can't be picked), suggestion lists, defaults, previews, confirmation dialogs and undo."],
    aria: ["Connect warnings given while typing (remaining characters, etc.) to the field with aria-describedby, and announce with role=\"status\" only when the limit is exceeded so it isn't read out on every character (this dictionary's note)."],
    keyboard: ["Provide undo as a button, and add the shortcut (Ctrl or ⌘+Z) as an extra way."],
  },
};

export default term;
