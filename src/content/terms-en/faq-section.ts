import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "faq-section",
  tagline: "A section that gathers the questions users actually ask often, with answers",
  summary:
    "A section (or page) that gathers in one place the questions users actually ask often about a service, along with the answers. ui-patterns.com (Frequently Asked Questions) says to use it for services where users share the same concerns and questions, to keep it as a separate section maintained regularly, and to phrase questions so they are short, easy to scan, searchable and in the users' own words. When it grows long, it advises grouping questions into categories, providing question search, putting the most frequently asked first, and giving people who cannot find an answer a way to send a new question. Since most people arrive at an answer page directly from a search engine, it also advises giving each answer page context. Nielsen Norman Group (Susan Farrell, 'FAQs Still Deliver Great Value') names made-up questions as a bad habit it has long warned against (listen to users and you will know the questions), advises grouping a large FAQ by topic so it can be scanned, and says the traditional layout — a list of questions followed by the questions and answers — is still the best underlying design for short and medium-length FAQs, while for longer ones a question list leading to separate answer pages works better.",
  usage: [
    "Pick questions from real support requests and search logs — no made-up questions (Nielsen Norman Group).",
    "Group by topic with the most frequently asked first, and provide question search and a way to get in touch, such as 'Can't find your answer?' (ui-patterns.com).",
    "Short FAQs: question list → questions and answers; very long ones: a separate answer page per question (Nielsen Norman Group).",
  ],
  confusables: [
    { slug: "accordion", diff: "An accordion is a component whose content expands when you press a heading. An FAQ is a section of content — questions and answers — and its questions can be shown collapsed in an accordion. Nielsen Norman Group's FAQ report description also includes how to make accordions more usable." },
    { slug: "disclosure", diff: "A disclosure is a component where one button expands one piece of content. Each FAQ question can be built as a disclosure, but the name FAQ refers to the content: a section collecting questions that are actually asked often — this dictionary's note." },
    { slug: "contact-section", diff: "A contact us section gives a way to reach a person when the answer cannot be found; an FAQ lets users find the answer themselves." },
  ],
  wrong: [
    { text: "Build an accordion", slug: "accordion", why: "You get only the collapsible component, without topic groups, question search or a way to get in touch. For a collection of frequently asked questions, say 'FAQ section'." },
    { text: "Build a help center", why: "You may get a large help site with article lists, search and categories. To gather only frequently asked questions in one section, say 'FAQ section'." },
  ],
  anatomy: {
    markup: ["Question search <input type=\"search\"> → topic heading <h3> → for each question a <button aria-expanded aria-controls> + answer region (or <details>/<summary>) → a 'Can't find your answer?' contact path — this dictionary's demo."],
    aria: [
      "This dictionary's demo: announce the number of questions left after searching with role=\"status\", and point to the contact path when there are none.",
      "This dictionary's demo: give each question button aria-expanded for its expanded state.",
    ],
    keyboard: ["Tab moves search box → question buttons (Enter or Space expands and collapses) → contact button."],
  },
};

export default term;
