import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "slide-in",
  tagline: "An entrance that pushes in from outside on a set side",
  summary:
    "An entrance and exit effect where an element pushes in from outside on a set side (left, right, top, bottom) into place (slide in), and pushes back out the way it came when closed (slide out). Atlassian describes slide as a \"Directional entrance or exit\" (a flag sliding in, a dropdown opening) and says a closed panel should exit in the direction it came in. Nielsen Norman Group explains that an animation sliding in from one direction is effective at quickly drawing the eye to a new element, but if it must not interrupt what the user is doing, a subtler animation with no change of position is better. A slide up, coming up from the bottom, is one direction of this effect.",
  usage: [
    "When elements attached to a screen edge open and close, like a drawer (side), flags and notifications (top, side) and bottom sheets (bottom).",
    "Atlassian: using opacity and movement together (fade + slide) makes spatial relationships clear. Only one or two properties per transition.",
    "Nielsen Norman Group: a menu panel sliding out from the side when the menu button is pressed is common feedback that the action was recognized. In flows with steps, like checkout, a sideways transition shows that you are moving forward or back.",
    "Material Design 3: elements that cross the screen boundary, like navigation drawers and bottom sheets, slide in and out.",
  ],
  confusables: [
    { slug: "slide-up", diff: "A slide up is one direction, coming up from the bottom. Slide in is the general name that doesn't care about direction." },
    { slug: "drawer", diff: "A navigation drawer is a panel that opens from the side (a component), and slide in is the movement of that panel pushing in." },
  ],
  wrong: [
    { text: "Make the notification appear", slug: "fade-in", why: "You get a fade in that appears in place, so you can't see where it came from. Say the direction and call it a 'slide in'." },
    { text: "A window that comes up from the bottom", slug: "bottom-sheet", why: "Instead of a movement, a whole bottom sheet component gets built. If you only want the effect, say 'slide in from the bottom (slide up)'." },
  ],
  anatomy: {
    markup: [
      "Animate only transform: translateX() / translateY() (Atlassian: avoid layout properties like width, height and top).",
      "If the wrapping element has overflow: hidden, it takes on the look of coming in 'from outside the area'.",
    ],
    aria: ["The effect itself has no ARIA. The movement is large, so under the reduced motion setting remove the movement and keep only opacity (this dictionary's note, WCAG 2.3.3)."],
    keyboard: ["There is no key interaction. In this dictionary's demo, picking a 'Direction it comes in from' plays it once right away."],
  },
};

export default term;
