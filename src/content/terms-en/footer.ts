import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "footer",
  tagline: "An information area that sits the same way at the very bottom of every page",
  summary:
    "An area that sits the same way at the very end of every page, below the main content. It holds 'utility links' such as contact, customer service, privacy policy and terms of use, 'doormat navigation' that lays the main menu out again, careers and investor information, a site map, newsletter sign-up and social links, and the copyright notice. Nielsen Norman Group (Therese Fessenden, 2019) says it's where users come as a last resort to find hard-to-find content and where they deliberately come for things they expect to be there, like contact details, so it should be kept consistent on every page and not hidden or collapsed.",
  usage: [
    "Common to every page. At the end of a long page, it shows again 'where to go next'.",
    "Gather links under group headings, at most two levels deep. Utility links that are in the header at the top also go in the footer once more.",
    "On an infinite scroll page the footer can't be reached — in that case, put the links that would be in the footer in a \"mini footer\" in the right rail, or within a larger, expanded global navigation (Nielsen Norman Group). Switching to a 'Load more' button so the footer can be reached is another way — this dictionary's note.",
  ],
  confusables: [
    { slug: "header", diff: "The header handles 'what to do now' at the very top of the page, such as the logo, main menu and search. The footer handles 'information people come looking for' at the very bottom, such as contact details, terms and a site map." },
    { slug: "holy-grail-layout", diff: "The holy grail layout is the whole page frame, including the footer. The footer is one area at the bottom of that frame." },
    { slug: "back-to-top", diff: "A back-to-top button is a single button that returns to the top of a long page. The footer is the information area at the end of the page, and a 'Back to top' link is sometimes placed inside it." },
    { slug: "sticky-footer", diff: "A sticky footer is a layout that keeps the footer at the bottom of the screen even when the content is short (MDN). The footer is the information area placed in that spot itself." },
    { slug: "landmarks", diff: "Landmarks are role markers attached to regions. A <footer> that isn't inside another sectioning element becomes the contentinfo landmark (APG)." },
    { slug: "contact-section", diff: "A contact section is an area or page that gathers ways to get in touch and opening hours in detail, while the footer is a strip at the bottom of every page that may hold a single line of contact links." },
  ],
  wrong: [
    { text: "Make a fixed bar at the bottom of the page", slug: "bottom-tab-bar", why: "You get a bar that always floats at the bottom of the screen, like a bottom tab bar. If it's an information area that comes after the main content ends, say 'footer'." },
    { text: "Make a bottom header", slug: "header", why: "'Header' is the name of the top area, so you're likely to get a top bar with the logo and menu." },
  ],
  anatomy: {
    markup: [
      "A <footer> directly under <body> (outside other sectioning elements). Link groups as <nav aria-label=\"Site map\"> or a heading + <ul>.",
      "To keep it at the bottom of the screen even when the content is short, make body a vertical grid (auto 1fr auto) with min-height: 100dvh.",
    ],
    aria: [
      "A <footer> directly under <body> becomes the contentinfo landmark (one per page). A footer inside <article> or <section> is not a landmark.",
      "Even small gray text needs contrast of at least 4.5:1. If there are several groups, tell each nav apart with aria-label.",
    ],
    keyboard: ["The footer itself has no keyboard interaction. Links must be passed through in Tab order (groups left → right, top → bottom)."],
  },
};

export default term;
