import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "common-region",
  tagline: "Things inside the same border or background read as one group",
  summary: "The principle that elements inside the same area with a clear boundary are seen as one group. Laws of UX defines it as \"Elements tend to be perceived into groups if they are sharing an area with a clearly defined boundary,\" and NN/g says \"items within a boundary are perceived as a group and assumed to share some common characteristic or functionality.\" It was not on the original Gestalt list; Stephen E. Palmer (1992) published it as a new principle of perceptual grouping (NN/g).",
  usage: [
    "It is created by drawing a border or laying down a background color (Laws of UX). Separate the header, footer and left menu from the main content with background color, put a photo and its description in one box, and keep a tab's or accordion's label and content inside the same boundary (NN/g).",
    "It is a strong cue that can beat proximity and similarity, so use it when you can't change the spacing. In one example, a grid where it was confusing whether an author and rating belonged to the recipe above or below — because space had been left for long titles — was fixed by wrapping each recipe in a card (NN/g).",
    "Overuse causes trouble: borders where whitespace alone is enough only add clutter, and bands that divide the full screen width can look like an ending and make people stop scrolling (NN/g — false floor).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "The Gestalt principles are a collection of grouping principles, and common region is the one that groups by 'being inside the same boundary'." },
    { slug: "proximity", diff: "Proximity groups by distance alone; common region groups by a boundary such as a border or background. A boundary can beat closeness (NN/g)." },
    { slug: "uniform-connectedness", diff: "Laws of UX and IxDF put connecting with color, lines and frames all under connectedness, which overlaps with common region. Like NN/g, this dictionary explains connecting with lines as connectedness and placing inside a boundary as common region." },
    { slug: "card", diff: "A card is a UI component that gathers one subject's information inside a border or background; common region is why the inside of that boundary reads as one group (NN/g — the example of fixing a grouping problem with a card layout)." },
  ],
  wrong: [
    { text: "Lay a full-width color band under every section", why: "Bands that divide the full screen width can look like an ending and make people stop scrolling (NN/g)." },
    { text: "Change it to a card grid", slug: "card-grid", why: "You get a layout method that lays out cards. If grouping is the problem, say 'put one recipe's information inside one boundary'." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a perceptual principle. On screen it shows up as boundaries made with border, background and border-radius.",
      "Put the content inside a boundary in a grouping structure such as article, section or fieldset.",
    ],
    aria: [
      "A visible boundary is not conveyed to screen readers — give the group a name (a heading, legend) (WCAG 1.3.1).",
      "If the boundary is essential for recognizing the group, give it at least 3:1 contrast against the background (WCAG 1.4.11 Non-text Contrast).",
    ],
    keyboard: ["There is no key interaction. To make a whole card pressable, give focus to one link inside the card and extend the large press area from that link (this dictionary's note)."],
  },
};

export default term;
