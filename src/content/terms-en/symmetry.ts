import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "symmetry",
  tagline: "Things placed symmetrically are seen as one group, and as balanced",
  summary:
    "The principle that we perceive shapes or elements placed symmetrically as one group and feel they are balanced. The Decision Lab defines it as the law of symmetry and order: \"when we see symmetrical shapes or elements, we tend to perceive them as a group\", and IxDF explains that people's tendency to understand symmetrical elements as a single unified group comes from the Gestalt principles. IxDF writes that in Gestalt, symmetry and order is sometimes also called Prägnanz (good figure).",
  kinds: {
    parent: "Kinds of symmetry (IxDF)",
    children: [
      { name: "Reflection (bilateral) symmetry", note: "Mirrored around a central axis — symmetrical logos, header areas" },
      { name: "Rotational (radial) symmetry", note: "Arranged around a single center point — circular logos" },
      { name: "Translational symmetry", note: "Repeated at equal intervals — background patterns laid out like tiles" },
      { name: "Glide reflection symmetry", note: "Reflection and translation together — footprints in the sand" },
    ],
  },
  usage: [
    "On screens, use 'near symmetry' rather than perfect symmetry. Google's home page is nearly symmetrical, with centered elements and two buttons mirroring each other (IxDF). A grid system that divides space evenly makes it easier to create symmetry and order (IxDF).",
    "You can achieve balance even without symmetry — place elements of different sizes so they come together around an imaginary center point (IxDF).",
    "Too much symmetry can make a monotonous screen with no visual interest (The Decision Lab).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "The Gestalt principles are a collection of grouping principles, and symmetry is the one among them that groups by 'being placed symmetrically'." },
    { slug: "pragnanz", diff: "The law of Prägnanz is the tendency to see complex things in the simplest way, while symmetry is seeing symmetrically placed things as one group and as balanced. IxDF's symmetry article writes that symmetry and order is sometimes also called Prägnanz." },
    { slug: "grid-system", diff: "A grid system is a layout framework that divides the screen into columns and gutters, and symmetry is the principle by which such an evenly divided layout is seen as one balanced group (IxDF — grids help symmetry)." },
    { slug: "balance", diff: "Balance is the layout principle of distributing a screen's visual weight evenly, and symmetry is one kind of it — NN/g: balance doesn't have to be symmetrical." },
  ],
  wrong: [
    { text: "Make every screen perfectly left-right symmetrical", why: "Perfect symmetry narrows layout too much (IxDF) and can become monotonous (The Decision Lab)." },
    { text: "Lay down a 12-column grid", slug: "grid-system", why: "You get a layout framework. If symmetry is the goal, say what to align to the central axis and what to make equal on both sides." },
  ],
  anatomy: {
    markup: [
      "It's a perceptual principle, not a UI component. On screen it appears as center-axis alignment (margin-inline: auto, text-align: center, justify-content: center) and equal-width columns (grid-template-columns: repeat(3, 1fr)).",
    ],
    aria: ["Don't change the DOM order to match the visible symmetry — keep the reading order meaningful (WCAG 1.3.2)."],
    keyboard: ["There is no keyboard interaction."],
  },
};

export default term;
