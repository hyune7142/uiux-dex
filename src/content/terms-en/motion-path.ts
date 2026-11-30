import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "motion-path",
  tagline: "Sets the route (straight or curved) an element moves along",
  summary:
    "The route an element travels from its starting position to its ending position. MDN: the CSS motion path module lets you animate any graphical object along a custom path. The W3C spec explains that transform alone allowed only simple ways — \"moving a box in a straight line from its starting position to its ending position\" — and extends this by defining the route with offset-path and the position on it with offset-distance (rotating along the route's direction if needed). Nielsen Norman Group says to define the movement path along with the start and end positions when moving objects on screen, and writes that an arc path often looks more natural than a diagonal straight line.",
  usage: [
    "Movement that links two distant points on the screen, like a marker flying to the cart — Nielsen Norman Group's example (Seamless) draws an arc, but it also notes that this exaggerated movement across the screen easily becomes annoying when repeated.",
    "Decide the shape of the route (where it goes) and the easing (how fast it goes) separately — even on the same arc, a different easing changes where it speeds up and slows down (this dictionary's note).",
    "Support: MDN's offset-path page marks it \"Baseline Widely available\", usable across browsers since March 2022, but notes that some features may have varying support (checked 2026-11-25).",
    "It's the same idea as \"arcs\" in Disney's 12 principles of animation — IxDF: most objects in the real world move along slightly curved paths, so use arcs instead of straight lines as animation paths. Smashing Magazine: machines (cars, trains) tend to move in straight lines and living things (people, animals) along curved paths, so choose based on what you're imitating.",
  ],
  confusables: [
    { slug: "ease-in-out", diff: "Ease-in-out is speed over time (easing), while a motion path is the shape of the route through space. The two are used together — the route with offset-path, the speed with animation-timing-function." },
  ],
  wrong: [
    { text: "Make it fly to the cart", why: "You're likely to get a transform that moves it in a diagonal straight line. To travel along a curve, say 'motion path that draws an arc (offset-path)'." },
    { text: "Make it move along a smooth curve", slug: "ease-in-out", why: "Only the speed curve (easing) changes, not the route, so it still goes in a straight line. Name the shape of the route with 'motion path'." },
  ],
  anatomy: {
    markup: [
      "offset-path: path('M 0 100 Q 120 0 240 100') — the route. Animate offset-distance: 0% → 100% — the position on the route.",
      "offset-rotate turns the element along the route, and offset-anchor sets which point of the element is aligned to the route (MDN, W3C).",
    ],
    aria: ["Decorative motion needs no ARIA. Announce the result (added, the count) in text or with role=\"status\" (this dictionary's note). Respect the reduced motion setting (WCAG 2.3.3)."],
    keyboard: ["There are no key controls. In this dictionary's demo, choosing a route (arc, straight, S-curve) and an easing from the select boxes plays it once right away."],
  },
};

export default term;
