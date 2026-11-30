import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "asymmetric-timing",
  tagline: "Different durations and curves for coming in and going out",
  summary:
    "Giving the same element different motion durations (and curves) for entering and exiting. web.dev (Paul Lewis) says breaking the symmetry this way adds personality and contrast while still responding quickly to user actions. Atlassian also writes \"Entrances and exits are not symmetrical\". But which side should be longer differs by source — as the table below shows, web.dev splits it by who opened the element, while Nielsen Norman Group, Atlassian and Material 2 make exits shorter.",
  table: {
    head: ["Source", "Entering", "Exiting"],
    rows: [
      ["web.dev — called up by the user (side navigation, etc.)", "Fast, about 100ms", "A little slower, about 300ms"],
      ["web.dev — opened by code (errors, modals)", "A little slower, about 300ms", "Very fast"],
      ["Nielsen Norman Group — pop-up window", "300ms", "200 or 250ms"],
      ["Atlassian — flag", "250ms, ease-out bold curve", "50–100ms shorter (e.g. 200ms), ease-in practical curve"],
      ["Material 2 — navigation drawer / card", "250ms / 300ms", "200ms / 250ms"],
    ],
  },
  usage: [
    "Always respond quickly to user actions — web.dev: \"The rule of thumb is to always respond to a user interaction quickly.\"",
    "Keep exits short — Material 2 explains that exit transitions need less attention than the user's next task, and Atlassian that closed elements shouldn't block the workflow.",
    "Split the curves too — Atlassian uses a bold deceleration curve (ease-out bold) for entering and a practical acceleration curve (ease-in practical) for exiting.",
  ],
  confusables: [
    { slug: "duration", diff: "Duration is the length of a single motion; asymmetric timing gives different lengths to the entrance and exit of the same element." },
  ],
  wrong: [
    { text: "300ms for both opening and closing", slug: "duration", why: "Using one time makes it symmetrical. Say the entering and exiting times separately to make it asymmetric." },
    { text: "Make it shorter when closing", why: "Sources differ on which side to shorten (web.dev makes the close of a menu the user opened longer). Give both the entering and exiting ms as numbers." },
  ],
  anatomy: {
    markup: [
      "CSS: write separate transitions for the open and closed states — the transition of the state being changed to is the one used. E.g. .panel { transition: transform 200ms ease-in } .panel.open { transition: transform 300ms ease-out } (the approach in web.dev's 'Different transitions for enter or exit').",
      "JavaScript: call element.animate(…, { duration }) with different values when opening and closing.",
    ],
    aria: ["Timing itself has no ARIA. Atlassian says to move focus and make screen reader announcements when the motion starts, not when it ends."],
    keyboard: ["No keyboard interaction. In this dictionary's demo, pick the two times separately with the 'Entering' and 'Exiting' select boxes; the panel comes in, stays for 0.7 seconds (a value this dictionary chose), then leaves. Ease-out for entering, ease-in for exiting. After it leaves, 'Replay' brings it in again."],
  },
};

export default term;
