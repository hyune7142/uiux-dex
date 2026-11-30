import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "slider",
  tagline: "An input where you drag a handle along a track to pick a value in a range",
  summary:
    "An input where you pick a value by dragging a handle along a fixed range (minimum to maximum) or moving it with the arrow keys. It's good for quickly setting 'roughly this much' rather than an exact number, and fits best when it shows the changing result right away.",
  usage: [
    "When you drag to set an approximate value, such as volume, brightness or a price range, and see the result immediately.",
    "If an exact number is needed (quantity 3, age 34), a stepper or a number field is better. A slider alone makes it hard to land on an exact value.",
    "Show the current value as a number next to it, and if there's a unit, make it read like '70%' with aria-valuetext.",
  ],
  confusables: [
    { slug: "stepper", diff: "A slider sets an approximate value by dragging along a range, while a stepper changes it exactly by 1 with −/+ buttons." },
    { slug: "progress-bar", diff: "A progress bar looks similar but only shows how far a task has gone, and the user can't move it." },
    { slug: "carousel", diff: "A carousel is a widget for paging through several slides. In practice it's sometimes also called a 'slider', which confuses AI — if it's an input for picking a value, say 'range slider'." },
    { slug: "star-rating", diff: "A star rating is a whole-number score you pick by pressing one of five slots. A slider picks a value from a wide range by dragging a handle." },
    { slug: "range-slider", diff: "A range slider picks a minimum-to-maximum interval with two handles. A slider picks one value with one handle." },
    { slug: "meter", diff: "A meter only shows a value within a range and has no keyboard interaction (APG). A slider is an input whose value you change with a handle." },
    { slug: "splitter", diff: "A splitter also reports its position with aria-valuenow, but that value is the size of the two panes (role=\"separator\", APG). A slider is an input for picking a value." },
  ],
  wrong: [
    { text: "Add a brightness slide", slug: "carousel", why: "'Slide' is easily understood as a carousel that pages through several slides. If it's an input for picking a value, say 'slider (range input)'." },
    { text: "Make a brightness progress bar", slug: "progress-bar", why: "You get a display-only progress bar that can't be dragged to change." },
  ],
  anatomy: {
    markup: ["<input type=\"range\" min max step value> + <label for>. Show the current value next to it with <output>.", "If you build it yourself, put role=\"slider\" and aria-valuemin, aria-valuemax and aria-valuenow on the handle."],
    aria: ["If it needs to be read with a unit or in words, use aria-valuetext (e.g. '70%', 'Medium').", "The handle's outline and the track need at least 3:1 contrast against the background (WCAG 1.4.11)."],
    keyboard: ["←/↓: decrease by one step, →/↑: increase by one step.", "Home/End: minimum and maximum, PageUp/PageDown: a large jump at once (optional)."],
  },
};

export default term;
