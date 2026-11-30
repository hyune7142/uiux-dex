import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "ease-in-out",
  tagline: "Starts slowly, is fastest in the middle and slows down again at the end",
  summary:
    "A speed curve (easing) that starts slowly, becomes fastest in the middle and slows down again to a stop at the end. The CSS keyword ease-in-out is cubic-bezier(0.42, 0, 0.58, 1) (W3C specification, MDN). MDN explains that at the beginning it moves like ease-in and at the end like ease-out. CSS's ease (cubic-bezier(0.25, 0.1, 0.25, 1)) has a similar shape, but according to MDN ease accelerates more sharply at the beginning.",
  usage: [
    "Atlassian uses 'Ease-in-out bold' (cubic-bezier(0.4, 0, 0, 1)) when enlarging a modal or moving an element's position — it is Atlassian's own curve, different from the keyword value.",
    "web.dev (Paul Lewis) notes that it can feel more dramatic than using ease out alone, but says not to make it too long because the start is sluggish, writing \"Something in the range of 300-500ms is typically suitable\". The same article's summary says to avoid ease-in and ease-in-out unless you can keep them short.",
    "Nielsen Norman Group: ease-in and ease-in-out are sometimes used for elements leaving the screen, but if the first movement starts late, the response can feel slow. It recommends ease-out as the curve to use most often.",
    "'Slow in and slow out' from Disney's twelve principles of animation is the same idea — IxDF: a car starts slowly and speeds up, and the reverse happens when it stops; without easing in and out, animation feels robotic. Smashing Magazine: put more drawings at the beginning and end of a movement and fewer in the middle.",
  ],
  confusables: [
    { slug: "motion-path", diff: "A motion path is the shape of the route through space (straight line, arc), and ease in out is the speed along that route over time. The two are used together." },
    { slug: "ease-in", diff: "Ease in starts slowly and ends while still fast (the end stops abruptly). Ease in out slows down again at the end and stops smoothly." },
    { slug: "ease-out", diff: "Ease out starts fast and stops slowly (the first instant is fast). Ease in out also starts slowly, so the first response can look late." },
    { slug: "animation-principles", diff: "Principle 6 of Disney's twelve principles of animation, 'slow in and slow out', is the same idea as ease in out (start slowly, stop slowly). The twelve principles also cover shape, sequence and attention beyond that — this dictionary's note." },
  ],
  wrong: [
    { text: "Use ease-in-out for the button press response too", slug: "ease-out", why: "The start is slow, so the response at the moment of pressing can look sluggish. For movement that must respond right away, say ease-out (fast start)." },
    { text: "Make it start slowly", slug: "ease-in", why: "You may get ease-in, which keeps speeding up until it stops abruptly. To stop smoothly at the end too, say 'ease-in-out'." },
  ],
  anatomy: {
    markup: [
      "CSS: transition-timing-function: ease-in-out or cubic-bezier(0.42, 0, 0.58, 1).",
      "JavaScript: element.animate(frames, { duration: 300, easing: \"ease-in-out\" }).",
    ],
    aria: ["The curve itself has no ARIA. Nielsen Norman Group says to respect the setting of users who have turned on 'reduce motion' in their device or browser by removing the animation (prefers-reduced-motion)."],
    keyboard: ["There is no key interaction. In this dictionary's demo, picking a curve and speed in the select boxes plays it once right away, and the 'Replay' button repeats it."],
  },
};

export default term;
