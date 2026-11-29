import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "toggletip",
  tagline: "A small explanation box that opens when you press ⓘ and closes on a second press",
  summary: "Shows a small explanation like a tooltip, but opens when you press a button rather than when you hover. Carbon describes toggletips as able to \"display and hide additional information when triggered by a user action and can contain interactive elements\", and Chakra UI says it \"Looks like a tooltip, but works like a popover\". Both Carbon and Chakra build it on a popover component. In Carbon, it closes when pressed again, when you press outside, or with Esc.",
  usage: [
    "When the explanation needs to contain links or buttons — Carbon splits tooltips for short, non-interactive information and toggletips for when interactive elements are needed.",
    "Extra information that only those who want it open, like an ⓘ next to an input label.",
  ],
  confusables: [
    { slug: "tooltip", diff: "A tooltip is short text that appears on hover or focus, with nothing to press. A toggletip opens only when pressed (click, Enter, Space) and can contain interactive elements (Carbon)." },
    { slug: "popover", diff: "A toggletip is also built on a popover component (Carbon, Chakra). A popover is a small window holding any content, such as settings or a form; a toggletip is a short explanation that, in Chakra's words, \"Looks like a tooltip\"." },
    { slug: "hover-card", diff: "A hover card is a preview that appears just on hover or focus. A toggletip opens only when you press its button and closes when you press it again." },
    { slug: "usability-heuristics", diff: "Nielsen's heuristic #10, 'Help and documentation', says to show help in context, right at the moment it's needed (NN/g) — a toggletip is that kind of contextual help UI." },
  ],
  wrong: [
    { text: "Add a tooltip to the security code", slug: "tooltip", why: "You get text that appears on hover or focus, making buttons and links inside it hard to use. Carbon says to use a toggletip when interactive elements are needed." },
    { text: "Show a popover when ⓘ is pressed", slug: "popover", why: "You may get a large window like a settings panel. For a short explanation of a line or two, say 'toggletip'." },
  ],
  anatomy: {
    markup: [
      "An ⓘ <button> + an explanation box that appears attached beside it. Carbon and Chakra build it with a popover component.",
      "This dictionary's demo: the box is placed right after the button so Tab continues from the button to the buttons inside the box.",
    ],
    aria: [
      "Give the ⓘ button a name saying what it explains (e.g. aria-label=\"About the security code\").",
      "This dictionary's demo: aria-expanded on the button announces whether it's open, and aria-controls points to the box.",
    ],
    keyboard: [
      "Enter or Space: opens it when the button has focus. Esc: closes it (Carbon).",
      "Mouse: pressing opens it; pressing the button again or pressing outside closes it (Carbon).",
    ],
  },
  libraryNotes: {
    "compose:TooltipBox + RichTooltip": "The 'opens on press' behavior couldn't be confirmed in the docs. Experimental API (opt-in required)",
  },
};

export default term;
