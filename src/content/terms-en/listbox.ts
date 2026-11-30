import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "listbox",
  tagline: "An input where you pick and mark options from an always-open list",
  summary:
    "An input whose list of options is always open, where you pick one (or several) of them and they stay marked. The whole list is a single Tab stop, and you move within it with the arrow keys. It is sometimes used on its own, but the list that a dropdown, combobox or multi-select opens is also a listbox underneath (WAI-ARIA role=\"listbox\").",
  usage: [
    "Choices where the list should always be visible on screen (a language list in settings, moving items between two lists).",
    "With only a few options, radio buttons are better; with little space, a dropdown is better.",
    "Don't put buttons or links inside options. Options hold text only (so that screen readers read them properly).",
  ],
  confusables: [
    { slug: "transfer-list", diff: "A transfer list is a set of two listboxes with add and remove buttons between them for moving items across. A listbox only picks from one list." },
    { slug: "dropdown", diff: "A dropdown is collapsed and you open it to pick. A listbox is always open. The list a dropdown opens is itself a listbox." },
    { slug: "combobox", diff: "A combobox filters a listbox by typing into an input field. A listbox alone has no field to type in; you pick directly from the list." },
    { slug: "radio-button", diff: "A radio group also picks one, but it is a set of round buttons and the arrow keys select directly. A listbox is a list of rows, and you pick by scrolling through many options." },
    { slug: "multi-select", diff: "A multi-select is a multi-choice listbox folded behind a button. A listbox doesn't fold away." },
    { slug: "sortable-list", diff: "A sortable list is a list whose item order you change. A listbox leaves the order as is and only picks (the APG also has an example that combines the two)." },
    { slug: "list", diff: "A list is content to show, and pressing a row navigates or runs something. A listbox is an input for picking a value (role=\"listbox\")." },
    { slug: "language-switcher", diff: "A language switcher is a set of links that switches the service you're viewing to another language version. A listbox is an input for picking a setting value such as 'Display language'." },
  ],
  wrong: [
    { text: "Make a language selection list", slug: "dropdown", why: "You get a collapsed <select>. If the list should always be open, say 'listbox'." },
    { text: "Make the language list out of buttons", why: "You get a list of buttons where Tab stops at every row — with 30 of them you press Tab 30 times — and the selected state isn't read out either." },
  ],
  anatomy: {
    markup: ["<ul role=\"listbox\" aria-labelledby tabindex=\"0\"> + <li role=\"option\" aria-selected>.", "A native <select size=\"6\"> is also an open listbox."],
    aria: ["For multiple selection, aria-multiselectable=\"true\".", "Focus stays on the list, and the current option is indicated with aria-activedescendant (or a roving tabindex on each option)."],
    keyboard: ["↑/↓: move (in single selection, moving is selecting). Home/End: first and last. Typing a character: to the option starting with that character."],
  },
};

export default term;
