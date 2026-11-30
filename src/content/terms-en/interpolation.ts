import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "interpolation",
  tagline: "Calculating and filling in the values between start and end",
  summary:
    "Calculating and filling in the 'in-between' steps between a start state and an end state. web.dev defines it as \"the process of creating 'in-between' steps that smoothly transition from one state to another\". According to the MDN glossary, interpolation in animation means calculating intermediate values for properties like height and width; it doesn't necessarily fill at a constant rate, and its progress depends on the easing function. Values that have no intermediate values (such as values that only take integers) get 'discrete' interpolation.",
  usage: [
    "What can be interpolated: values that have intermediate states. font-size is a length, so it interpolates, but font-family has no midpoint between serif and monospace, so it doesn't change smoothly (web.dev). According to MDN, discretely animated properties switch from the start value to the end value at 50% progress — the 'Font' option in this dictionary's demo.",
    "Easing sets the pace of interpolation — MDN describes linear as interpolating at a constant rate, and ease-in as interpolation that starts slowly and gradually speeds up.",
    "Transitions use only interpolation, while animations can use interpolation, addition and accumulation (MDN).",
  ],
  confusables: [
    { slug: "keyframes", diff: "A keyframe is a point where a person sets 'at this time, this look'; interpolation is the browser calculating and filling in between those points." },
  ],
  wrong: [
    { text: "Make the font change smoothly", why: "font-family has no intermediate values, so it doesn't interpolate — it switches at one instant along the way. To make it look smooth, say to overlap the two texts and change their opacity (this dictionary's note)." },
    { text: "Add a few in-between frames", slug: "keyframes", why: "It reads as adding points (keyframes). When you only need to connect two states smoothly, a transition (interpolation) is enough." },
  ],
  anatomy: {
    markup: [
      "CSS: transition: background-color 200ms ease-out — give only the start and end colors, and the browser interpolates the colors in between.",
      "Registered custom properties (registerProperty) interpolate according to their syntax, while unregistered custom properties change discretely (MDN).",
    ],
    aria: ["Interpolation itself has no ARIA. This dictionary's demo hides the changing progress (%) text from screen readers, so only the box description is read."],
    keyboard: ["No keyboard interaction. In this dictionary's demo, choose position, opacity or font from a select box and only that property plays on the same box — position and opacity change smoothly, font switches all at once at 50%, and the end value remains after it finishes."],
  },
};

export default term;
