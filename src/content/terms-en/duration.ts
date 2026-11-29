import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "duration",
  tagline: "How long a motion takes from start to finish",
  summary:
    "How long a single motion takes from start to finish (Atlassian: \"how long a motion event takes from start to finish\"). Together with easing (how speed changes over time) it sets the speed of a motion (Material 2). Nielsen Norman Group says that too fast is hard to perceive or dizzying, and too slow gets in the way and feels like waiting, and that durations that are too long are far more common than ones that are too short. Recommended values differ by source (table below).",
  table: {
    head: ["Source", "Recommended values (as in the source)"],
    rows: [
      ["Nielsen Norman Group", "Mostly 100–500ms. About 100ms for simple feedback such as checkboxes and toggles, 200–300ms for large screen changes such as modals, from 500ms it starts to drag — usually 100–400ms (400ms is very slow)"],
      ["Atlassian", "Interactions (hover, press) 50–150ms, transitions (enter, exit, move) 150–400ms. Under 150ms for motions seen dozens of times a day"],
      ["Carbon", "Tokens 70, 110, 150, 240, 400, 700ms (buttons and toggles 70ms to background dimming 700ms). Checklist: micro-interactions 90–120ms"],
      ["Material 3", "short 50–200ms, medium 250–400ms, long 450–600ms, extra long 700–1000ms (rare; ambient transitions without user input)"],
      ["Fluent 2", "No numbers: longer for larger elements, and do not make people wait"],
    ],
  },
  usage: [
    "Match it to size and distance — the larger the element and the farther it travels, the longer (Nielsen Norman Group, Carbon, Fluent 2, Atlassian, Material 2).",
    "The more often a motion is seen, the shorter (Nielsen Norman Group, Atlassian). Many sources make exits shorter than entrances — see the asymmetric animation timing entry.",
    "When handing off to developers, write it in milliseconds, not frames (Nielsen Norman Group: \"durations (in milliseconds, not frames)\").",
    "'Timing' in Disney's 12 principles of animation is a broader idea than duration — Smashing Magazine: in animation, timing is the number of drawings (frames) for an action, that is, the speed of the action, and it conveys qualities such as weight and size as well as mood and personality. IxDF's UI example: matching the speed of a file upload animation to the file size so people can estimate how long it will take.",
  ],
  confusables: [
    { slug: "doherty-threshold", diff: "The Doherty threshold is a time benchmark for how long the system takes to respond after the user acts; duration is how long the single motion that comes out as the response plays." },
    { slug: "asymmetric-timing", diff: "Duration is the length of a single motion; asymmetric animation timing is giving the same element different lengths (and curves) for entering and exiting." },
    { slug: "productive-expressive-motion", diff: "Productive / expressive motion is a system for choosing the character of motion, and duration is one value within it. Carbon says productive motion is much faster than expressive motion." },
    { slug: "expand-collapse-animation", diff: "Expand / collapse animation is an example where Carbon uses a different duration token for each expansion size (small expansion, expansion, large expansion)." },
  ],
  wrong: [
    { text: "Make it open slowly", slug: "ease-in-out", why: "It's unclear whether you mean the curve (slow start) or the time (long). Give the time as a number, such as '300ms', and state the curve separately." },
    { text: "Make the response fast", slug: "doherty-threshold", why: "It may be read as server response speed. To shorten the motion, state the duration, such as 'animation 150ms'." },
  ],
  anatomy: {
    markup: [
      "CSS: transition-duration and animation-duration — in seconds (s) or milliseconds (ms), default 0s (web.dev).",
      "JavaScript: element.animate(frames, { duration: 300 }) — the number is in milliseconds.",
    ],
    aria: [
      "Time itself has no ARIA. Atlassian turns motion off and changes instantly under the reduced motion setting (\"motion is off and instant\").",
      "Atlassian: move focus and make screen reader announcements when the motion starts, not after it ends. Do not hide errors, confirmations or focus indicators behind a slow entrance.",
    ],
    keyboard: ["There is no keyboard interaction. In this dictionary's demo, choosing 100–1000ms in a select box replays the motion with only the time changed, over the same distance and with the same curve (ease-out)."],
  },
};

export default term;
