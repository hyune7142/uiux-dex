import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "expand-collapse-animation",
  tagline: "Height changes smoothly as content expands and collapses",
  summary:
    "The motion of size changing smoothly as content opens and closes, as in accordions and show-more sections. Chrome for Developers blog: \"An often requested CSS feature is the ability to animate to height: auto\", and with the interpolate-size property or the calc-size() function you can smoothly move between lengths and intrinsic sizing keywords such as auto. Android Compose: use animateContentSize() when a composable's size changes. Carbon has duration tokens for each expansion size (small expansion moderate-01, expansion moderate-02, large expansion slow-01).",
  usage: [
    "When content grows and shrinks, as in accordions, disclosures and 'show more', so the eye can follow what opened.",
    "Web: set :root { interpolate-size: allow-keywords }, then transition on height: auto — support is still limited (MDN, 2026-11-27). Where it is not supported, use a technique such as grid-template-rows 0fr↔1fr (this dictionary's note).",
    "The larger the expansion, the slightly longer the duration (Carbon tokens).",
    "Under the reduced motion setting, open and close instantly with no size change (this dictionary's note).",
  ],
  confusables: [
    { slug: "accordion", diff: "An accordion is a component whose sections expand when you press their headings; expand/collapse animation is the motion of the height changing as that happens." },
    { slug: "disclosure", diff: "A disclosure is a component that expands one piece of content with one button; expand/collapse animation is the motion of opening and closing it." },
    { slug: "duration", diff: "Duration is how long a motion takes, and Carbon has you pick a different duration token depending on the size of the expansion." },
  ],
  wrong: [
    { text: "Make an accordion", slug: "accordion", why: "You get the component structure, but the motion may be left out or end awkwardly with a max-height hack. If you need motion, also say 'expand/collapse animation (height: auto transition)'." },
  ],
  anatomy: {
    markup: ["CSS: a transition with interpolate-size: allow-keywords or height: calc-size(auto, size) (Chrome for Developers blog). Compose: Modifier.animateContentSize()."],
    aria: ["Announce the open state with aria-expanded, separately from the motion. During the animation the content stays in the same DOM (this dictionary's note)."],
    keyboard: ["Enter and Space open and close it. If pressed again before the motion finishes, it should continue in the opposite direction (this dictionary's note)."],
  },
};

export default term;
