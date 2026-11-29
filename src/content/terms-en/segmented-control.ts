import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "segmented-control",
  tagline: "A bar of joined buttons where picking one changes the view or value",
  summary: "A selection bar of two or three buttons joined in a row, of which only one can be chosen. Choosing one immediately changes a value such as the sort order or view mode.",
  usage: [
    "When switching right away between two to five options, such as sort order (Newest, Popular) or units (Day, Week, Month).",
    "When the option names are short enough to fit on one line. If there are many or they are long, radio buttons or a dropdown work better.",
    "If choosing an option swaps the content below for a 'different panel', build it with the tabs pattern.",
  ],
  confusables: [
    { slug: "toggle", diff: "A segmented control chooses one of several options; a toggle turns one feature on and off." },
    { slug: "radio-button", diff: "Both choose only one. A segmented control looks like joined buttons and takes effect immediately; radio buttons look like a list and are usually used with a submit." },
    { slug: "tabs", diff: "Tabs switch between different content panels; a segmented control changes a value (sort order, units) of the same content." },
    { slug: "stepper", diff: "A stepper changes a number one step at a time with −/+; a segmented control chooses one of two to five fixed options." },
    { slug: "chip", diff: "Filter chips turn several separate pill buttons on and off together. A segmented control chooses only one of its joined buttons." },
    { slug: "toggle-button-group", diff: "A toggle button group may look the same, but each button turns on and off independently, so several can be on at once (aria-pressed). A segmented control chooses only one." },
    { slug: "split-button", diff: "A split button also looks like two joined segments, but they do different jobs: running an action and opening a menu. A segmented control is an input for choosing one of its segments." },
  ],
  wrong: [
    { text: "Add a sort toggle", slug: "toggle", why: "You get a single on/off switch. If it's one of several options, say segmented control." },
    { text: "Make sort tabs", slug: "tabs", why: "It gets built with the tabs pattern (role=\"tablist\"), a structure where the content panel below changes. If only the value changes, it's a segmented control." },
  ],
  anatomy: {
    markup: [
      "When choosing a value: group native <input type=\"radio\"> elements in a <fieldset> and style the labels like buttons.",
      "When switching content panels: even if it looks like a segmented control, build it with the tabs pattern (role=\"tablist\").",
    ],
    aria: [
      "Give the group a name with <legend> or aria-label (e.g. 'Sort').",
      "Announce the selected state with the radio's checked (aria-checked if you build it yourself).",
    ],
    keyboard: ["Tabbing into the group focuses the selected segment; the left and right arrow keys move and select immediately."],
  },
};

export default term;
