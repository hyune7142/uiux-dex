import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "view-transition",
  tagline: "The browser snapshots before and after and bridges the two",
  summary:
    "A transition between two states of a screen, made with the web browser's View Transition API. MDN describes it as a way to connect, with animation, both changes between DOM states in a single-page app and navigations between documents in a multi-page app. The browser captures the old and new states, changes the DOM while rendering is paused, and then connects the two with CSS animations (Chrome for Developers). If you specify nothing, the old one crossfades with opacity 1→0 and the new one with 0→1 (MDN), and if you give an element a view-transition-name, that element moves between its two positions, making a shared element transition.",
  usage: [
    "Changing state in a single-page app: document.startViewTransition(() => change the DOM). In a multi-page app it happens on same-origin navigations when both pages opt in with CSS (Chrome for Developers).",
    "Uses given by Chrome for Developers: a small photo in a list continuing into the large photo in the detail, a navigation bar that stays in place as you change pages, grid items that move position as you filter.",
    "Support: MDN's document.startViewTransition() page marks it 'Baseline 2025', meaning it works on the latest devices and browsers since October 2025 (checked 2026-11-25). For older browsers, as in the Chrome for Developers example, just change the DOM if the function doesn't exist.",
  ],
  confusables: [
    { slug: "shared-element-transition", diff: "View transition is the name of a browser API (a tool), and a shared element transition is one effect you can make with that tool — give an element a view-transition-name and that element moves." },
    { slug: "crossfade", diff: "Crossfade is the name of an effect, and a view transition shows that crossfade by default if you specify nothing (MDN)." },
    { slug: "layout-animation", diff: "A layout animation (FLIP) is a technique where a script measures the before and after positions and moves things with transform; a view transition is an API where the browser captures the before and after screens and connects them. The Motion docs compare the two." },
  ],
  wrong: [
    { text: "Shared element transition when the screen changes", slug: "shared-element-transition", why: "It makes you think only of one effect, a specific element moving. To connect the whole state change with the browser API, say 'View Transition API'." },
    { text: "Make it transition smoothly", slug: "crossfade", why: "You tend to get a hand-built opacity transition. To use the browser feature, say 'View Transition API (document.startViewTransition)'." },
  ],
  anatomy: {
    markup: [
      "if (!document.startViewTransition) { update(); return; } document.startViewTransition(() => update()); (the fallback in the Chrome for Developers example)",
      "Element to move: view-transition-name: card-1 — make sure names don't repeat within one state.",
      "Duration and curve: the animation property of ::view-transition-group(name), ::view-transition-old(name) and ::view-transition-new(name).",
    ],
    aria: [
      "MDN notes that when building this by hand without the API, having the old and new content in the DOM at the same time can cause problems such as losing your reading position, confusing focus, and live announcements sounding strange. This dictionary's note: after the change, don't leave focus on an element that has disappeared.",
      "Under prefers-reduced-motion: reduce, turn off the animation of ::view-transition-group(*) and the like (this dictionary's note).",
    ],
    keyboard: ["There is no keyboard interaction. This dictionary's demo changes the state with 'List' and 'Grid' buttons (Enter or Space), and states on screen that it changes instantly in browsers without support."],
  },
};

export default term;
