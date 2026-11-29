import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "accordion",
  tagline: "A list where pressing a heading expands or collapses the content below it",
  summary: "Headings are stacked vertically, and pressing a heading expands its content right below it. Long content stays collapsed and only the needed parts are opened.",
  usage: [
    "Content where people scan headings and open only what they need, such as FAQs or groups of settings.",
    "To shorten a long page on a narrow screen such as a phone.",
    "If several must be open together to compare, it is better to leave them all expanded.",
  ],
  confusables: [
    { slug: "tabs", diff: "An accordion expands right below the heading, and several can be open at once. Tabs show only one at a time in the same spot." },
    { slug: "tree-view", diff: "A tree view has items of the same shape folded in several levels; Tab stops once on the whole tree, then you move with the arrow keys. An accordion stops Tab at each heading button and expands the content below (text, forms)." },
    { slug: "disclosure", diff: "A disclosure is one button that expands and collapses one piece of content. An accordion is a vertically stacked set of such interactive headings (APG). GOV.UK says to use Details (a disclosure) instead of an accordion when there is only one section of content." },
    { slug: "progressive-disclosure", diff: "Progressive disclosure is the principle of putting frequently used things first and deferring less used ones. An accordion is a part that collapses several sections of equal weight — one way to implement that principle." },
    { slug: "faq-section", diff: "An FAQ section is a content area gathering questions that are actually asked often, with their answers. Those questions are sometimes shown collapsed in an accordion." },
    { slug: "expand-collapse-animation", diff: "An expand/collapse animation is the motion of a section's height changing smoothly as it opens and closes. An accordion is the part itself." },
  ],
  wrong: [
    { text: "Split the FAQ into tabs", slug: "tabs", why: "Each question gets a tab, so only one is visible at a time and scanning is hard." },
    { text: "Show the answer when a question is pressed", why: "The answer may open in a popup or a new page. Say 'an accordion that expands right below'." },
  ],
  anatomy: {
    markup: ["Put a <button> inside a heading (<h3> etc.); the button points to the panel with aria-controls. Collapsed panels are hidden.", "In simple cases it can also be built with <details> and <summary>."],
    aria: ["The button's aria-expanded tells whether it is open.", "Panels can have role=\"region\" and aria-labelledby (the button) (when there are few of them)."],
    keyboard: ["Enter or Space opens and closes; Tab moves to the next heading (including elements inside an open panel)."],
  },
  libraryNotes: {
    "swiftui:DisclosureGroup": "Built by placing several vertically — no dedicated part for the group",
  },
};

export default term;
