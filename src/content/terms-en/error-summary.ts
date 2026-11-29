import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "error-summary",
  tagline: "A box at the top of the page listing errors as links to their fields",
  summary: "A box that, when a submitted form has errors, gathers them at the top of the page under the heading 'There is a problem', with each error linking to the field where the answer goes. Both the GOV.UK and NHS design systems place it at the top of main (below the breadcrumbs or back link if there are any, above the h1), move keyboard focus to the box (each one's frontend script does this), and ask you to also show an error message next to each field with an error.",
  usage: [
    "When a submitted form has errors, together with the error messages next to the fields (GOV.UK, NHS).",
    "For questions with several fields (such as a date), link to the first field with an error; for radios and checkboxes, link to the first option (GOV.UK).",
    "Use the same wording as the error message next to the field (NHS).",
    "Add 'Error: ' to the start of the page <title> (GOV.UK validation pattern).",
  ],
  confusables: [
    { slug: "inline-error", diff: "An inline error is text attached right next to the wrong field. An error summary gathers the errors at the top of the page as links to those fields. GOV.UK says to show both." },
    { slug: "alert", diff: "An alert is a window that blocks the screen and closes only when you answer. An error summary is a box within the page, so it doesn't block, and its links take you straight to the wrong field." },
    { slug: "form", diff: "A form is the whole form the error summary attaches to; an error summary is the box that, after submission, gathers the list of wrong fields at the top of the form." },
  ],
  wrong: [
    { text: "Show an alert when something's wrong", slug: "alert", why: "A window that blocks the screen appears, and after closing it you have to find what was wrong again. If you want a list of links to the wrong fields, say 'error summary'." },
    { text: "Show an error toast at the top", slug: "toast", why: "It appears briefly and disappears, so you can't read the errors and go to the fields." },
  ],
  anatomy: {
    markup: [
      "At the top of <main> (below the breadcrumbs or back link, above the <h1>): the heading 'There is a problem' + a list of errors, each linking to its field (GOV.UK, NHS).",
      "This dictionary's demo: the box receives focus via role=\"region\" and tabindex=\"-1\", and uses aria-labelledby to take its heading as its name.",
    ],
    aria: [
      "When the box appears, move keyboard focus to it — the GOV.UK and NHS frontend scripts do this.",
      "Keep an error message next to each field with an error (the GOV.UK 'Error message' component).",
    ],
    keyboard: [
      "Tab: moves between the error links.",
      "This dictionary's demo: pressing Enter on an error link moves focus to that field (without changing the address).",
    ],
  },
  sourceTitles: {
    "https://design-system.canada.ca/en/components/error-summary/": "GC Design System (Canada) — Error summary",
  },
};

export default term;
