import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "table-of-contents",
  tagline: "Links to a long page's headings that highlight where you're reading",
  summary:
    "A list that gathers the subheadings of a long article or document as links so you can press one to jump straight to that section. On documentation sites it sits on the right as an 'On this page' list, and as you scroll it highlights the link for the section you're currently reading (scroll spy). The links are <a href=\"#section-id\">, so the address changes and sharing and the back button work; if there is a sticky header, scroll-margin-top keeps the heading from being covered. The current-section highlight is decided by watching which headings have entered the screen with IntersectionObserver.",
  usage: [
    "Long articles, help pages, terms and documentation pages with more than four subheadings.",
    "On wide screens keep it attached at the side; on narrow screens, make it a collapsible table of contents at the top of the article.",
    "Highlight the current section with color + weight + a side bar. Limit the table of contents to two heading levels (h2, h3).",
  ],
  confusables: [
    { slug: "side-navigation", diff: "Side navigation is a site menu that moves to other pages or sections. A table of contents jumps to the headings within the current page." },
    { slug: "link", diff: "A link is a single navigation element. A table of contents is a list of links to sections of the same page (#id), gathered in heading order, with the highlight moving to follow where you're reading." },
    { slug: "back-to-top", diff: "A back to top button only ever goes back to one place, the top. A table of contents jumps to any section you want." },
    { slug: "smooth-scrolling", diff: "Smooth scrolling is the setting (scroll-behavior: smooth) that makes the move glide when you press a table of contents link." },
  ],
  wrong: [
    { text: "Put a menu at the side", slug: "side-navigation", why: "You get a site menu that goes to other pages. To jump to the headings within this article, say 'table of contents (on this page)'." },
    { text: "Add a back to top button", slug: "back-to-top", why: "It only goes to one place, the top. To jump section by section, use a table of contents." },
  ],
  anatomy: {
    markup: [
      "<nav aria-label=\"On this page\"> > <ol|ul> > <a href=\"#heading-id\">. Give each heading an id.",
      "If there is a sticky header, put scroll-margin-top on the headings. Turn off smooth scrolling under reduced motion.",
    ],
    aria: [
      "Give the link for the section being read aria-current=\"true\" (it's a position within the same page, so true or location instead of page).",
      "When a link is pressed, the browser moves focus to that heading (in some cases the heading needs tabindex=\"-1\").",
    ],
    keyboard: ["Tab moves through the links and Enter jumps to that section. Don't add arrow-key interaction."],
  },
};

export default term;
