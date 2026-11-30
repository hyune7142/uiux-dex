import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "uniform-connectedness",
  tagline: "Things joined by a line or similar look more related to each other",
  summary:
    "The principle that elements that are visually connected look more related than elements that aren't connected (Laws of UX's definition). NN/g explains: \"Visual design elements that are connected (for example, by a line) are seen as belonging together. This principle is strong enough to overrule small differences between the items.\" Laws of UX and IxDF list it as one of the five categories of the Gestalt grouping principles (proximity, similarity, continuity, closure and connectedness).",
  usage: [
    "Connect one element to the next with a visible connection like a line or arrow (Laws of UX). Even if there are small differences between items, connecting them makes them look like one group (NN/g).",
    "This dictionary's note: the lines between steps in a step indicator and the vertical line of a timeline are typical components that use this principle — the line shows order and relationship.",
    "The scope differs by source. Laws of UX and IxDF also count grouping with color, a frame or a box as connectedness (the example of borders in Google search results). This dictionary, like NN/g, explains connecting with a line as connectedness and placing things within a boundary as common region, separately.",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "The Gestalt principles are the collection of grouping principles, and uniform connectedness is the one among them that groups by 'being connected'." },
    { slug: "common-region", diff: "Common region groups things by putting them inside the same boundary, and uniform connectedness (in this dictionary's division) groups them by connecting them with a line. Laws of UX and IxDF sometimes use the two overlapping." },
    { slug: "step-indicator", diff: "A step indicator is a component that shows the current position among several steps, and uniform connectedness is the principle by which the lines between those steps make them look like one flow (this dictionary's note)." },
    { slug: "timeline", diff: "A timeline is a component that lays out events in time order, and uniform connectedness is the principle by which the line joining those dots makes the events look like one flow (this dictionary's note)." },
  ],
  wrong: [
    { text: "Wrap each step separately in a card", slug: "card", why: "Wrapping each step in a boundary makes them look separated one by one. To show a connected flow, a connecting line is right." },
    { text: "Remove the lines and just put the circles side by side", why: "This dictionary's note: removing the lines takes away one visual cue that the steps are a connected flow." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a perceptual principle. On screen it appears as connecting lines (border, ::before, svg line) and arrows.",
      "Put the connected order in an ordered structure like ol.",
    ],
    aria: ["The lines are decorative, so hide them with aria-hidden, and convey the same order and relationship the lines show through structure (ol, aria-current=\"step\") (WCAG 1.3.1)."],
    keyboard: ["There is no keyboard interaction."],
  },
};

export default term;
