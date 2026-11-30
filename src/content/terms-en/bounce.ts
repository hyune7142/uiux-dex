import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "bounce",
  tagline: "Hits the floor like a ball and bounces a few times before stopping",
  summary:
    "A curve in which a dropped ball hits the floor (the target) and bounces up a few times, lower each time, before stopping. Repeating 'touch and lift off' without going past the target is what makes it different from a spring (which overshoots the target and comes back). The common easeOutBounce is a name from Robert Penner's collection of easing functions. Because it is a repeated jiggle it draws the eye strongly, so in real interfaces it is used very briefly and rarely.",
  usage: [
    "When 'hitting the floor' carries meaning, such as a falling object, a product icon dropped into the cart, or a celebration mark.",
    "Usually not used for ordinary UI transitions (opening windows, menus) — people end up waiting until it finishes bouncing, and it looks frivolous. For a good feel, a spring is better.",
    "2–3 bounces, within 300–600ms. Don't loop it, and under the reduced motion setting put it in place immediately.",
    "A different shape with the same name: Apple SF Symbols' Bounce is an effect that briefly scales a symbol elastically (up or down) and returns it to its initial state; by default it plays once and is used to indicate that an action happened or needs to happen. Shopify Polaris's motion tokens also include a keyframe named 'bounce' (only the name was confirmed, in the token source code).",
  ],
  confusables: [
    { slug: "spring", diff: "A spring overshoots the target and wobbles back, while a bounce hits the floor and bounces up without going past the target." },
    { slug: "ease-out", diff: "Ease out stops smoothly in one go. A bounce bounces up a few times before stopping — names like 'ease-out-bounce' make it easy to mistake them for the same kind." },
    { slug: "overscroll-bounce", diff: "Overscroll bounce is a scrolling response that springs back when you pull past the end of the scroll, while a bounce is a speed curve that bounces on reaching the target — only the name is the same." },
    { slug: "shake", diff: "A shake is a side-to-side trembling movement in place (for error alerts and the like), while a bounce is a curve that bounces up and down before stopping." },
    { slug: "squash-and-stretch", diff: "Squash and stretch is the principle of a shape (its width-to-height ratio) squashing and stretching, while a bounce is a speed curve over time. Used together on a bouncing ball, it flattens when it hits the floor — this dictionary's note." },
  ],
  wrong: [
    { text: "Make it move with some elasticity", slug: "spring", why: "You get a spring that overshoots the target and comes back. If it should hit the floor and bounce, say 'bounce'." },
    { text: "Make the icon shake", slug: "shake", why: "You get a side-to-side 'shake'. It's a different effect, used for showing errors." },
  ],
  anatomy: {
    markup: [
      "CSS and WAAPI: put the points of a bouncing curve into a linear() easing (the values repeatedly touch 1 and come back down, within 0–1).",
      "You can also write out with @keyframes the moments it touches the floor (transform: translateY(0)) and the heights it bounces to.",
    ],
    aria: [
      "No ARIA is needed. Repeated jiggling can cause dizziness, so turn it off under prefers-reduced-motion (WCAG 2.3.3).",
      "If it keeps bouncing for more than 5 seconds, a way to stop it is required (WCAG 2.2.2).",
    ],
    keyboard: ["There is no keyboard interaction."],
  },
  libraryNotes: {
    "swiftui:Animation.bouncy": "A spring that overshoots the target and comes back, not a bounce curve that bounces off the floor",
    "swiftui:.symbolEffect(.bounce)": "SF Symbols icons only — an effect where the size briefly bounces",
  },
};

export default term;
