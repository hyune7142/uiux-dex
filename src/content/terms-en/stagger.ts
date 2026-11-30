import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "stagger",
  tagline: "An ordering that brings in several elements one after another with a short delay",
  summary: "A way of giving several elements the same entrance effect but delaying their start a little each (usually 30–100ms) so they appear one after another. It's an ordering rule, not an effect name, so it's used together with fade up or fade in.",
  usage: [
    "When a list or card grid first appears, so the eye follows from top to bottom.",
    "Keep the interval short. With many items the total time gets long, so stagger only the first few and bring in the rest together.",
    "With an interval of 0, they all appear at the same time — comparing the difference lets you recognize a stagger.",
  ],
  confusables: [
    { slug: "choreography", diff: "Motion choreography is planning the whole screen's order — what moves first, later or together — and a stagger is one technique within it that applies a short delay to the same effect." },
    { slug: "fade-up", diff: "A fade up is one element's entrance effect, and a stagger is the rule that applies that effect to several elements with a delay." },
    { slug: "fade-in", diff: "A fade in is an effect and a stagger is an order. You say them together, like 'fade in with a 50ms stagger'." },
    { slug: "common-fate", diff: "The law of common fate is the perceptual principle that things moving together are seen as one group. IxDF gives a list animation that flows out item after item as an example of it — a stagger is the technique that creates that motion." },
    { slug: "follow-through", diff: "Overlapping action is the principle that parts of one mass (a single card) move at different speeds, and a stagger is a technique that applies the same effect to several elements with a delay. Both are made with delay — this dictionary's note." },
  ],
  wrong: [
    { text: "Make the cards come out one by one", slug: "fade-up", why: "The effect is decided but the interval isn't, so they tend to come out one by one too slowly. Say the interval (ms) too." },
    { text: "Add a fade in to the cards", slug: "fade-in", why: "All the cards appear at the same time. For one after another, say 'stagger' and the interval." },
  ],
  anatomy: {
    markup: ["Give each element a different delay on the same animation: animation-delay or transition-delay, or the delay in Web Animations = index × interval."],
    aria: ["No ARIA attributes are needed. With reduced motion, remove both the delay and the movement."],
    keyboard: ["There is no keyboard interaction. Elements that haven't appeared yet are already in the Tab order and available to screen readers, so make them pressable even if they show up late."],
  },
};

export default term;
