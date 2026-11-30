import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "combobox",
  tagline: "An input that filters matching options as you type",
  summary: "An input where typing filters a list of matching options below it, and picking one fills the field. It's fast when there are a great many options or when users roughly know the name.",
  usage: [
    "When there are dozens to thousands of options, like countries, cities or people's names.",
    "The suggestion list in a search box is also the combobox pattern.",
    "Decide first whether to accept values not in the list (free input) or require picking from the list.",
  ],
  confusables: [
    { slug: "mentions", diff: "A mentions input shows a candidate list only at the spot where you typed @ inside freely written text. A combobox is a field whose whole purpose is to pick one value." },
    { slug: "dropdown", diff: "A combobox lets you type to filter the list as you pick; a dropdown only lets you pick from the opened list." },
    { slug: "text-field", diff: "In a text field the typed characters are the value; in a combobox a suggestion list opens as you type and you pick from it." },
    { slug: "search-field", diff: "A search field submits the typed words as they are and gets results. If it lets you pick from a suggestion list as you type, it becomes the combobox pattern." },
    { slug: "command-palette", diff: "A command palette puts a combobox in a modal window and, instead of filling in a value when you pick, runs a command right away." },
    { slug: "listbox", diff: "A listbox has no field to type in; you pick from an always-open list. A combobox filters that listbox by the characters typed into the field." },
    { slug: "recognition-over-recall", diff: "Recognition rather than recall is the principle of letting people see and pick instead of remember, and a combobox's suggestion list is an example — search suggestions partly turn forming a query from recall into recognition (NN/g)." },
  ],
  wrong: [
    { text: "Make a city dropdown", slug: "dropdown", why: "You get a <select> with hundreds of options that you have to scroll through to find. To filter by typing, say combobox or autocomplete." },
    { text: "Add suggestions to the search box", why: "It tends to produce a plain list the suggestions can't be reached in with arrow keys or a screen reader. Say 'combobox pattern' too." },
  ],
  anatomy: {
    markup: ["<input role=\"combobox\" aria-autocomplete=\"list\" aria-controls=\"list id\"> + role=\"option\" inside role=\"listbox\".", "Keep focus on the input, and point to the option being picked with aria-activedescendant."],
    aria: ["Announce whether the list is open with aria-expanded, and the picked option with aria-selected.", "Announce the result count with a role=\"status\" region."],
    keyboard: ["Typing: filter the list. ↓/↑: move between options, Enter: pick, Esc: close the list (press again to clear the input)."],
  },
  libraryNotes: {
    "compose:ExposedDropdownMenuBox": "With an editable input field",
  },
};

export default term;
