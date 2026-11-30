import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "tag-input",
  tagline: "An input where each word you type becomes a chip that stacks inside the field",
  summary:
    "An input where you type a word and press Enter (or comma), and the word becomes a small chip that stacks inside the field. It lets people freely build a list of multiple values. Each chip is removed with its × button, and pressing Backspace in an empty field deletes the last chip. The 'To' field in email has the same shape.",
  usage: [
    "When entering several values freely with no fixed options, such as a post's tags, keywords or interests.",
    "If the options are fixed (regions, categories), a multi-select fits. Attaching a suggestion list puts it somewhere between the two.",
    "Don't accept the same tag twice or an empty tag, and tell people why. If there's a limit on the number, show it up front.",
  ],
  confusables: [
    { slug: "chip", diff: "A chip is a single pill-shaped button. A tag input is the whole input in which typing a word creates such a chip (an input chip) that stacks inside the field." },
    { slug: "multi-select", diff: "A multi-select picks several items from a fixed list of options. A tag input has no list — the words the user types become the values as they are." },
    { slug: "tag", diff: "A tag is a single label attached to an item. A tag input is the field where you type words to create and add those tags." },
  ],
  wrong: [
    { text: "Add tag chips", slug: "chip", why: "You get a few chips to press and no field for typing new tags. To type and stack them, say 'tag input'." },
    { text: "Add a tag multi-select", slug: "multi-select", why: "People can only choose from a predefined tag list and can't create new tags." },
  ],
  anatomy: {
    markup: [
      "A chip list (<ul>) inside a bordered box + an <input> at the end. Clicking the box focuses the input.",
      "Chip: text + <button aria-label=\"Remove tag ○○\">×</button>.",
    ],
    aria: [
      "Give the chip list an aria-label ('Added tags'), and announce the results of adding and removing with role=\"status\".",
      "After a chip is removed, return focus to the input (so focus isn't left on a button that has disappeared).",
    ],
    keyboard: ["Enter or comma: add the tag. Backspace in an empty field: delete the last tag. Tab: to the chips' × buttons."],
  },
  libraryNotes: {
    "compose:InputChip": "The input field must be composed yourself",
  },
};

export default term;
