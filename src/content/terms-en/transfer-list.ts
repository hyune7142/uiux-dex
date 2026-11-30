import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "transfer-list",
  tagline: "An input where you pick items from the left list and move them to the right",
  summary:
    "An input that puts an 'available' list and a 'selected' list side by side, where you select items and move them back and forth with arrow buttons in between. Ant Design describes it as a \"Double column transfer choice box\" — \"a select control essentially which can be used for selecting multiple items\" that \"can display more information for items and take up more space\", where \"One or more elements can be selected from either column, one click on the proper direction button, and the transfer is done.\" Element Plus also has a Transfer, and the WAI-ARIA APG 'Listboxes with Rearrangeable Options' example has the same structure, moving items between two lists with add and remove buttons. Material UI has no dedicated component and provides a demo that builds one by composition.",
  usage: [
    "When there are many options and people need to see and refine the chosen ones gathered separately (picking columns for a report, picking people to grant permissions to).",
    "With only a few options a checkbox group is better; with little space, a multi-select.",
    "When nothing can be moved (no item selected), disable the buttons, and move focus that was on a disabled button somewhere else.",
  ],
  confusables: [
    { slug: "multi-select", diff: "A multi-select marks several items in one list and collapses. A transfer list actually moves the chosen items to another list and always shows the two lists side by side." },
    { slug: "listbox", diff: "A listbox is an input for choosing from one list. A transfer list is a set of two listboxes with move buttons between them." },
  ],
  wrong: [
    { text: "Add a multi-select for the visible columns", slug: "multi-select", why: "You get a collapsing list, so the chosen columns aren't visible at a glance. To gather the chosen ones separately, say 'transfer list'." },
    { text: "Make two column lists", slug: "listbox", why: "You only get two lists, without the move buttons and keys. Say 'transfer list (add and remove buttons)'." },
  ],
  anatomy: {
    markup: [
      "Two listboxes (named 'Available' and 'Selected') + 'Add' and 'Remove' buttons between them. A count above each list.",
      "Example 2 of the APG 'Listboxes with Rearrangeable Options' is the setup for selecting and moving multiple items.",
    ],
    aria: [
      "aria-multiselectable=\"true\" on lists that allow multiple selection, aria-selected=\"true\" on selected rows, and aria-selected=\"false\" on rows that can be selected but aren't (APG example).",
      "Name each list with its visible heading via aria-labelledby (Material UI demo guidance).",
    ],
    keyboard: [
      "Keys in both the APG example and this dictionary's demo: ↑/↓ move, Space selects and deselects, Shift+↑/↓ moves while selecting, Ctrl+A (⌘A on Mac) selects all (deselects if all are selected), Enter in the 'available' list = add, Delete in the 'selected' list = remove.",
      "Keys only in the APG example: Ctrl+Shift+Home/End — select from the current row to the first or last. This dictionary's demo keeps focus on the original list after moving.",
    ],
  },
  libraryNotes: {
    "mui:Transfer List": "A composition example, not a component",
  },
};

export default term;
