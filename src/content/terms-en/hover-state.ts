import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "hover-state",
  tagline: "How it changes when you place the mouse pointer over it",
  summary:
    "The state shown when you place the mouse pointer over a pressable element. Material 3: \"A hover state communicates when a user has placed a cursor above an interactive element.\" Nielsen Norman Group says it's meant to indicate that the button can be pressed, and writes that it isn't visible to people who don't use a mouse (for example, on mobile). MDN's :hover matches when you interact with an element using a pointing device, and is problematic on touchscreens — depending on the browser, it may never match, match only briefly, or keep matching after you lift your finger until you touch another element.",
  usage: [
    "A common look is a slightly darker background than the default state and the cursor changing from an arrow to a pointing hand (Nielsen Norman Group).",
    "Nielsen Norman Group: to prevent unwanted color changes as the mouse moves across the screen, add a slight delay of around 150–200ms. Material 3: hover states appear and disappear with a low-emphasis fade.",
    "Hover happens on only one element at a time — wherever the cursor is (Material 3).",
    "MDN: make sure content is reachable on devices with no or limited hover. Don't put important information or features only on hover (this dictionary's note).",
  ],
  confusables: [
    { slug: "interaction-states", diff: "Interaction states are the whole set — default, hover, focus, pressed, disabled and so on — and the hover state is the one for when the pointer is over the element." },
    { slug: "hover-card", diff: "A hover card is a preview card (a component) that appears when you place the pointer over a link. The hover state is the element under the pointer changing its own look." },
    { slug: "focus-visible", diff: "Focus visible is the outline that shows where keyboard focus is. Hover is the mouse pointer's position, so it doesn't happen with the keyboard — Nielsen Norman Group says to show focus with a border or outline, not just a color change." },
    { slug: "pressed-state", diff: "The pressed state is the response at the moment of actually pressing, and hover is just the pointer resting on it before pressing. Material 3 writes that the two can overlap." },
    { slug: "visited-link", diff: "A visited link is the color of a link you've already been to, and hover is how it looks with the pointer on it now. MDN says to write the CSS in :link → :visited → :hover → :active order (LVHA)." },
    { slug: "anticipation", diff: "Anticipation is an animation principle that shows ahead of a movement what's about to happen. IxDF gives a button moving on hover to show it can be pressed as a typical use." },
  ],
  wrong: [
    { text: "Make something that pops up when you mouse over", slug: "hover-card", why: "A new box pops up, like a preview card or a tooltip. If only the element's own look changes, say 'hover state (hover effect)'." },
    { text: "Show the description on hover", slug: "tooltip", why: "You get a tooltip, but phones have no hover, so it's never seen (Nielsen Norman Group, MDN). Keep essential descriptions always visible." },
  ],
  anatomy: {
    markup: [
      "CSS :hover. You can put it inside @media (hover: hover) so the color doesn't stick on touch devices (this dictionary's note).",
      "Link style order is :link → :visited → :hover → :active (MDN's LVHA order) — rules written later override earlier ones.",
    ],
    aria: ["Hover isn't announced with ARIA. If some content is shown only on hover, make it visible on focus too and readable by screen readers (this dictionary's note)."],
    keyboard: ["Keyboards have no hover. The same element shows a focus indicator when it receives Tab focus."],
  },
};

export default term;
