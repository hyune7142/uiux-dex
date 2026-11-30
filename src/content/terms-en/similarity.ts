import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "similarity",
  tagline: "Things that look alike are seen as the same group",
  summary:
    "The Gestalt principle that elements sharing an appearance such as color, shape or size are seen as related to each other. NN/g defines it as \"Items which share a visual characteristic are perceived as more related than items that are dissimilar\", and Laws of UX as \"The human eye tends to perceive similar elements as a complete picture, shape, or group, even if those elements are separated.\" They don't need to be identical; sharing one or more traits such as color, shape or size makes them seen as the same group (NN/g).",
  usage: [
    "It differs from other grouping principles in that it groups things even when they're scattered. It's often overridden by proximity and common region and isn't the strongest principle, but NN/g writes that it can be considered the most persistent one.",
    "The same color is read as the same function: use the link color only for clickable text, not for headings or emphasized words. Buttons of the same color look equally important, so give the primary button its own color (NN/g). Making just one thing different to make it stand out is the Von Restorff effect.",
    "Things that look alike are assumed to be the same, so they sometimes get grouped wrongly: a menu using the same or nearly the same icon for different categories, or a how-to video skipped because it had the same size and shape as ads and was mistaken for one (NN/g). Make the same things the same and different things clearly different.",
    "Laws of UX and NN/g both also cite direction and motion as signals of the same group — the case of moving together is covered separately in the law of common fate.",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "The Gestalt principles are a collection of grouping principles, and similarity is the one among them that groups by 'looking alike'." },
    { slug: "common-fate", diff: "The law of common fate groups things that move together, while similarity groups things that look alike in color, shape or size, even when they're still." },
    { slug: "chip", diff: "A chip is a small pill-shaped button for choosing or filtering, and similarity is why the same pill shape is read as 'the same kind of function' — NN/g gives the example of rounded pill-shaped subcategory links being seen as one navigation group." },
    { slug: "von-restorff-effect", diff: "The Von Restorff effect is that among similar things, 'the one that's different' stands out to the eye and memory, while similarity is that 'things that look alike' are seen as one group." },
  ],
  wrong: [
    { text: "Emphasize the headings with the link color too", why: "Headings that share the link color are assumed to be clickable (NN/g)." },
    { text: "Color all the buttons the same green", why: "Buttons of the same color look equally important, so it takes time to find which is the primary button (NN/g)." },
  ],
  anatomy: {
    markup: [
      "It's a perceptual principle, not a UI component. Give the same role the same tokens and classes (color, shape, size, font weight), and make different roles clearly different.",
      "A design system's button types (primary, secondary) and link styles turn this principle into a system (IxDF — buttons with the same shape signal that they lead to an action).",
    ],
    aria: ["Don't convey a group or function with color alone — add other cues such as names, icons or underlines too (WCAG 1.4.1)."],
    keyboard: ["There is no keyboard interaction. Make elements that look the same work with the same keys (this dictionary's note — because people expect things that look the same to do the same thing)."],
  },
};

export default term;
