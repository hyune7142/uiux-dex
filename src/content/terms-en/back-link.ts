import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "back-link",
  tagline: "A link at the top that returns to the previous page of a multi-page process",
  summary: "A 'Back' link at the very top of the page that takes you to the immediately previous page in a multi-page process such as an application or order. GOV.UK explains, \"Although browsers have a back button, some sites break when you use it - so many users avoid it, instead of losing their progress in a service. Also, not all users are aware of the back button.\", and says to put one on every question page. GOV.UK and NHS both place it before <main> (so the skip link jumps past it) and say not to use it together with breadcrumbs.",
  usage: [
    "On the question pages of multi-page processes such as applications and orders (GOV.UK, NHS).",
    "Do not put it on content pages such as health information (NHS).",
    "The default text is 'Back'. In processes with many branches, say where it goes, such as 'Back to [page]' (GOV.UK).",
    "The previous page must show exactly the state it was last seen in. Make it work without scripts where possible; if not, hide it when scripts are unavailable (GOV.UK).",
  ],
  confusables: [
    { slug: "breadcrumb", diff: "A breadcrumb shows the path of higher levels in the site structure. A back link returns to the one immediately previous page of a process. GOV.UK and NHS say not to use both together." },
    { slug: "navigation-bar", diff: "The '‹' back button in a navigation bar (top app bar) is part of an app screen's title row. A back link is a single link placed separately at the top of a web process page, before <main>." },
    { slug: "link", diff: "Link covers any element that goes somewhere else. A back link is the kind that returns to the previous page of a process, with a fixed position (before <main>) and text ('Back') (GOV.UK)." },
  ],
  wrong: [
    { text: "Put the navigation path at the top", slug: "breadcrumb", why: "You get a structural path like 'Home › Order › Payment'. If it returns to the one previous page of a process, it's a 'back link'." },
    { text: "Make a back button", slug: "button", why: "You may get a <button> that calls history.back(). If it is an <a> that goes to the previous page's URL without scripts, it's a 'back link'." },
  ],
  anatomy: {
    markup: [
      "At the very top of the page, before <main>: <a href=\"previous page URL\">Back</a> (GOV.UK, NHS). NHS usually places it at the top left.",
      "Placed before <main>, the 'Skip to main content' link jumps past it (GOV.UK, NHS).",
    ],
    aria: [
      "It is an <a>, so it is read as a link. In processes with many branches, put where it goes in the text (GOV.UK).",
      "This dictionary's demo: when returning to the previous page, move focus to that page's heading.",
    ],
    keyboard: ["Tab to it and press Enter to follow it (it is a link, so Space does not follow it)."],
  },
  sourceTitles: {
    "https://design-system.agriculture.gov.au/components/direction-link": "Agriculture Design System (Australia) — Direction link: back button",
  },
};

export default term;
