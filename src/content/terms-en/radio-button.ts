import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "radio-button",
  tagline: "Circles for choosing exactly one of several options",
  summary: "A list of circles for choosing exactly one of several options. Choosing one automatically deselects the one chosen before.",
  usage: [
    "When showing all mutually exclusive options and having the user pick one, such as delivery method or payment method.",
    "When there are about 2–7 options. With many, a dropdown takes up less space.",
    "It is usual to preselect one as the default. Once chosen, you cannot go back to a 'nothing chosen' state.",
  ],
  confusables: [
    { slug: "fieldset", diff: "A fieldset is the frame that groups radio options and, with a legend, attaches the question of what is being chosen, such as 'Delivery method'." },
    { slug: "checkbox", diff: "Radio buttons pick only one; checkboxes pick several at once." },
    { slug: "segmented-control", diff: "Radio buttons show the options as a list with descriptions; a segmented control switches short options instantly with joined buttons." },
    { slug: "dropdown", diff: "A dropdown keeps the options collapsed and expands them to choose. With radio buttons all options are always visible." },
    { slug: "star-rating", diff: "A star rating is a radio group in which 1–5 points run in order and look like 'filled up to here'. The inside is the same; the look differs." },
    { slug: "color-picker", diff: "A color picker that picks one of a set of swatches is a radio group inside, shown as color cells instead of circles." },
    { slug: "listbox", diff: "A listbox picks from a list of rows and can scroll through many options. Radio buttons show all options as round buttons when there are only a few." },
  ],
  wrong: [
    { text: "Let me choose the delivery method with check boxes", slug: "checkbox", why: "You get checkboxes that allow several to be chosen at once. If only one, it's radio buttons." },
    { text: "Delivery method choice buttons", slug: "segmented-control", why: "It gets built as joined buttons (a segmented control), leaving no room for option descriptions." },
  ],
  anatomy: {
    markup: ["The <input type=\"radio\"> elements must share the same name so only one can be chosen.", "<fieldset> + <legend> for the group name, and a <label> for each option."],
    aria: ["A native one needs no extra ARIA.", "If you build your own, role=\"radio\" + aria-checked inside role=\"radiogroup\"."],
    keyboard: [
      "Tab enters the group only once (on the selected option).",
      "Arrow keys move to the next or previous option and select it immediately. Space selects the focused option.",
    ],
  },
  libraryNotes: {
    "swiftui:Picker + .pickerStyle(.radioGroup)": "macOS only",
  },
};

export default term;
