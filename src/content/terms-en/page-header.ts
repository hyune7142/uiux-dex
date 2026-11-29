import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "page-header",
  tagline: "The area above the content that gathers the page's title, path and actions",
  summary:
    "An area at the top of a page that gathers breadcrumbs, action buttons, search and filters around the page's title. The Atlassian Design System (Page header) says a page header defines the top of a page and contains the title, and can also hold breadcrumbs, buttons, search and filters. It says it helps people understand what the page is for and what they may find on the rest of it, and creates a consistent experience at the top of full pages; it advises not to use more than one on a page and not to use it at the top of small containers such as popups, dialogs and drawers. It also says to keep titles short and avoid truncation where possible. Primer (GitHub Primer, PageHeader) says a page header determines the top-level heading of the UI, arranges elements that give context and navigation for the current page, and rearranges its elements depending on screen width and context — by default the parent link (ParentLink) and context area appear only on narrow screens, and the leading and trailing actions around the title only on wide screens.",
  usage: [
    "One per page, at the top of a full page. Do not use it inside popups, dialogs or drawers (Atlassian).",
    "Keep the title short and untruncated. The action area holds buttons that change the page and its content (Atlassian).",
    "On narrow screens, rearrange it, for example by showing a single parent link instead of the breadcrumbs (Primer default).",
  ],
  confusables: [
    { slug: "header", diff: "A header is the site-wide top row (logo, main menu) attached identically to every page. A page header is the title, path and action area that changes with each page — this dictionary's note." },
    { slug: "breadcrumb", diff: "A breadcrumb is a row of path links up to the current location. A page header is a larger area that can hold those breadcrumbs above the title (Atlassian)." },
    { slug: "navigation-bar", diff: "A navigation bar (top app bar) is a row holding the title, back button and actions on each app screen. A page header is the title, path and action area at the top of a web page and does a similar job, and Primer's PageHeader also shows a link to the parent level on narrow screens — telling the two apart is this dictionary's note." },
  ],
  wrong: [
    { text: "Make a header", slug: "header", why: "You get the site-wide top row (logo, main menu) that is the same on every page. For the page's own title and action area, say 'page header'." },
    { text: "Add breadcrumbs", slug: "breadcrumb", why: "You get only the path row; the title, action buttons and search are left out." },
  ],
  anatomy: {
    markup: ["An area at the top of the content: breadcrumb <nav aria-label> → title (<h1> on a page) + action buttons (end-aligned) → optional: a row for search and filters (Atlassian's structure)."],
    aria: [
      "Primer's example puts role=\"banner\" and aria-label on PageHeader. But APG says \"Each page may have one banner landmark\" and that it \"should be a top-level landmark\" (not nested in another landmark) — if the site header is already the banner, do not make the page header inside main a banner too (this dictionary's note).",
      "Atlassian lets focus be moved to the title element (innerRef). This dictionary's demo: when an action is pressed, the result is announced with role=\"status\".",
    ],
    keyboard: ["Tab order: breadcrumbs (or parent link) → action buttons → search field."],
  },
};

export default term;
