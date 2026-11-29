import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "ease-in",
  tagline: "A speed curve that starts slow and keeps speeding up until it ends",
  summary:
    "A speed curve (easing) where motion starts slowly, gets faster and faster, and ends at its fastest moment. The CSS keyword ease-in is cubic-bezier(0.42, 0, 1, 1). The 'in' in the name does not mean 'coming in' but 'smoothing the start (in)', so it suits exits that leave the screen rather than entrances.",
  usage: [
    "Exits that disappear off the screen — a deleted card leaving, a panel closing.",
    "Used on an entering element, the start feels sluggish. For entrances and press feedback, use ease out.",
    "Carbon uses exit easing when removing elements from the screen (closing a modal or toast) — it speeds up as it leaves, implying the departure is permanent. Productive cubic-bezier(0.2, 0, 1, 0.9), expressive cubic-bezier(0.4, 0.14, 1, 1).",
    "To smooth both ends, use ease in out (ease-in-out).",
  ],
  confusables: [
    { slug: "ease-out", diff: "Ease out starts fast and stops slowly (for entrances). Ease in starts slowly and ends fast (for exits)." },
    { slug: "ease-in-out", diff: "Ease in out slows down again at the end and stops smoothly. Ease in ends abruptly while still fast." },
    { slug: "fade-in", diff: "Fade in is the name of an effect describing 'what' moves (appearing through opacity); ease in is a curve describing 'at what speed'. They are confused because both names contain 'in'." },
    { slug: "fade-out", diff: "Fade out is the name of an effect that disappears; ease in is the speed curve often used for it (leaving while speeding up)." },
  ],
  wrong: [
    { text: "Use ease-in when the card comes in", slug: "ease-out", why: "The start is sluggish and it stops abruptly at the end, which feels awkward. Ease-out is natural for incoming motion." },
    { text: "Make it leave smoothly like a fade in", slug: "fade-in", why: "An appearing effect may be added. To describe a speed curve for leaving, say 'make it leave with ease in'." },
  ],
  anatomy: {
    markup: [
      "CSS: transition-timing-function: ease-in or cubic-bezier(0.42, 0, 1, 1). For a stronger version, a value like cubic-bezier(0.55, 0, 1, 0.45).",
      "JavaScript: element.animate(frames, { easing: \"ease-in\" }).",
    ],
    aria: [
      "The curve itself has no ARIA. Under a reduced-motion setting (prefers-reduced-motion: reduce), remove the movement or shorten it (WCAG 2.3.3).",
      "If the disappearing element had focus, move focus to the next element.",
    ],
    keyboard: ["No key interaction. Make sure an exiting element does not receive focus or clicks until it finishes."],
  },
};

export default term;
