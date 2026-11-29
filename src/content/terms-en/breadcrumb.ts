import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "breadcrumb",
  tagline: "The path to where you are, like 'Home › Appliances › Kitchen'",
  summary: "Secondary navigation that shows, in one line from the top level down, where the current page sits in the site structure, like 'Home › Appliances › Kitchen › Electric kettle', and lets you jump up by pressing an earlier level. The last item is the current page. The name comes from the breadcrumbs Hansel and Gretel scattered.",
  usage: [
    "In structures three or more levels deep, such as shopping product pages or documentation sites, to tell people who landed on a deep page straight from search where they are.",
    "It does not replace the main menu — place it below the header menu as a secondary aid. Flat sites without levels don't need it.",
    "It shows the position in the structure, not visit history (the order you came through). It does not replace 'Back'.",
  ],
  confusables: [
    { slug: "tabs", diff: "Tabs switch between content panels at the same level; a breadcrumb is a path that climbs back up to higher levels." },
    { slug: "pagination", diff: "Pagination moves sideways through the pages (1·2·3) of one list; a breadcrumb goes up to higher levels of the site structure." },
    { slug: "link", diff: "A link is a single element that goes to another address. A breadcrumb shows the path to the current position as several links side by side." },
    { slug: "step-indicator", diff: "A step indicator shows the order of steps in a process (Details → Delivery → Payment). A breadcrumb is the path of higher levels in the site structure." },
    { slug: "back-link", diff: "A back link returns to the one immediately previous page of a multi-page process. A breadcrumb is the path of higher levels in the site structure. GOV.UK and NHS say not to use both together." },
    { slug: "page-header", diff: "A page header is the top area that can hold a breadcrumb along with the title, action buttons and search (Atlassian). The breadcrumb is the path line inside it." },
  ],
  wrong: [
    { text: "Make category tabs at the top", slug: "tabs", why: "You get tabs that switch sideways, so it isn't visible how many levels down you are." },
    { text: "Add the text 'Home > Appliances > Product'", why: "You get text that can't be pressed, or a screen reader reads '>' as 'greater than'. Say a list of links + aria-current." },
  ],
  anatomy: {
    markup: [
      "<nav aria-label=\"Breadcrumb\"> > <ol> > <li> > <a>. The order carries meaning, so use an ordered list (<ol>).",
      "Separators (› /) come from CSS ::before or an aria-hidden icon — do not put them in as text.",
    ],
    aria: [
      "aria-current=\"page\" on the current page item — screen readers announce it as 'current page'.",
      "The nav's name (aria-label) distinguishes it from the main menu.",
    ],
    keyboard: ["There is no special key interaction. Tab moves through the links in order and Enter follows one."],
  },
};

export default term;
