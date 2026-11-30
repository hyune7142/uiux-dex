import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "form",
  tagline: "The whole set of related fields, grouped and sent at once",
  summary:
    "The whole set that groups related input fields, selection controls and a submit button into one to collect information. Carbon: a form is a group of related input controls, on a page, panel or dialog, that lets users provide data or change settings — it is made up of text inputs and selection controls, plus buttons that submit or exit the form. USWDS: a form lets users enter information into a page — don't rearrange control order with CSS; keep the HTML order and the visual order the same.",
  table: {
    head: ["Decision", "Source guidance"],
    rows: [
      ["Required/optional marking", "If most fields are required, mark only optional ones (optional); if most are optional, mark only required ones (required) — consistently across the product (Carbon)"],
      ["Initial focus", "When a form is shown, focus the first required field (Carbon)"],
      ["Grouping", "Group controls on the same topic in one fieldset + legend (USWDS)"],
      ["Order", "Don't reorder with CSS — screen readers read in HTML order (USWDS)"],
      ["Error text", "Align validation messages with their input so screen magnifier users can read them right away (USWDS)"],
    ],
  },
  usage: [
    "Sign-up, log-in, applying for a service, changing settings, surveys, purchases (Carbon's examples).",
    "Put the submit button at the end of the form, with a name that says what it does (this dictionary's note).",
  ],
  confusables: [
    { slug: "single-column-form", diff: "A single-column form layout is a way of arranging form fields stacked vertically in one column; a form is the whole set, including fields, buttons and validation." },
    { slug: "fieldset", diff: "A fieldset is a small group within a form that holds the controls for the same question; a form is the whole that holds those groups and the submit button." },
    { slug: "error-summary", diff: "An error summary is a box at the very top of the form, after submitting, that collects a list of the wrong fields; a form is the whole set it attaches to." },
  ],
  wrong: [
    { text: "Put a few input fields there", slug: "text-field", why: "You may get just the fields, without <form>, submission or validation. If you want the whole set that submits on Enter and reports errors, it's a 'form'." },
    { text: "Make a form layout", slug: "single-column-form", why: "Only how the fields are arranged (one column) gets decided. If you want validation and submission too, it's a 'form'." },
  ],
  anatomy: {
    markup: ["<form> > (label + input)s · fieldset/legend groups · <button type=\"submit\">. Visual order = HTML order (USWDS)."],
    aria: ["A visible label for each field. Connect errors to the field with aria-describedby and set aria-invalid=\"true\" (this dictionary's note). A form with a name becomes a form landmark (this dictionary's note)."],
    keyboard: ["Tab moves through the fields in order; Enter in a single-line input submits (browser default). On first opening, focus goes to the first required field (Carbon)."],
  },
  libraryNotes: {
    "shadcn:Field": "A field (group) component that bundles a label, control and help text — submission and validation are separate",
  },
};

export default term;
