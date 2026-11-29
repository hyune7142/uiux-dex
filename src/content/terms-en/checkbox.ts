import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "checkbox",
  tagline: "A choice where you pick several, then confirm with Save or Submit",
  summary:
    "A square box for picking one or more items from a list. The choices usually take effect only when you press 'Save' or 'Submit', and there is a mixed state that represents a group where only some are chosen.",
  usage: [
    "When choosing several at once, such as interests or filters.",
    "To get confirmation before submitting, as with agreeing to terms — even a single one is used for an 'I agree' confirmation.",
    "A group's 'Select all' box shows a mixed state (a horizontal line) when only some of its children are chosen.",
    "Indeterminate (indeterminate, mixed): the parent checkbox of a group where only some are checked. Per MDN, :indeterminate matches checkboxes set to the indeterminate state with JavaScript, radio button groups in which all are unchecked, and <progress> elements without a value. WAI-ARIA 1.2: the mixed value is not supported on radio, menuitemradio or switch.",
  ],
  confusables: [
    { slug: "toggle", diff: "A checkbox applies only after you choose and save; a toggle applies immediately when pressed." },
    { slug: "radio-button", diff: "Radio buttons pick only one of several options; checkboxes pick several at once." },
    { slug: "default-effect", diff: "The default effect is the principle that most people leave the initial state as it is. Pre-checking a checkbox that doesn't benefit the user, such as receiving ads, becomes deceptive design." },
    { slug: "multi-select", diff: "A multi-select folds multiple selection inside an expanding box. A group of checkboxes has all its options laid out." },
    { slug: "preselection", diff: "Preselection is a dark pattern of pre-checking checkboxes for receiving ads, tracking cookies or add-on products (FTC example). The checkbox is the input component it uses." },
    { slug: "trick-wording", diff: "Trick wording is a dark pattern that mixes checkbox labels meaning 'check to receive' and 'check to not receive', or uses double negatives, to make people choose the opposite (FTC example: \"Uncheck the box if you prefer not to receive email updates\")." },
    { slug: "selected-state", diff: "Selected state is the umbrella term for chosen, checked and pressed toggles; a checkbox's checked and mixed states are one kind of it." },
  ],
  wrong: [
    { text: "Add a consent switch", slug: "toggle", why: "You get a toggle, which looks like it applies immediately when pressed. If it's chosen before submitting, say checkbox." },
    { text: "Make a Select all button", why: "You get a regular button, which cannot show the state where only some children are chosen (the mixed state)." },
  ],
  anatomy: {
    markup: [
      "<input type=\"checkbox\"> + <label>. Connect them so clicking the label text also checks it.",
      "Group multiple checkboxes with <fieldset> and <legend>.",
      "The mixed state is not an HTML attribute; set indeterminate = true with script.",
    ],
    aria: [
      "A native <input> needs no extra ARIA (the mixed state is also read automatically as 'partially checked').",
      "If you build your own, use role=\"checkbox\" and aria-checked=\"true|false|mixed\".",
    ],
    keyboard: ["Tab to move, Space to check and uncheck (not Enter)."],
  },
  libraryNotes: {
    "swiftui:Toggle + .toggleStyle(.checkbox)": "macOS only",
  },
};

export default term;
