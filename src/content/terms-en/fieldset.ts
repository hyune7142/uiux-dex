import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "fieldset",
  tagline: "A frame that groups related inputs and gives the group a title (legend)",
  summary:
    "An HTML element that groups related inputs into one frame — like the street, detail address and postcode of an address, or several shipping method radios — and gives the group a title (question) with a <legend> at the start. MDN says it \"is used to group several controls as well as labels (<label>) within a web form\" and that \"The caption for the fieldset is given by the first <legend> element nested inside it\"; GOV.UK says to use it \"when you need to show a relationship between multiple form inputs\" and that \"The first element inside a fieldset must be a legend which describes the group of inputs.\" GOV.UK explains that putting the question in the legend helps screen reader users understand that the inputs inside all belong to that question.",
  usage: [
    "Radio and checkbox groups — when the label of each option alone doesn't tell you what is being asked.",
    "When several fields together form one answer, like an address or card details.",
    "If there's one question per page, use the legend as the page heading so screen readers don't read the same words twice (GOV.UK).",
    "To disable a whole group, one line of <fieldset disabled> disables every input inside (MDN).",
  ],
  confusables: [
    { slug: "label", diff: "A label is the name of a single input field. A fieldset's legend is the name (question) of the whole group of fields." },
    { slug: "radio-button", diff: "A radio button is a single option. A fieldset is the frame that groups those options and gives them a question like 'Shipping method' saying what is being chosen." },
    { slug: "form", diff: "A form is the whole thing holding the groups and the submit button; a fieldset is a small group within it that bundles the controls for the same question." },
    { slug: "chart-legend", diff: "A chart legend is a key telling what a chart's colors and shapes mean. A fieldset's <legend> is the title of a group of form fields — they only share a name." },
  ],
  wrong: [
    { text: "Put a bold heading above the shipping method radios", slug: "label", why: "It may look the same, but it's plain text, so screen readers don't read the question along with the options. Say to group them with 'fieldset + legend'." },
  ],
  anatomy: {
    markup: [
      "<fieldset><legend>Shipping method</legend> … inputs … </fieldset>. The title is the first <legend> inside (MDN, GOV.UK).",
      "<fieldset disabled>: every input inside is disabled and isn't submitted with the form. However, inputs inside the <legend> aren't disabled (MDN).",
    ],
    aria: [
      "The implicit role of <fieldset> is group (MDN). The legend becomes the name of that group.",
      "Keep the legend as short as possible, and put general help text in the legend only when it can't be written as hint text (GOV.UK).",
    ],
    keyboard: ["Tab doesn't stop on the fieldset itself. Each input inside stops on its own (a radio group once)."],
  },
  libraryNotes: {
    "swiftui:GroupBox": "A visible grouping, not specifically for grouping inputs",
  },
};

export default term;
