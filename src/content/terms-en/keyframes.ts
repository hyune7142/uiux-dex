import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "keyframes",
  tagline: "Points in a motion that set 'at this time, this look'",
  summary:
    "Points that set 'at this time, this look' at specific times in a motion. web.dev explains them as the way most animation tools assign states to timestamps on a timeline. In CSS, you write them in an @keyframes rule as percentages from 0% (from) to 100% (to), and you can add as many points in between as you like. The browser fills in the values between points (interpolation). According to MDN, @keyframes gives finer control over intermediate steps than transitions.",
  usage: [
    "If you only go back and forth between two states, a transition is enough. A transition needs a state change such as hover, focus or a class change to start (web.dev). This dictionary's note: if you need intermediate points or need to set repetition or direction, use an @keyframes animation (repetition with animation-iteration-count, direction with animation-direction — MDN).",
    "If you leave out 0% and 100%, the element's original styles become the start and end. You don't have to list the same properties at every point; missing properties are interpolated where possible, and if not, that property is left out of the animation (MDN).",
    "Easing sets how to pass between points (animation-timing-function, MDN). Step easing's number of steps also applies to each segment.",
    "If several @keyframes share the same name, only the last one is used (MDN).",
    "This is the 'pose to pose' method of Disney's 12 principles of animation — Smashing Magazine: set the important drawings (keyframes) first and fill in the motion with drawings in between (in-betweens); most animations and transitions in mobile experiences use this method. IxDF: in UI you usually use pose to pose, as when creating component states. The opposite method, drawing every frame in order from the start, is 'straight ahead'.",
  ],
  confusables: [
    { slug: "interpolation", diff: "Keyframes are points a person sets (start, middle and end looks); interpolation is the browser calculating and filling in the values between those points." },
  ],
  wrong: [
    { text: "I'll give you the start and the end — work out the rest", slug: "interpolation", why: "Filling in between is interpolation, so it moves with just two points, but if you want a particular look in the middle you need to name a middle keyframe such as 50%." },
    { text: "Add an animation that changes the color on hover", why: "Going between two states only needs a transition. Saying whether to use keyframes or a transition settles the result." },
  ],
  anatomy: {
    markup: [
      "CSS: @keyframes pop { from { transform: scale(1) } 50% { transform: scale(1.4) } to { transform: scale(1) } } .dot { animation: pop 1s 2 }.",
      "JavaScript: element.animate([{ transform: \"scale(1)\" }, { offset: 0.5, transform: \"scale(1.4)\" }, { transform: \"scale(1)\" }], 1000).",
    ],
    aria: ["Keyframes themselves have no ARIA. Under the reduced-motion setting, remove or reduce the animation (prefers-reduced-motion) — this dictionary's note."],
    keyboard: ["No keyboard interaction. In this dictionary's demo, choose the number of keyframes (2, 3 or 5) from a select box; ◆ marks show the points under the track, and the ball passes through them in order (rising at the in-between points)."],
  },
};

export default term;
