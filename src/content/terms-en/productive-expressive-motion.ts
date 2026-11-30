import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "productive-expressive-motion",
  tagline: "Calm motion that helps people work, and noticeable motion that expresses",
  summary:
    "A scheme for choosing between two characters of motion. Carbon has two styles — productive motion creates efficiency and responsiveness and stays out of the way, used when users are focused on a task (button states, dropdowns, show more, data tables). Expressive motion is enthusiastic, highly visible movement, used for important moments such as opening a new page, pressing a primary button or system alerts. Material 3's motion physics system has two 'motion schemes', expressive and standard. Which one to treat as the default differs by system (table below).",
  table: {
    head: ["System", "Calm side", "Expressive side", "Recommended default (source)"],
    rows: [
      ["Carbon", "productive", "expressive", "Productive. Expressive only occasionally, for important moments"],
      ["Material 3", "standard (little bounce)", "expressive (overshoots the end value and bounces)", "Expressive for most situations. Standard for utilitarian products"],
    ],
  },
  usage: [
    "Carbon: productive motion is much faster than expressive motion. The curves are separate too — standard easing is cubic-bezier(0.2, 0, 0.38, 0.9) for productive and cubic-bezier(0.4, 0.14, 0.3, 1) for expressive.",
    "Atlassian: keep motion seen dozens of times a day calm, under 150ms; moments seen once a session leave room for expression. Save expressive, characterful motion for brand moments like onboarding, and keep everyday UI motion efficient.",
    "Atlassian's bold and practical are names of curves, separate from these two branches — the practical curve gives \"natural deceleration without the dramatic character of bold curves\", and bold curves are also used for Dropdown and Flag entrances (easing.out.bold) and Modal entrances (easing.inout.bold). A bold curve does not mean 'for brand moments'.",
    "Carbon and Material 3 have opposite defaults. Decide which system you follow first, then say so.",
  ],
  confusables: [
    { slug: "duration", diff: "Duration is the length (ms) of a single motion; productive and expressive motion is a choice of 'character' that sets time, curve and size together. In Carbon, the style changes the time too (productive is much faster)." },
    { slug: "animation-principles", diff: "The 12 principles of animation are a vocabulary of motion from cartoon animation; productive and expressive motion is a design system's scheme for choosing the character of motion. Principles like exaggeration and squash and stretch are mostly used on the expressive side — this dictionary's note." },
    { slug: "exaggeration", diff: "Exaggeration is the principle of making motion bigger than reality — a handle for increasing size and strength within expressive motion. Productive motion hardly uses it — this dictionary's note." },
  ],
  wrong: [
    { text: "Make everything flashy (expressive)", why: "Carbon says to use expressive motion only occasionally, for important moments. If even frequently seen motion is long and noticeable, it gets in the way of work." },
    { text: "Use the expressive scheme", why: "It's unclear whether you mean Material 3's motion scheme (springs, with bounce) or Carbon's expressive curve. Say the system name as well." },
  ],
  anatomy: {
    markup: [
      "CSS: keep each style's curve and time as variables and pick from them — e.g. --ease-productive: cubic-bezier(0.2, 0, 0.38, 0.9); --ease-expressive: cubic-bezier(0.4, 0.14, 0.3, 1).",
      "Material 3 (Jetpack Compose): choose expressive or standard with MotionScheme, and you can also switch it per element.",
    ],
    aria: ["The style itself has no ARIA. Atlassian says to turn motion off and change things instantly under the reduced-motion setting."],
    keyboard: ["No keyboard interaction. In this dictionary's demo, choose from the 'Motion style' select box and it plays with Carbon's source curves — the times (productive 240ms, expressive 400ms) are values this dictionary picked from Carbon's tokens."],
  },
};

export default term;
