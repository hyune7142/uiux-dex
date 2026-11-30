import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "inertia",
  tagline: "Glides at the speed of release, then slowly comes to a stop",
  summary:
    "Movement that carries on with the velocity it had at the moment of release, then gradually slows and stops. Android: fling-based animation uses a friction force proportional to the object's velocity, and starts with an initial momentum (usually received from the gesture velocity) that gradually slows down. Motion: \"Inertia animations decelerate a value based on its initial velocity, usually used to implement inertial scrolling.\" GSAP InertiaPlugin: honors the initial velocity and lets any property glide smoothly to a stop.",
  usage: [
    "When it should carry on the finger's movement, as with cards, maps or horizontal lists you drag and throw.",
    "Motion uses inertia for the movement after a drag is released (dragTransition).",
    "It differs from a spring (pulled toward a target) in that there's no target — the velocity decides where it stops (this dictionary's note).",
  ],
  confusables: [
    { slug: "spring", diff: "A spring is pulled toward a target value, overshooting and coming back, while inertia glides with its initial velocity and stops through friction. Motion lists Tween, Spring and Inertia side by side." },
  ],
  wrong: [
    { text: "Make it move like a spring when released", slug: "spring", why: "You get a spring that's pulled to a set position and wobbles. To make it glide at the velocity it was thrown, say 'inertia (fling)'." },
  ],
  anatomy: {
    markup: ["Measure the velocity when the drag is released, multiply the velocity by a deceleration ratio every frame, and stop when it's close to 0 (this dictionary's note). Libraries: Motion type: \"inertia\", GSAP InertiaPlugin, Android FlingAnimation."],
    aria: ["The movement itself needs no ARIA. If the resulting position changes, announce it in text when needed (this dictionary's note)."],
    keyboard: ["Keyboards can't throw — let arrow keys and previous/next buttons reach the same result (this dictionary's note)."],
  },
};

export default term;
