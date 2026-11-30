import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "common-fate",
  tagline: "Things that move together are seen as one group",
  summary:
    "The principle that elements moving together are seen as one group, and as different from elements that stay still or move differently. NN/g explains that \"Things that move in synch are perceived as belonging to the same group and being different than other screen elements that stay put or move differently.\", and IxDF that objects that share motion, like a flock of birds, are seen as one group. Even without actual motion, implying movement with cues like arrows or rotation angles makes things look grouped (IxDF — The Decision Lab gives a picture of a flock of geese flying in the same direction).",
  usage: [
    "Things that move together become a signal that they're in the same group, like expanding menus and parallax scrolling, the same hover effect on each menu item (The Decision Lab), and list items that appear and disappear in the same direction and pattern (IxDF — list animations that flow out one after another).",
    "Give elements with the same purpose the same motion — have cards of the same category slide in together (IxDF). This dictionary's note: conversely, grouping even unrelated things with the same motion misrepresents their relationship.",
    "When showing grouping with motion, also follow the reduced-motion setting, and if something moves on its own for more than 5 seconds, provide a way to stop it (WCAG 2.2.2). You can also show the same group with cues like arrows, without motion (IxDF).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "The Gestalt principles are the collection of grouping principles, and common fate is the one among them that groups by 'moving together'." },
    { slug: "similarity", diff: "Similarity is the principle of grouping things that look alike in color, shape or size even when still, and common fate is the principle of grouping things that move together (Laws of UX and NN/g also count motion as one signal of similarity)." },
    { slug: "stagger", diff: "Stagger is a motion technique that moves several elements one after another with a delay, and common fate is the perceptual principle that things moving in the same direction and pattern are seen as one group — IxDF gives a list that flows out one after another as an example of common fate." },
  ],
  wrong: [
    { text: "Give every element on the screen the same entrance animation", why: "This dictionary's note: if even unrelated things move together, they look like one group." },
    { text: "Make the list come in with a stagger", slug: "stagger", why: "You get the delayed-entrance technique. To show grouping, say what moves together and what stays still." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a perceptual principle. On screen it appears as motion (CSS transition, WAAPI) that gives the same group the same transform, duration and easing.",
      "Under @media (prefers-reduced-motion: reduce), reduce or remove the motion.",
    ],
    aria: [
      "Motion isn't conveyed to screen readers — announce what changed in text (role=\"status\").",
      "If something moves on its own for more than 5 seconds, provide a way to pause or hide it (WCAG 2.2.2).",
    ],
    keyboard: ["If the screen keeps moving, make the pause button reachable by keyboard."],
  },
};

export default term;
