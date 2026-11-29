import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "morph",
  tagline: "One shape turns continuously into another",
  summary:
    "Motion in which a single element such as an icon or button changes continuously into a different shape. Nielsen Norman Group explains that a pencil icon that changes into a disk after being pressed (morphing) signals the switch from edit mode to save mode more clearly than instantly swapping the icon, and gives the example of a hamburger icon morphing into an X (the top and bottom bars rotate into an X and the middle bar disappears). ui-patterns.com's 'morphing controls' is a pattern in which one control changes its appearance depending on the mode, so that only the controls available in the current mode are shown (Follow → Following, Play ↔ Pause).",
  usage: [
    "Controls that switch between two states, such as on/off, like/unlike and follow/unfollow (ui-patterns.com).",
    "ui-patterns.com: keep the look consistent between the two changing appearances — same font and font size, though the color can differ.",
    "Nielsen Norman Group: a mode change is a hard concept to communicate, so animation makes the change noticeable and shows the process of changing as a metaphor.",
  ],
  confusables: [
    { slug: "toggle", diff: "A toggle is an on/off component, and morphing is the motion of its shape changing continuously when the state changes. A toggle's handle sliding over is a change of position, not a morph that changes shape." },
    { slug: "hamburger-menu", diff: "A hamburger menu is a component that opens a menu with a three-line icon. The motion of the three lines turning into an X as it opens is a morph." },
  ],
  wrong: [
    { text: "Change the icon to an X", why: "You only get a swap where the icon abruptly changes. To make the shape change continuously, say 'morph'." },
    { text: "An animation for the button changing", slug: "crossfade", why: "It tends to produce a crossfade, where two overlapping icons swap by opacity. When the lines move to become a different shape, that's a morph." },
  ],
  anatomy: {
    markup: [
      "Split the icon into bars (spans or SVG lines) and change each one's transform (translate, rotate) and opacity.",
      "To change shape between SVG paths, interpolate the d value between paths with the same number of points (this dictionary's note).",
    ],
    aria: [
      "Screen readers know only when the name or state changes, not the shape — use aria-expanded (menu), aria-pressed (like, follow), or change the button text.",
      "With the reduce-motion setting on, switch instantly without morphing (this dictionary's note).",
    ],
    keyboard: ["It's a button, so press it with Enter or Space. This dictionary's demo compares morphing with an instant swap under 'How it changes'."],
  },
};

export default term;
