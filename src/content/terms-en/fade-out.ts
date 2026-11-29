import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "fade-out",
  tagline: "An exit where the element turns transparent in place and disappears",
  summary:
    "An exit effect in which an element gradually turns transparent in place and disappears. It is a fade in played in reverse. It keeps things that appeared briefly — toasts, tooltips, overlay dialogs — from switching off abruptly when they leave. Exits look natural when shorter than entrances, with a curve that speeds up as it leaves (the ease-in family).",
  usage: [
    "When a toast, tooltip, popover or the dark backdrop of an overlay dialog closes.",
    "Shorter than the entrance (100–200ms). The user has already moved on to the next thing, so there is no reason to keep it on screen long — Material Design also recommends an accelerating curve and a short duration for exiting elements.",
    "Once it has fully disappeared, actually hide it (display: none, hidden, or removed from the list). An element that is merely transparent must not receive focus or clicks.",
  ],
  confusables: [
    { slug: "fade-in", diff: "A fade in appears from transparent → visible; a fade out disappears from visible → transparent. They move the same property (opacity) in opposite directions." },
    { slug: "crossfade", diff: "In a crossfade, the old item fades out while the new one fades in at the same spot, so it 'changes'. A fade out only makes one item disappear." },
    { slug: "ease-in", diff: "Ease-in is a speed curve that starts slow and speeds up; fade out is the name of a disappearing effect. Exits usually use an ease-in curve together with it." },
  ],
  wrong: [
    { text: "Make it disappear naturally", slug: "slide-up", why: "A slide moving out downward tends to get added. If it turns transparent in place, say 'fade out, no movement'." },
    { text: "Make it change smoothly", slug: "crossfade", why: "You get a crossfade that 'changes' to new content. If one item only leaves, it is a fade out." },
  ],
  anatomy: {
    markup: [
      "Only opacity 1 → 0. Remove the element in the finished promise after WAAPI el.animate([{opacity:1},{opacity:0}], 150).",
      "With CSS only: transition: opacity 150ms ease-in + hidden on transitionend. display does not transition, so use transition-behavior: allow-discrete or @starting-style together.",
    ],
    aria: [
      "While it is turning transparent, screen readers and focus can still reach it. Once it has disappeared, remove it from the accessibility tree too with hidden, inert or removal.",
      "If the closed dialog held focus, return focus to the button that opened it.",
    ],
    keyboard: ["There is no keyboard interaction. Do not let Tab stop on an element that is in the middle of disappearing."],
  },
};

export default term;
