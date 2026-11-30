import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "spin",
  tagline: "Keeps turning at a steady speed to signal 'in progress'",
  summary:
    "An element turning continuously in place. Apple's SF Symbols Rotate turns a symbol to use as a visual indicator or to imitate the movement of a real object, and explains that when a task is in progress, the turning confirms that it's working (sometimes only part of it turns, like a fan's blades). Tailwind CSS's animate-spin applies a constant-speed (linear) rotation to elements such as loading indicators (one turn per second, repeating forever). This entry names the movement; the 'in progress' component that spins like this is a spinner.",
  usage: [
    "A 'Processing…' icon inside a button, a refresh icon, a loading indicator (Tailwind's example: a spinning icon inside a disabled button with the text 'Processing…').",
    "The curve is linear — Fluent 2 says to use linear only where a constant speed is needed, such as rotation.",
    "Use it for waits of unknown length. Nielsen Norman Group says a spinning indicator (spinner) doesn't tell you how long you'll wait, so it suits waits of roughly 2–10 seconds.",
  ],
  confusables: [
    { slug: "spinner", diff: "A spinner is a component that signals 'in progress' (a spinning circle + a status text), while spin is the turning movement itself. Spin is also used outside spinners, like a refresh icon turning once." },
  ],
  wrong: [
    { text: "Add loading", slug: "spinner", why: "You get a whole big spinner component in the middle of the screen. To turn only the icon inside the button, say 'icon spin (linear rotation)'." },
    { text: "Make the icon turn smoothly", slug: "ease-in-out", why: "With ease-in-out it slows down and speeds up on every turn and looks choppy. Continuous turning is linear." },
  ],
  anatomy: {
    markup: [
      "@keyframes spin { to { transform: rotate(360deg) } } + animation: spin 1s linear infinite (the values of Tailwind CSS's animate-spin).",
      "MDN: the rotate property lets you set rotation separately from transform (e.g. rotate: 0.25turn) — no need to remember the order of transform functions.",
    ],
    aria: [
      "Mark the spinning icon aria-hidden. Convey that it's in progress in text (role=\"status\") (this dictionary's note).",
      "As in Tailwind's example, use motion-safe:animate-spin so it spins only when the reduced motion setting isn't on. If it starts automatically and keeps spinning for more than 5 seconds, also check WCAG 2.2.2 (Pause, Stop, Hide) — its note says an animation can count as essential when, as in a preloading phase, no one can interact in the meantime and people could think it had frozen if no progress were shown.",
    ],
    keyboard: ["There are no key controls. This dictionary's demo keeps moving, so it has a 'Pause' button, and it doesn't start automatically under the reduced motion setting."],
  },
  libraryNotes: {
    "swiftui:.symbolEffect(.rotate)": "iOS 18+, SF Symbols icons only",
  },
};

export default term;
