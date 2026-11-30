import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "pulse",
  tagline: "Opacity slowly rising and falling to signal 'in progress'",
  summary:
    "A motion in which an element's opacity repeatedly lowers slowly and rises again to signal that something is still in progress. Apple's SF Symbols describes Pulse as changing a symbol's opacity over time, and says it can keep playing until a condition is met to signal an ongoing activity. Tailwind CSS's animate-pulse makes an element gently fade out and come back sharp (down to 50% opacity every 2 seconds), and Tailwind notes it's for things like skeleton loaders. Material Design 3's skeleton loaders also show progress of unknown length with a subtle pulsing.",
  table: {
    head: ["Source", "Name", "Look"],
    rows: [
      ["Apple SF Symbols", "Pulse", "Only opacity changes (Breathe also changes size)"],
      ["Tailwind CSS", "animate-pulse", "Opacity 1 → 0.5 → 1, 2 seconds, repeats forever"],
      ["Tailwind CSS", "animate-ping (for comparison)", "Grows and disappears (scale 2, opacity 0) — for things like notification badges"],
    ],
  },
  usage: [
    "'In progress' states of unknown length, like the gray blocks of a skeleton screen or a recording or connecting indicator (Apple, Tailwind, Material Design 3).",
    "Apple's and Tailwind's pulse moves opacity up and down; in Tailwind, the grow-and-disappear look has a different name, ping. Shopify Polaris's motion tokens also include a keyframe named 'pulse' (only the name was confirmed, in the token source code). This dictionary's note: in a prompt, write the look along with the name (opacity 1→0.5→1, etc.).",
    "Nielsen Norman Group: a pulsing skeleton signals that the system is still working, but such animations can be distracting or create accessibility problems.",
    "WCAG 2.2.2: if it starts automatically, keeps moving for more than 5 seconds and is shown alongside other content, there must be a way to pause or hide it (activities where it's essential are exempt).",
  ],
  confusables: [
    { slug: "skeleton", diff: "A skeleton is a gray frame (a component) drawing the shape of the content to be loaded, and a pulse is the 'subtle flicker' motion commonly applied to that frame." },
    { slug: "badge", diff: "A badge is a small marker attached to show a count or status. The effect of a ring spreading out from a badge and disappearing is called ping, not pulse, in Tailwind, which notes it's for things like notification badges." },
  ],
  wrong: [
    { text: "Make the badge blink", why: "You may get a spreading, disappearing ring (ping) or a flash. If only the opacity should rise and fall, describe the look: 'pulse (opacity 1→0.5→1)'." },
    { text: "Add a loading indicator", slug: "spinner", why: "You get a spinning circle (spinner). To make the placeholder frames flicker gently, say 'pulse'." },
  ],
  anatomy: {
    markup: [
      "@keyframes pulse { 50% { opacity: .5 } } + animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite (the values of Tailwind CSS's animate-pulse).",
      "Changing only opacity causes no shift in position.",
    ],
    aria: [
      "The flickering frames are decorative, so aria-hidden. Convey the in-progress meaning with text (role=\"status\", aria-busy) (this dictionary's note).",
      "Tailwind provides motion-safe and motion-reduce variants for the reduce motion setting — apply it only when the setting is off, as in motion-safe:animate-pulse.",
    ],
    keyboard: ["There is no keyboard interaction. This dictionary's demo moves continuously, so it has a 'Pause' button, and it doesn't start on its own under the reduce motion setting."],
  },
  libraryNotes: {
    "swiftui:.symbolEffect(.pulse)": "SF Symbols icons only",
  },
};

export default term;
