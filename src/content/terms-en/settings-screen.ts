import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "settings-screen",
  tagline: "A screen that gathers in one place the options that change how an app behaves",
  summary:
    "A screen that gathers in one place the options users change to alter how an app behaves. ui-patterns.com sees it as \"a central place to indicate preferences for how the application should behave\", a place for infrequently used preferences, and says frequently used actions belong in a toolbar, not settings. Options should be well organized and predictable, kept to a manageable number, and less important ones grouped and sent to a separate screen. Shopify's app template makes related options into a section per group, with a heading and a description of what that group controls, and shows a save/discard bar when there are unsaved changes so they aren't lost. Apple HIG recommends providing defaults that suit the most people, reducing the number of settings, and putting choices that affect only that task (hiding part of a view, sorting, filtering) inside that task's screen rather than the settings screen.",
  usage: [
    "Overall preferences that rarely change (display style, contact method, account connections). Choices changed on the spot during a task go inside that screen (Apple HIG).",
    "Give each group a heading + a one-line description (Shopify), and when there are many options, split them into several short lists (ui-patterns.com).",
    "On a screen that collects values and saves them together rather than applying them immediately, show Save and Discard when changes appear (Shopify Save Bar). Defaults should be what most people would choose, and low-risk (ui-patterns.com).",
  ],
  confusables: [
    { slug: "toggle", diff: "A toggle switch is a single on/off control. A settings screen is the whole screen that gathers such controls by group — use a toggle for settings that apply the moment you press them, and a checkbox for settings that are saved together (this dictionary's toggle note)." },
    { slug: "toolbar", diff: "A toolbar lines up frequently used actions at the top of the screen. ui-patterns.com says not to put frequently used actions in settings but to move them to a toolbar." },
  ],
  wrong: [
    { text: "Make a settings button", why: "You get just a single gear icon button. If it's a screen with groups, descriptions and saving, say 'settings screen'." },
    { text: "Put the frequently used sort in settings too", slug: "toolbar", why: "ui-patterns.com says frequently used actions belong in a toolbar, not in settings." },
  ],
  anatomy: {
    markup: [
      "A <section> + heading (h2) + description <p> per group, containing labeled controls (a checkbox for on/off, <fieldset>+<legend> radios for picking one).",
      "On a screen that saves together, wrap everything in a <form> with Save and Discard buttons. On a screen that applies changes the moment you press them, use a toggle (role=\"switch\") for on/off — this dictionary's toggle/checkbox distinction.",
    ],
    aria: [
      "This dictionary's demo: announces the save/discard result with role=\"status\", and since the buttons disappear along with the bar, moves focus to the settings heading.",
      "Make labels say what they turn on or choose, and announce the name of a radio group with <legend>.",
    ],
    keyboard: ["Tab passes through the controls in each group in order; checkboxes change with Space and radios with the arrow keys. Tab also reaches the buttons on the save bar."],
  },
  libraryNotes: {
    "swiftui:Form": "The container for a settings screen; you build the screen's layout yourself",
  },
};

export default term;
