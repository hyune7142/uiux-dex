import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "cubic-bezier",
  tagline: "Set the speed curve yourself with four numbers: two control points' coordinates",
  summary:
    "The CSS function cubic-bezier(x1, y1, x2, y2), which defines a speed curve directly with four numbers — the coordinates of two control points (P1, P2). The start point is fixed at (0, 0) and the end point at (1, 1); the horizontal axis (x) is the progress of time and the vertical axis (y) the progress of the value. Both x values must be within 0–1, and outside that the value is invalid (W3C spec). y can go outside 0–1, in which case the value goes past the final state and comes back, creating a kind of \"bouncing\" effect (MDN). The keywords ease, ease-in, ease-out and ease-in-out are also predefined cubic Béziers.",
  usage: [
    "When you want something like a keyword curve but with the emphasis in a different place — web.dev (Paul Lewis, Sam Thorogood)'s example cubic-bezier(0.465, 0.183, 0.153, 0.946) resembles ease-in-out but has a shorter start and a longer deceleration at the end.",
    "How to read the control points (web.dev): if the first point is toward the bottom right, a slow start; toward the top left, a fast start. If the second point is toward the bottom right, a fast end; toward the top left, a slow end.",
    "Design systems give their named curves as cubic-bezier values (Material, Carbon, Atlassian — see the standard easing entry). Nielsen Norman Group says CSS uses cubic-Bezier while iOS and Android use named curves, so agree in advance on a format that's easy for the development team to carry over.",
    "Even when y overshoots, values with a fixed range, like colors, are clipped — rgb() values above 255 become 255 (MDN). Elastic or bouncing motion that bounces several times is hard with a single cubic Bézier, so web.dev recommended using JavaScript (a 2014 article). Today it can also be imitated by connecting points with the linear() function (MDN, see the spring animation entry).",
  ],
  confusables: [
    { slug: "spring", diff: "A spring animation moves by physical values like damping and stiffness, can oscillate several times, and keeps its velocity when grabbed again midway. A cubic Bézier is a single curve tied to time, so even with y above 1 it can only imitate a single overshoot — this dictionary's note." },
  ],
  wrong: [
    { text: "Use a chewy, bouncy curve", slug: "spring", why: "You may get a physics-based spring. If you want a single curve tied to time, write out the four cubic-bezier numbers yourself." },
    { text: "A bit smoother than ease", why: "'Smoother' means different things to different people. Give the numbers of the curve you want (cubic-bezier values) or the name of a design system curve you're referencing." },
  ],
  anatomy: {
    markup: [
      "CSS: transition-timing-function: cubic-bezier(x1, y1, x2, y2). If the curve is invalid (x outside 0–1), the whole property is ignored (MDN).",
      "JavaScript: element.animate(frames, { duration: 400, easing: \"cubic-bezier(0.22, 1, 0.36, 1)\" }).",
    ],
    aria: ["The curve itself has no ARIA. With the reduced-motion setting, replace curves that pass the end and come back with a curve that doesn't overshoot or with an opacity change — this dictionary's note."],
    keyboard: ["No key interaction. In this dictionary's demo, choosing a curve in the select box changes the control points and the curve drawing, and the ball moves once along that curve."],
  },
};

export default term;
