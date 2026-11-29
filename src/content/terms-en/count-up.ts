import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "count-up",
  tagline: "A number that quickly climbs from 0 to its target value",
  summary:
    "An effect where a number, such as '12,480 users so far', quickly climbs from 0 (or its previous value) to the target value in a short time and stops. It is used in landing sections or dashboards that highlight key figures. An ease-out curve that slows toward the end feels natural. Screen readers should read only the final number, not the changing numbers in between.",
  usage: [
    "Once, when key figures on a landing page such as 'users, rating, total transactions' come into view.",
    "Finish within 1–2 seconds. If it replays every time or keeps changing, the number can't be read.",
    "Show real-time values (stock, prices) or values that must be read exactly (prices) immediately. Under the reduced motion setting, show the final number right away.",
  ],
  confusables: [
    { slug: "progress-bar", diff: "A progress bar shows the real progress of a task. A count-up just animates an already fixed number upward as decoration." },
    { slug: "typing-effect", diff: "A typing effect writes text one character at a time; a count-up keeps changing the numeric value in the same spot as it climbs." },
    { slug: "scramble-text", diff: "Scramble text changes random characters before settling on the answer. A count-up climbs through numbers in order from small to large." },
    { slug: "stat-card", diff: "A stat card holds a number with its comparison period and change. A count-up is only the motion that animates that number upward, so the card works without it." },
    { slug: "fake-urgency", diff: "A fake urgency countdown is a shrinking time display, a dark pattern that rushes people with a fake deadline that restarts. A count-up is just a motion of a number going up — this dictionary's note." },
    { slug: "tabular-numbers", diff: "Tabular numbers are a font setting that gives every digit the same width; a count-up is the motion of a number going up — GOV.UK says using tabular numbers in counters stops the digits from shifting sideways." },
  ],
  wrong: [
    { text: "Fill the number like a progress bar", slug: "progress-bar", why: "You get a bar-filling progress indicator that looks like 'working'. If the number itself climbs, say 'count-up'." },
    { text: "Put aria-live on it so the number changes in real time", why: "The screen reader reads the climbing intermediate numbers dozens of times. Make only the final number readable." },
  ],
  anatomy: {
    markup: [
      "On every requestAnimationFrame, multiply the target value by the progress (0→1, with easing applied) and update the text. Use Intl.NumberFormat for separators.",
      "font-variant-numeric: tabular-nums — every digit has the same width, so the position does not wobble.",
    ],
    aria: [
      "Set aria-hidden=\"true\" on the animating number and put the final number next to it as screen-reader text (sr-only) — the final value is read from the start.",
      "Do not use aria-live. Under the reduced motion setting, show the final value without animation (WCAG 2.3.3).",
    ],
    keyboard: ["There is no keyboard interaction. Anything that repeats for more than 5 seconds needs a way to pause it (WCAG 2.2.2), so run it once, briefly."],
  },
  libraryNotes: {
    "swiftui:.contentTransition(.numericText(countsDown:))": "Only a text transition when the number changes; it does not count up from 0",
  },
};

export default term;
