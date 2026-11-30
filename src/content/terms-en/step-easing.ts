import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "step-easing",
  tagline: "Jumping in equal steps instead of moving smoothly",
  summary:
    "A curve that splits an animation's time into a number of equal-length steps (intervals) and, instead of connecting them smoothly, jumps to the next value at each step (MDN, W3C spec). Written as steps(number of steps, jump position). Jump positions: jump-start (the first step at the moment it starts), jump-end (the last step at the moment it ends; this is used when omitted = end), jump-none (no jump at either the start or the end), jump-both (at both the start and the end). step-start is steps(1, jump-start) and step-end is steps(1, jump-end). The W3C spec gives the example of a wheel divided into segments that turns so a segment always appears in the same place.",
  usage: [
    "web.dev says steps lets you create transitions \"that have discrete steps\", but that keywords like ease-in and ease-out are more useful for natural-feeling motion.",
    "This dictionary's note: use it for motion that should move one step at a time — a typing effect where letters appear one at a time, or an animation that swaps pictures one frame at a time.",
    "If the keyframes have several intervals, the number of steps applies to each interval. steps(2) over 3 intervals gives 6 steps in all (MDN).",
  ],
  confusables: [
    { slug: "typing-effect", diff: "A typing effect is the name of an effect where letters are written one at a time, and step easing is the curve that applies that kind of 'jump one step at a time' to time. Giving steps(number of characters) makes them appear one at a time — this dictionary's note." },
  ],
  wrong: [
    { text: "Make the second hand turn smoothly", slug: "linear", why: "You get linear, which turns smoothly at a constant speed. To jump at each step, say 'steps(number of steps)'." },
    { text: "Make the letters come out tap-tap-tap", slug: "typing-effect", why: "The result, a typing effect, is set, but the method of breaking it into one letter at a time is missing. If it's built with CSS, say 'steps(number of characters)' too." },
  ],
  anatomy: {
    markup: [
      "CSS: animation: tick 60s steps(60, end) infinite. If the jump position is omitted, it's treated as end.",
      "JavaScript: element.animate(frames, { duration: 2400, easing: \"steps(4, jump-start)\" }).",
    ],
    aria: ["The curve itself has no ARIA."],
    keyboard: ["No keyboard interaction. In this dictionary's demo, choosing the number of steps and the jump position in select boxes changes the staircase graph, and the ball jumps at each step."],
  },
};

export default term;
