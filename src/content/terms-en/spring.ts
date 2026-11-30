import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "spring",
  tagline: "Like a spring, slightly passes the target, comes back and stops",
  summary:
    "A curve that moves like an object hanging on a spring. It passes the target position (overshoot), then comes back as the oscillation dies down and stops. Instead of setting a duration and a curve, you set it with physical values such as 'damping ratio (how quickly it settles) and stiffness (how hard it pulls)'. Apple (SwiftUI) uses two values, 'duration and bounce', and Material Design 3 uses spring tokens made from damping ratio and stiffness (spatial springs for position and size, effects springs for color and opacity). Setting bounce to 0 gives a spring that stops smoothly without overshooting.",
  usage: [
    "When you want a hands-on feel, such as a card or bottom sheet released after dragging, a toggle's thumb, or a button pressed and released. Its strength is that if you grab it again midway, it continues from its current velocity.",
    "Keep the bounce small. A big overshoot looks playful and slow — no bounce to a light bounce for work screens, and strong only for play or celebration screens.",
    "Give bounce only to position and size. If color or opacity overshoots, it looks like flickering (Material 3's effects springs don't overshoot). Under the reduced motion setting, turn off the bounce or switch to a fade.",
  ],
  confusables: [
    { slug: "bounce", diff: "A bounce repeatedly hits the floor (the target) and bounces back up, never going past the target. A spring is an oscillation that passes the target and comes back. 'Boing boing' is a bounce; 'springy, wobbly' is a spring." },
    { slug: "cubic-bezier", diff: "A cubic Bézier is a single curve tied to time, so even with y above 1 it can only imitate one overshoot. A spring can oscillate several times through physical values, and its velocity carries over if grabbed midway — this dictionary's note." },
    { slug: "ease-out", diff: "Ease out is a curve that slowly stops within a set time, so it doesn't pass the target. A spring moves by physical values and can pass the target; with bounce at 0 it becomes similar to ease out." },
    { slug: "inertia", diff: "Inertia glides at its initial velocity and stops through friction; a spring is pulled toward a target value and passes it and comes back. Motion lists Tween, Spring and Inertia side by side." },
    { slug: "follow-through", diff: "Follow-through is the principle that attached parts keep moving a little after the main motion stops, then stop; a spring is a curve sometimes used to create it (this dictionary's note). A List Apart lists overshoot and follow-through side by side." },
    { slug: "exaggeration", diff: "Exaggeration is the principle of making motion bigger than reality, and a spring's overshoot (the amount it goes past) is one knob for it — this dictionary's note." },
  ],
  wrong: [
    { text: "Make it boing", slug: "bounce", why: "You get a bounce that hits the floor and bounces several times. For an oscillation that passes and comes back, say 'spring, light bounce'." },
    { text: "Make it stop smoothly", slug: "ease-out", why: "You get an ease-out curve with no overshoot. If you want the elasticity of something handled by hand, say spring." },
  ],
  anatomy: {
    markup: [
      "CSS and WAAPI: put precomputed spring points into a linear() easing — linear(0, 0.35, 0.9, 1.12, 1.03, 0.99, 1). Values above 1 are the overshoot.",
      "Making cubic-bezier's y value greater than 1 (e.g. cubic-bezier(0.34, 1.56, 0.64, 1)) gives a simple imitation that overshoots once.",
      "Motion that gets interrupted midway, like dragging, needs JavaScript physics (a spring that inherits velocity).",
    ],
    aria: [
      "No ARIA is needed. Overshooting motion can cause dizziness, so turn off the bounce under prefers-reduced-motion (WCAG 2.3.3).",
    ],
    keyboard: ["There is no keyboard interaction. Sheets and menus opened by keyboard can use the same motion, and focus isn't blocked while it moves."],
  },
};

export default term;
