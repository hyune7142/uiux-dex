import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "standard-easing",
  tagline: "The default curve a design system sets for its most common motion",
  summary:
    "Easing that a design system names as 'the curve used most often'. It isn't a CSS keyword, and its value differs by system. Material Design 2 calls it the most common easing — a curve that spends more time decelerating than accelerating, subtly drawing attention to the end of the motion — and uses it for elements that begin and end at rest. Carbon uses it for elements visible on screen from the beginning to the end of the motion (expanding a tile, sorting table rows). For entering and exiting elements, each system has separate curves (Material decelerated and accelerated, Carbon entrance and exit).",
  table: {
    head: ["System", "Name", "CSS value (source)", "Where it's used (summary of source)"],
    rows: [
      ["Material 2", "Standard easing", "cubic-bezier(0.4, 0.0, 0.2, 1)", "Elements that begin and end at rest; the most common easing"],
      ["Material 3", "Standard", "cubic-bezier(0.2, 0.0, 0, 1.0)", "Simple, small or utility-focused transitions (the most common is the Emphasized set)"],
      ["Carbon (productive)", "Standard easing", "cubic-bezier(0.2, 0, 0.38, 0.9)", "Elements visible from start to finish"],
      ["Carbon (expressive)", "Standard easing", "cubic-bezier(0.4, 0.14, 0.3, 1)", "Elements visible from start to finish"],
    ],
  },
  usage: [
    "Elements that only change position or size within the screen — motion that neither enters nor exits, like expanding a card or sorting table rows.",
    "Carbon's exception: an element that leaves the screen but stays nearby to be called back, like a side panel, uses standard easing instead of the exit curve — slowing down as it leaves gives the sense that it is 'resting just outside'.",
    "In its 2025 Expressive update, Material 3 moved to a spring-based 'motion physics system', and wrote that the easing and duration system is still used for transitions but is no longer maintained.",
    "When asking, don't just say 'standard easing' — give the system and the value too. The same name can have different values.",
  ],
  confusables: [
    { slug: "ease-out", diff: "ease-out is a CSS keyword (cubic-bezier(0, 0, 0.58, 1)) whose first control point is (0, 0), so it starts fast right away. The standard easing values above have a first control point x greater than 0, so their start isn't as steep as ease-out — this dictionary's note (read from the control point values). Material 2 describes the standard curve as accelerating quickly, so it doesn't mean 'starts slowly'." },
  ],
  wrong: [
    { text: "Use standard easing", why: "Values differ by system, so there's no telling what you'll get (Material 2, Material 3 and Carbon all differ). Say the system name and the cubic-bezier value together." },
    { text: "Use standard easing when the menu comes in", slug: "ease-out", why: "Material 2 has a separate decelerated curve for entering elements, and Carbon an entrance curve. For entering motion, ask for a curve that starts fast and stops slowly, like ease-out." },
  ],
  anatomy: {
    markup: [
      "CSS: write the value directly, as in transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1), or keep it in a CSS variable.",
      "Android (Material 2): FastOutSlowInInterpolator. Material 3 token: md.sys.motion.easing.standard.",
    ],
    aria: ["The curve itself has no ARIA."],
    keyboard: ["No keyboard interaction. In this dictionary's demo, pick each system's standard easing from a select box and compare only the curves over the same distance and time."],
  },
};

export default term;
