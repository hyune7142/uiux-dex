import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "fade-up",
  tagline: "An entrance that becomes visible from transparent while rising slightly",
  summary:
    "An entrance effect in which an element becomes visible from a transparent state (fade) while moving up slightly from below into place (up). Used when a section scrolls into view or when a list first appears.",
  usage: [
    "Once, when a new section scrolls into view.",
    "When showing list items one after another with a short delay (together with stagger).",
    "Keep the movement small (8–24px), short (200–500ms) and on a decelerating curve (ease-out). The bigger and slower it is, the more it makes people wait.",
    "Shopify Polaris's motion tokens include a keyframe named 'appear-above' (only the name was confirmed, in the token source code).",
  ],
  confusables: [
    { slug: "fade-in", diff: "A fade in changes only opacity, in place. A fade up moves up slightly along with the opacity change." },
    { slug: "slide-up", diff: "A slide up pushes in a long way from off-screen without an opacity change (e.g. a bottom sheet opening)." },
    { slug: "stagger", diff: "Stagger is a way of bringing in several elements one after another with a delay. It is an ordering rule, not an effect name, so it is used together with fade up." },
    { slug: "ease-out", diff: "Ease out is a speed curve that starts fast and stops slowly. Fade up is an effect name and is usually used with an ease-out curve." },
    { slug: "scroll-driven-animation", diff: "Made scroll-driven, instead of playing on time when it becomes visible, it rises only as far as you scroll and sinks back when you scroll up." },
    { slug: "scroll-triggered-animation", diff: "A scroll-triggered animation is a way of deciding 'when to start' (when a point is crossed), and fade up is the shape of the motion that plays at that moment." },
  ],
  wrong: [
    { text: "Make it appear smoothly", why: "With no effect, distance or duration specified, it comes out differently each time. Give the name (fade up) and the numbers." },
    { text: "Add an animation", why: "It tends to get an excessive bounce or spin effect attached. Say which entrance effect on which element." },
  ],
  anatomy: {
    markup: [
      "Animate only opacity and transform: translateY(). Animating top or margin recalculates layout every frame and stutters.",
      "Detect entering the viewport with IntersectionObserver (or CSS scroll-driven animation).",
      "The content must be in the HTML from the start — let the script apply the hidden state so it stays visible even if the script fails.",
    ],
    aria: [
      "No ARIA attributes are needed. With prefers-reduced-motion: reduce, remove the movement or turn it off (WCAG 2.3.3).",
    ],
    keyboard: ["There is no keyboard interaction. Links and buttons must be focusable and pressable even before the entrance finishes."],
  },
};

export default term;
