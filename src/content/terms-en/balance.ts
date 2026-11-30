import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "balance",
  tagline: "Even out the visual weight on both sides of an axis",
  summary:
    "The principle of arranging elements so their visual weight doesn't lean to one side of the screen. NN/g defines balance as \"A satisfying arrangement or proportion of design elements\" and writes that it occurs when visual signal is \"equally distributed (but not necessarily symmetrical)\" on both sides of an imaginary axis through the middle of the screen — what matters is the area elements take up, not how many there are. Balance can be symmetrical, asymmetrical or radial: asymmetry is dynamic, symmetry is calm and static, and radial balance leads the eye to the center. IxDF also lists \"Balance – use this to distribute elements evenly\" as a visual design principle and covers asymmetrical balance too.",
  kinds: {
    parent: "Balance (NN/g)",
    children: [
      { name: "Symmetrical balance", note: "Elements mirror each other across the axis — calm and stable" },
      { name: "Asymmetrical balance", note: "Different shapes but matching weight — dynamic, with a sense of movement" },
      { name: "Radial balance", note: "Spreads out in a circle from one point — the eye goes to the center" },
    ],
  },
  usage: [
    "If one side has a large element, put large type or a wide area on the other side to even out the weight (NN/g's Nike example: the text on the left is a little heavier, but the large lettering on the right balances it).",
    "NN/g: in a balanced design, no one area draws so much attention that you can't see the rest (even when there is a focal point).",
  ],
  confusables: [
    { slug: "symmetry", diff: "Symmetry is a Gestalt perception principle where symmetrical elements are seen as one group, while balance is a layout principle that spreads weight evenly across the screen — NN/g says balance is \"not necessarily symmetrical\"." },
    { slug: "visual-contrast", diff: "Contrast (the visual principle) makes different things look different so they stand out, and balance spreads the weight of those standout elements evenly across the screen — NN/g lists them side by side as separate principles." },
    { slug: "golden-ratio", diff: "The golden ratio is one specific ratio for dividing sizes (about 1.618), while balance is the principle of spreading weight evenly — Smashing Magazine says that even without the golden ratio, using the same ratio throughout can look balanced." },
    { slug: "optical-alignment", diff: "Optical alignment fine-tunes one element in place so it looks centered to the eye, while balance is the principle of spreading weight evenly across the whole screen — Apple says an asymmetric icon placed at the geometric center can look unbalanced." },
  ],
  wrong: [
    { text: "Balanced = center everything", slug: "symmetry", why: "Symmetry is just one kind of balance. NN/g: balance is not necessarily symmetrical." },
  ],
  anatomy: {
    markup: ["There's no CSS property for it — even out the weight with grid ratios (grid-template-columns: 3fr 2fr), size and color (this dictionary's note)."],
    aria: ["It's a visual arrangement, so keep the reading order (DOM order) logical on its own (this dictionary's note)."],
    keyboard: ["It's a layout principle, so keyboard behavior doesn't change. Shuffling the order to change the visual layout can throw off the Tab order (this dictionary's note)."],
  },
};

export default term;
