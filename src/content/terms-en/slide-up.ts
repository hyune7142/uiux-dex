import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "slide-up",
  tagline: "An entrance that pushes up from off-screen with no opacity change",
  summary: "An entrance effect in which an element pushes up from below, outside the screen (or area), into place. Opacity stays the same and the distance traveled is large, so it shows 'where it came from'.",
  usage: [
    "When a bottom sheet or bottom panel opens — since it came from below, it tells people they can drag it down to close it.",
    "When closing, it goes the other way, down (slide down).",
    "The movement is large, so under a reduced-motion setting remove the movement and have it appear immediately.",
  ],
  confusables: [
    { slug: "slide-in", diff: "Slide in is the general name regardless of direction. Slide up is the one direction among them that comes up from below." },
    { slug: "fade-up", diff: "A slide up pushes in a long way from off-screen with opacity unchanged; a fade up rises only slightly while its opacity changes." },
    { slug: "fade-in", diff: "A slide up changes position; a fade in changes only opacity, in place." },
    { slug: "bottom-sheet", diff: "Slide up is the name of a motion; bottom sheet is the name of the UI component that opens with that motion." },
  ],
  wrong: [
    { text: "Make a panel that comes up from the bottom", slug: "bottom-sheet", why: "Instead of a motion, a whole bottom sheet component gets built. If you only want the effect on an existing panel, say 'slide-up transition'." },
    { text: "Make it appear smoothly upward", slug: "fade-up", why: "You easily get a fade up that rises slightly while going from faint to clear." },
  ],
  anatomy: {
    markup: ["Animate only transform: translateY() (animating top or bottom stutters).", "If the element wrapping the overflow has overflow: hidden, it looks like it rises from 'below the area'."],
    aria: ["No ARIA attributes are needed. With prefers-reduced-motion: reduce, remove the movement (WCAG 2.3.3)."],
    keyboard: ["There is no keyboard interaction. Buttons inside must be focusable even while it's moving."],
  },
};

export default term;
