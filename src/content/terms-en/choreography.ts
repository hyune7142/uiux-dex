import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "choreography",
  tagline: "Planning what moves first, and in what order, across several elements",
  summary:
    "Planning what moves when, and in what order, when several elements move together. Fluent 2 calls it \"the arrangement and order of movements in an animation\" and says poor choreography can look cheap or take too long to finish. Material 2 describes it as a coordinated motion sequence that holds the user's focus while the interface changes, and explains sequencing within it as the order in which the parts happen. Carbon treats it as aligning the motions on one screen into a single experience, and stagger (entrances offset in time) is one technique within it.",
  table: {
    head: ["Carbon recommended sequence", "Category", "Examples (source)"],
    rows: [
      ["1", "Static content", "UI shell, top and side navigation"],
      ["2", "Static content (body)", "Headers, written content, images"],
      ["3", "Dynamic content", "Content of a data table, query results from database"],
      ["4", "Primary action", "Primary action button"],
      ["5", "Animated content", "Data visualizations"],
    ],
  },
  usage: [
    "Carbon: start with the most stable content (static content, header) and end with the most important information (primary button, calculation result) to focus attention there. Not every category is present every time.",
    "Carbon: staggering table content by 20ms significantly reduces cognitive load. Adjust the interval to the number of staggered elements so the total stays within 500ms.",
    "Fluent 2: give important elements more noticeable motion and longer durations, and group less important elements to move at the same time.",
    "Material 2: sort elements into outgoing, incoming and persistent, and plan the order. To create sequencing, three kinds of fade can be used: fade, crossfade and fade through.",
  ],
  confusables: [
    { slug: "stagger", diff: "Stagger is a single technique that applies the same effect to several elements with short time offsets; choreography is planning the order of the whole screen — what moves first, later and together. Carbon and Fluent 2 cover stagger within choreography." },
    { slug: "staging", diff: "Staging is the principle of making clear where the eye should go in one scene; choreography is planning the order and arrangement of several motions. Choreography sets the order, staging picks the lead — this dictionary's note." },
  ],
  wrong: [
    { text: "Stagger everything", slug: "stagger", why: "Only a top-to-bottom order at one interval gets set. What to show first and what to leave for last (the primary button, etc.) needs to be stated separately as an order." },
    { text: "Fade in the whole screen", slug: "fade-in", why: "Every element appears at once. If you want choreography, give the order element by element — what comes first and what comes last." },
  ],
  anatomy: {
    markup: [
      "Give each element a different delay on the same entrance effect: animation-delay, transition-delay or the Web Animations delay = stage × interval (+ position within the same stage × stagger).",
      "Keep elements that aren't visible yet in the document in order from the start, and change the visible order only with delay — this dictionary's note.",
    ],
    aria: ["Order itself has no ARIA. Fluent 2 says to also communicate information conveyed by motion in other ways, such as an ARIA live region."],
    keyboard: ["No keyboard interaction. In this dictionary's demo, choose 'Order' (Carbon recommended, all at once, reversed) and 'Stage interval' from select boxes, and a small screen comes in again in that order."],
  },
};

export default term;
