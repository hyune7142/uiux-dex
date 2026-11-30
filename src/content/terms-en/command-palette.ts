import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "command-palette",
  tagline: "A window opened with a shortcut where you type to find something and run it at once",
  summary:
    "A search window that appears near the top center of the screen when you press a shortcut such as ⌘K or Ctrl+K. Type a few characters and the app's commands, pages and settings are filtered, and you run one right away with the arrow keys and Enter. It's a shortcut for experienced users in that you can do anything with just the keyboard, without opening menus one by one. VS Code, GitHub, Slack and others use it, and its structure is 'a combobox inside a modal window'.",
  usage: [
    "In tool-like apps with many features and pages (editors, admin screens), for people who want to move fast with the keyboard.",
    "Also put a '⌘K Search' button in the header so people who don't know the shortcut can find it.",
    "Show each command's name together with its shortcut in the results so people can use the shortcut directly next time.",
    "It's different from search that finds content. The 'commands' to run are the main thing.",
  ],
  confusables: [
    { slug: "search-field", diff: "A search field finds content and shows a results page. A command palette lets you pick a 'command' in a window opened with a shortcut and run it immediately." },
    { slug: "combobox", diff: "A combobox is an input where you type to filter and pick a 'value'. A command palette puts that combobox in a modal window as a command runner that executes what you pick." },
    { slug: "modal", diff: "A modal is any window that blocks what's behind it. A command palette is a lightweight run window among them with just a search field and a list of commands, quickly closed with Esc." },
  ],
  wrong: [
    { text: "Make a ⌘K search box", slug: "search-field", why: "You get a search field that goes to a results page when you submit a query. To run commands immediately, say 'command palette'." },
    { text: "A combobox for picking commands", slug: "combobox", why: "You get an input inside a form, missing the shortcut-opened window and immediate execution." },
  ],
  anatomy: {
    markup: ["Inside a <dialog> (showModal): <input role=\"combobox\"> + a <ul role=\"listbox\"> of results.", "Split results under group headings (Pages, Commands, Settings) with shortcuts on the right."],
    aria: ["Input: aria-expanded, aria-controls, aria-activedescendant (the current item's id), aria-autocomplete=\"list\".", "Announce changes in the number of results with role=\"status\" ('3 commands')."],
    keyboard: ["⌘K / Ctrl+K: open (focus in the input). ↑/↓: move between items. Enter: run.", "Esc: close and return focus to where it was before opening."],
  },
};

export default term;
