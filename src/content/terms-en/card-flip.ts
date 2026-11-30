import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "card-flip",
  tagline: "Turning a card over to show different content on its back",
  summary:
    "A transition in which a card rotates as if flipping over, changing from the content on its front to the content on its back. Android: the three common animations for showing and hiding a view are reveal, crossfade and card flip, and \"Card flips switch between views of content by showing an animation that emulates a card flipping over.\" Apple UIKit transitionFlipFromLeft: a transition that flips a view around its vertical axis from left to right.",
  usage: [
    "When moving between the information on the two sides, front and back, in the same spot (e.g. showing the meaning on a word card).",
    "On the web, it's built by stacking the front and back with rotateY(180deg) and backface-visibility: hidden (this dictionary's note).",
    "If the back is long, expanding or a new screen is better than flipping. Under the reduced motion setting, switch to a crossfade (this dictionary's note).",
  ],
  confusables: [
    { slug: "layout-animation", diff: "The FLIP technique (layout animation) is an acronym of First, Last, Invert, Play, a technique for moving an element whose position changed from its old spot to its new one. A card flip is an effect that rotates a card in 3D to show its back — only the name is the same." },
    { slug: "crossfade", diff: "A crossfade is a transition in which one content disappears while another appears over it (a dissolve), and a card flip rotates the card to its back. Android covers the two side by side in the same article." },
  ],
  wrong: [
    { text: "Add a flip animation to the card", slug: "layout-animation", why: "It can be understood as FLIP (the position-moving technique). If it's about showing the back, say 'card flip (rotateY)'." },
  ],
  anatomy: {
    markup: ["perspective on the outer frame, and transform-style: preserve-3d and rotateY on the inner one. backface-visibility: hidden on each of the front and back (this dictionary's note)."],
    aria: ["Let screen readers read the back's content too — hide the side that isn't visible with aria-hidden or inert (this dictionary's note)."],
    keyboard: ["Flip with Enter or Space. Keep focus on the card (button) (this dictionary's note)."],
  },
  sourceTitles: {
    "https://developer.apple.com/documentation/uikit/uiview/animationoptions/transitionflipfromleft": "Apple Developer — transitionFlipFromLeft (UIView animation option)",
  },
};

export default term;
