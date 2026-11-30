import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "label",
  tagline: "The always-visible name of an input field, attached to it",
  summary:
    "The name text that tells you what an input field takes. It's always visible outside the field (usually above it) and is connected to the field with <label for>, so screen readers read it as the field's name and pressing the label also selects that field.",
  usage: [
    "One for every input field, select box and switch. Make the visible text become the accessible name (WCAG 2.5.3).",
    "Pressing the label moves focus to the field, so the pressable area gets bigger — especially useful for small checkboxes.",
    "Format examples go in the placeholder or help text, and the name goes in the label. Don't pile both into one piece of text.",
  ],
  confusables: [
    { slug: "fieldset", diff: "A fieldset's legend is the name (question) of the whole group of several fields. A label is the name of a single field." },
    { slug: "placeholder", diff: "A placeholder is an example inside the field that disappears when you type, and a label is a name outside the field that's always visible." },
    { slug: "text-field", diff: "A text field is the whole bundle of label, input box and help text, and the label is the name part of it." },
    { slug: "tooltip", diff: "A tooltip is supplementary explanation that appears only when you hover. If a field's name is only in a tooltip, it isn't visible and can't do a label's job." },
    { slug: "badge", diff: "A badge is a small tag that signals status, like 'New' or 'Shipping'. Design systems call this a 'label' too, but it's different from a label that names an input field." },
    { slug: "description-list", diff: "The name in a description list (<dt>) is a read-only name that says what an already-set value is. A label says what to enter in an input field." },
  ],
  wrong: [
    { text: "Write the name in gray inside the field", slug: "placeholder", why: "You get a placeholder, and the name disappears the moment you type." },
    { text: "Show the name when the mouse hovers over the icon", slug: "tooltip", why: "Tooltips often aren't visible, so they can't be used as a field's name." },
  ],
  anatomy: {
    markup: ["<label for=\"email\">Email</label> <input id=\"email\">. Or wrap it as <label>Email <input></label>.", "Use aria-label only where a label truly can't be on screen, like a search field."],
    aria: ["The <label> becomes the field's accessible name. Connect help and error text separately with aria-describedby.", "The visible label text must appear as-is inside the name so people can call it up with voice commands (WCAG 2.5.3)."],
    keyboard: ["The label itself isn't reached with Tab. Pressing the label with a mouse or touch moves focus to the connected field or changes its selection."],
  },
  libraryNotes: {
    "swiftui:Label": "A bundle of icon + title, not the name text of an input field (this dictionary's label)",
    "compose:Label": "An attached marker, like a value bubble above a slider thumb. Not the name text of an input field. An experimental API (opt-in required)",
  },
};

export default term;
