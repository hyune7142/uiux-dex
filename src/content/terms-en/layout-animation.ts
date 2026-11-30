import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "layout-animation",
  tagline: "Sliding an element whose layout changed from its old spot to its new one",
  summary:
    "A technique that, when an element's position or size changes through sorting, filtering or adding, shows it moving from the old spot to the new one instead of jumping. GSAP Flip: record the element's current position, size and rotation, make whatever changes you want, cover the difference so it looks like it never moved, and finally animate away that difference (First, Last, Invert, Play). Motion: just add the layout prop and layout changes caused by rendering are animated automatically, and all layout animations are done with CSS transform.",
  usage: [
    "So people can follow where items went when a list is sorted or filtered.",
    "Since only transform moves, it's lighter than animating width or top directly (Motion: performed with transform).",
    "Connecting the same element across two screens is called something else: a shared element transition (Motion's layoutId, 'Shared layout animations').",
    "Under the reduced motion setting, put it in the new spot immediately (this dictionary's note).",
  ],
  confusables: [
    { slug: "card-flip", diff: "A card flip is an effect that rotates a card in 3D to show its back. FLIP is an acronym of First, Last, Invert, Play, a technique that moves an element whose layout changed from its old spot to its new one — only the name is the same." },
    { slug: "shared-element-transition", diff: "A shared element transition connects the same element across two screens (states). A layout animation moves an element that changed position within one screen. Motion handles shared elements separately with layoutId." },
    { slug: "view-transition", diff: "A view transition is a browser API that captures the before and after screens and connects them, while layout animation (FLIP) is a technique where a script measures positions and moves things with transform. The Motion docs compare the two." },
  ],
  wrong: [
    { text: "Make the cards flip when sorting", slug: "card-flip", why: "You get cards turning over in 3D. For moving positions, say 'FLIP technique (layout animation)' and leave out 'flip over'." },
  ],
  anatomy: {
    markup: ["Measure the position before the change (First), measure it after the change (Last), move it back by the difference with transform (Invert), then animate to 0 (Play) — this dictionary's paraphrase of the GSAP Flip description."],
    aria: ["When the order changes, also announce the result to screen readers ('Sorted by price, low to high') (this dictionary's note)."],
    keyboard: ["Move the same DOM element so the item that had focus doesn't lose it even when its position changes (this dictionary's note)."],
  },
};

export default term;
