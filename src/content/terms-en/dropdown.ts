import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "dropdown",
  tagline: "A collapsed box you expand to pick one option",
  summary: "An input box that normally shows only the one chosen value and, when pressed, expands a list of options to pick one from. It saves space when there are many options. In this dictionary, dropdown means a select used to pick a value.",
  usage: [
    "When there are many options (roughly 7 or more), such as regions or countries, making it hard to lay them all out as radio buttons.",
    "With few options, radio buttons are visible at a glance and faster.",
    "An expanding list for choosing an action (edit, delete) is not a value input but a 'menu button'.",
  ],
  confusables: [
    { slug: "cascader", diff: "A cascader opens the next level's list beside it each time you choose, going down several levels such as province → city/district. A dropdown picks one item from a single-level list." },
    { slug: "radio-button", diff: "A dropdown keeps the options collapsed and expands them to choose; with radio buttons all options are always visible." },
    { slug: "menu-button", diff: "A menu button is a list you press to pick an 'action' (edit, delete); a dropdown is an input for picking a 'value' (such as a region)." },
    { slug: "combobox", diff: "A combobox is an input where you type to filter the list as you choose; a dropdown only picks from the list." },
    { slug: "picker", diff: "A picker selects a formatted value, such as hours and minutes, by spinning several wheel columns. A dropdown picks from a single list of text options." },
    { slug: "multi-select", diff: "A multi-select stays open while you pick several items from the expanded list. A dropdown closes once you pick one." },
    { slug: "listbox", diff: "A listbox is an always-expanded list. The list a dropdown expands is itself a listbox." },
    { slug: "language-switcher", diff: "A language switcher (GOV.UK language navigation) has a link per language to that language's version, so pressing one takes you there immediately. A dropdown is an input for picking one form value." },
  ],
  wrong: [
    { text: "Option buttons for the province", slug: "radio-button", why: "You get a radio list with all 17 options laid out, taking up the screen. To keep them collapsed, use a dropdown." },
    { text: "Put Edit and Delete in a dropdown", slug: "menu-button", why: "You get a <select> for picking values, which makes running actions awkward. For a list of actions, say 'menu button'." },
  ],
  anatomy: {
    markup: ["Where possible, a native <select> + <label>. On phones it opens the operating system's picker, which is easy to use.", "If you build your own, follow the APG combobox (select-only) pattern."],
    aria: ["A native one needs no ARIA. Use required for required input, and connect errors with aria-describedby."],
    keyboard: ["Tab to move, ↑/↓ to change the option, Space or Alt+↓ to expand, typing a letter jumps to an option starting with that letter."],
  },
  libraryNotes: {
    "shadcn:DropdownMenu": "Action menu (this dictionary's menu button). For picking a value, use Select.",
    "radix:DropdownMenu": "Action menu (this dictionary's menu button). For picking a value, use Select.",
    "antd:Dropdown": "Action menu (this dictionary's menu button). For picking a value, use Select.",
    "compose:DropdownMenu": "A menu surface attached to an icon or button (this dictionary's menu button). The select that shows the chosen value is ExposedDropdownMenuBox",
  },
};

export default term;
