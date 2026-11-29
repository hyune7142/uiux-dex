import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "scale-in",
  tagline: "Appears by growing from slightly smaller (or larger) to full size",
  summary:
    "An enter/exit effect where an element appears by going from slightly smaller (or larger) than its full size to full size (scale in), and disappears by shrinking slightly (scale out). Atlassian describes scale as \"Growing emphasis or shrinking dismissal\" and uses keyframes of 95→100% when modals and spotlights enter and 100→95% when they leave. Material Design 2's 'Fade' pattern has dialogs, menus and snackbars grow from 80% to 100% together with a fade when they enter, and only fade when they leave. It notes that starting at 80% rather than 0% keeps the transition from drawing too much attention.",
  table: {
    head: ["Source", "Entering", "Exiting"],
    rows: [
      ["Atlassian", "95% → 100% (modals, spotlights)", "100% → 95%"],
      ["Material Design 2 (Fade)", "Opacity + 80% → 100%", "Opacity only"],
      ["Material Design 3", "iOS: enters by growing evenly. Android: expands along the x and y axes (avoids scale and z-axis movement, which imply a change in elevation (depth))", "iOS: fade out"],
      ["web.dev (Paul Lewis, 2014)", "115% → 100% — a slight \"drop on\" feel onto the screen, 0.3s", "Same curve, 0.1s"],
    ],
  },
  usage: [
    "Elements that appear within the screen's bounds, such as centered modals, dialogs, menus and popovers (Material Design 2, Atlassian).",
    "Atlassian: use ease-in-out for elements that change in place (moving, resizing).",
    "Nielsen Norman Group explains that zoom-in and zoom-out animations can show whether you are going deeper into or coming back up an information hierarchy (years, months and days in the iOS Photos app).",
    "MDN notes that animations that enlarge or move large objects can cause discomfort for people with vestibular disorders — under the reduced motion setting, use opacity only with no size change.",
    "Cloudscape: scaling content into view draws attention to the item in motion — modals appear while scaling up.",
  ],
  confusables: [
    { slug: "modal", diff: "A modal is a window (component) that blocks what is behind it; scale-in is the motion of that window growing as it appears. Atlassian and Material Design 2 use it for modal and dialog entrances." },
    { slug: "popover", diff: "A popover is a small window that appears next to the element you pressed. When opening it with a scale-in, make it grow from the side of the pressed element rather than from the center of the screen (transform-origin — this dictionary's note)." },
    { slug: "fade-in", diff: "A fade-in changes only opacity in place. A scale-in also changes size (usually together with opacity)." },
  ],
  wrong: [
    { text: "Make the window pop out", slug: "spring", why: "You easily get a bounce that overshoots the target and comes back. If it quietly grows from a small size to full size, it is a 'scale-in'." },
    { text: "Make it come out zooming in", why: "You easily get an excessive zoom from 0%. State the starting size (95%, 80%) as a number." },
  ],
  anatomy: {
    markup: [
      "Animate only opacity and transform: scale() (animating width or height recalculates layout every frame — Atlassian).",
      "The point it grows from is transform-origin — for popovers and menus, the side of the pressed element (this dictionary's note).",
    ],
    aria: ["The effect itself has no ARIA. For a window, apply role=\"dialog\" and move focus when the animation starts (Atlassian: focus and announcements at the start of the animation)."],
    keyboard: ["There is no keyboard interaction. This dictionary's demo lets you pick the 'starting size' from each source's value (95%, 80%, 115%), 0% for comparison, and the exit (100→95%)."],
  },
};

export default term;
