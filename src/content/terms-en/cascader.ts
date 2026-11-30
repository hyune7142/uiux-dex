import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "cascader",
  tagline: "A select where each choice opens the next level's list beside it",
  summary:
    "A select box where you go down levels in turn inside one panel to pick a final value: choose a province and that province's list of cities and districts opens to the right, choose again and the neighbourhood list below it opens. Ant Design says to use it \"When you need to select from a set of associated data set. Such as province/city/district, company level, things classification.\" and \"When selecting from a large data set, with multi-stage classifications separated for easy selection\", choosing cascade items in one float layer. Element Plus also says \"If the options have a clear hierarchical structure, Cascader can be used to view and select them.\" The WAI-ARIA APG has no pattern dedicated to this component.",
  usage: [
    "When picking one final value from data with fixed levels, such as an address (province → city/district → neighbourhood) or a product category (top → middle → bottom).",
    "If there are only two levels and few options, two dropdowns are simpler.",
    "If depths vary so that adding columns sideways is awkward (a folder structure), a tree select that expands with indentation inside one list fits. By default you pick a final value, but there's a setting that lets you pick intermediate levels too (Ant changeOnSelect, Element Plus checkStrictly).",
    "Show the result as the full path, like 'Seoul / Gangnam-gu / Yeoksam-dong'.",
  ],
  confusables: [
    { slug: "dropdown", diff: "A dropdown picks one item from a single-level list. A cascader opens the next level's list beside it with each choice, going down several levels." },
    { slug: "tree-select", diff: "A tree select collapses and expands levels with indentation inside one list. A cascader adds a list column sideways for each level. Whether an intermediate level can be picked as the value depends on settings in both." },
  ],
  wrong: [
    { text: "Add three region dropdowns", slug: "dropdown", why: "The three fields act separately, so it's easy to make the mistake of changing an earlier field while the later field's value stays. Picking in sequence within one panel is a 'cascader'." },
    { text: "Add a region tree select", slug: "tree-select", why: "You get a tree that collapses and expands with indentation inside one list, and dozens of districts per province unfold in one long column. To open a column sideways for each level, say 'cascader'." },
  ],
  anatomy: {
    markup: [
      "An opening button (shows the chosen path) + one list column per level inside the panel. The row chosen in an earlier column stays highlighted and the next column opens beside it.",
      "Since the APG has no dedicated pattern, this dictionary's demo is built with a list box (listbox) per column.",
    ],
    aria: [
      "aria-expanded on the opening button, and aria-controls pointing to the panel.",
      "Each column is role=\"listbox\" + aria-label, rows are role=\"option\", and the rows on the current path get aria-selected.",
    ],
    keyboard: [
      "This dictionary's demo: ↑/↓ move within a column, → / Enter to the next level's column, ← to the previous column, Enter in the last column confirms, Esc only closes the panel and moves focus to the button.",
      "There's no standard set of keys, so briefly explain the keys you built on screen.",
    ],
  },
};

export default term;
