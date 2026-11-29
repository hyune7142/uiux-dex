import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "disclosure",
  tagline: "One button that expands and collapses one piece of content below it",
  summary:
    "One button shows and hides one piece of content. APG defines it as \"a widget that enables content to be either collapsed (hidden) or expanded (visible)\"; Radix calls it Collapsible (\"An interactive component which expands/collapses a panel\", following the APG disclosure pattern), and GOV.UK calls it Details (\"a short link that shows more detailed help text when a user clicks on it\"). Stack several of these headings vertically into a group and you have an accordion — APG defines an accordion as \"a vertically stacked set of interactive headings\", and GOV.UK says to use Details instead of tabs or an accordion if there is only one section of content.",
  usage: [
    "When folding away information that only some people need, to make the page easier to scan (GOV.UK).",
    "Don't hide information that most people need to see (GOV.UK).",
    "If there is one piece of content to expand, use a disclosure; if you group several headings of the same shape, use an accordion.",
    "Keep the button text short, so people can tell right away whether they need to press it (GOV.UK).",
    "Expanded state: WAI-ARIA 1.2 aria-expanded \"Indicates whether a grouping element owned or controlled by this element is expanded or collapsed\" — put it on the button to announce that it is currently open.",
  ],
  confusables: [
    { slug: "accordion", diff: "An accordion is a vertically stacked group of interactive headings (APG). A disclosure is one button and one piece of content. GOV.UK says to use Details instead of an accordion if there is only one section of content." },
    { slug: "hamburger-menu", diff: "A hamburger menu expands the site menu from a three-line button, and the disclosure pattern can be used for how it expands. A disclosure is a general component that expands any content." },
    { slug: "popover", diff: "A popover floats next to the button and overlaps other content. A disclosure expands in place below it and pushes the following content down." },
    { slug: "progressive-disclosure", diff: "Progressive disclosure is a design approach for deciding what goes up front and what is deferred. A disclosure is a one-button, one-content component that can be used to expand that deferred content." },
    { slug: "faq-section", diff: "An FAQ section is a section that gathers questions and answers. Each question can be made to expand as a disclosure — this dictionary's note." },
    { slug: "expand-collapse-animation", diff: "An expand/collapse animation is the motion of the height changing as content opens and closes. The disclosure is the component it belongs to." },
  ],
  wrong: [
    { text: "Fold the explanation into an accordion", slug: "accordion", why: "You may get an accordion frame built to group several headings. If there is one piece of content to expand, say 'disclosure' or '<details>'." },
    { text: "Show the explanation in a popup", slug: "popup", why: "You get a window that covers the content. To expand it in place below, say 'disclosure'." },
  ],
  anatomy: {
    markup: [
      "Simplest: <details> + <summary> (the GOV.UK Details example code).",
      "If you build it yourself: <button> + a content element, with the collapsed content hidden.",
    ],
    aria: [
      "The element that expands and collapses has role=button, with aria-expanded=\"true\" when the content is visible (APG).",
      "aria-controls can point to the content (optional, APG).",
    ],
    keyboard: ["Enter or Space: expands and collapses (APG, Radix)."],
  },
};

export default term;
