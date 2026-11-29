import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "linear",
  tagline: "The same speed from start to finish — no acceleration or deceleration",
  summary:
    "A curve (easing) that moves at the same speed from start to finish. The W3C specification defines it as the identity function, where the output progress value equals the input progress value. According to MDN, the linear keyword is equivalent to linear(0, 1) and can also be written as cubic-bezier(0, 0, 1, 1). The linear() function of the same name is used to approximate complex curves by joining several points with straight lines (MDN) — this dictionary's spring and bounce demos work that way.",
  usage: [
    "Fluent 2: a constant speed can feel unnatural, so use it only where a constant rate is needed, such as rotation (\"use it only in cases that need a consistent rate, like rotations\").",
    "Avoid it for motion that changes position — Nielsen Norman Group: \"Completely linear motion looks weird and unnatural to users\"; web.dev: \"Generally speaking, you should avoid linear motion.\"",
    "This dictionary's note: motion with no start or stop, like a continuously flowing marquee band or an endlessly turning spinner, runs on linear (this dictionary's marquee demo is linear too).",
  ],
  confusables: [
    { slug: "marquee", diff: "Marquee is the name of the effect where a text band keeps flowing; linear is the curve that makes that band flow at a constant speed — this dictionary's note." },
    { slug: "spinner", diff: "A spinner is a turning indicator (a component) that signals 'processing'; linear is the curve that keeps its speed from changing as it turns. Fluent 2 says to use linear where a constant rate is needed, such as rotation." },
  ],
  wrong: [
    { text: "Use linear when the menu opens", slug: "ease-out", why: "It comes in at the same speed and stops abruptly, which looks mechanical. Ease-out is natural for incoming motion." },
    { text: "Add something that spins round and round", slug: "spinner", why: "This only settles on the component (a spinner), not its speed. To spin it evenly, also say 'linear, one turn per second'." },
  ],
  anatomy: {
    markup: [
      "CSS: transition-timing-function: linear or animation: spin 1s linear infinite.",
      "The linear() function: give points (and % positions) like linear(0, 0.25 75%, 1) and it joins the points at constant speed (MDN).",
    ],
    aria: ["The curve itself has no ARIA. For a continuously turning indicator, announce the state with text or role=\"status\", and stop it under the reduced-motion setting — this dictionary's note."],
    keyboard: ["No key interaction. In this dictionary's demo, choosing a curve and speed from the select box plays it once right away."],
  },
};

export default term;
