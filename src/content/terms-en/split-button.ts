import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "split-button",
  tagline: "A default-action button + a ▾ for choosing another way",
  summary:
    "Two buttons joined to look like one piece. The left one immediately runs the most frequently used default action, and the right ▾ button opens a menu of similar alternatives (Save as, Schedule send and so on). Pressing just the left side finishes the job in one step, so it is fast, and you choose another way only when needed. Material Design 3 has it as a 'split button', and its accessibility structure is two parts: a 'button + menu button'.",
  usage: [
    "When the same task has variants, like 'Send / Schedule send' or 'Merge / Squash and merge', and one is used far more often.",
    "Put only tasks of the same kind as the default action in the ▾ menu. Unrelated actions go in a separate menu button.",
    "If there is no settled default action (you have to choose every time), a plain menu button is the right fit.",
  ],
  confusables: [
    { slug: "button-group", diff: "In a button group, several action buttons are always visible with the same weight. A split button attaches a ▾ that opens the rest to one default action." },
    { slug: "menu-button", diff: "A menu button only opens a menu when pressed. In a split button, pressing the left side runs the default action immediately, and only the right ▾ opens the menu." },
    { slug: "button", diff: "A button is one action. A split button is a set that attaches a ▾ button for choosing another way to a default-action button." },
    { slug: "segmented-control", diff: "A segmented control also looks like joined buttons, but it is an input for 'choosing' one of its segments. The two parts of a split button do different jobs: running and opening a menu." },
  ],
  wrong: [
    { text: "Send dropdown button", slug: "menu-button", why: "You get a menu button that only opens a menu, so 'Send' takes two presses. If the default action runs immediately, say 'split button'." },
    { text: "Send segment", slug: "segmented-control", why: "You get an input that chooses one of its segments. For running + a menu of other ways, say 'split button'." },
  ],
  anatomy: {
    markup: ["Inside <div role=\"group\" aria-label=\"Send\">: <button>Send</button> + <button aria-haspopup=\"menu\">▾</button> + a role=\"menu\" list.", "Draw the two with only their edges joined so they look like one piece. Put a thin line between them."],
    aria: ["Give the ▾ button a name (aria-label='Send options') and aria-expanded.", "The menu is role=\"menu\" / \"menuitem\". The default-action button is a regular button."],
    keyboard: ["Tab: stops at the default button, then at the ▾ button.", "On ▾, Enter / Space / ↓ opens the menu, ↑/↓ moves, Enter runs, Esc closes and returns focus to ▾."],
  },
};

export default term;
