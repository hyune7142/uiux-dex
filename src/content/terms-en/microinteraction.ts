import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "microinteraction",
  tagline: "A small response that comes right back from a small trigger like a press",
  summary:
    "An interaction pairing a single trigger with a small response (feedback) narrowly tailored to it. Nielsen Norman Group's definition: the trigger is a user action or a change in system state, and the feedback is a response narrowly targeted to that trigger, delivered as a small, contextual (usually visual) change on screen. Static elements always on screen and flows made of several actions are not microinteractions. Carbon writes that it designed microinteractions such as button states, dropdowns and expanding extra information as productive motion.",
  table: {
    head: ["Element", "Is it a microinteraction? (Nielsen Norman Group table)", "Why"],
    rows: [
      ["Scrollbar", "Yes", "User-triggered — shows the change of position within the page"],
      ["Pull to refresh", "Yes", "User-triggered — visual feedback on the action"],
      ["Button", "It depends", "Not if pressing it gives no feedback"],
      ["GIF image", "No", "Triggered by neither the system nor the user"],
      ["Video player", "No", "It is a feature — the volume control inside it is a microinteraction"],
    ],
  },
  usage: [
    "An immediate response to a single action, like pressing like or favorite, switching a toggle on, a copy confirmation, or pull to refresh.",
    "Nielsen Norman Group: microinteractions communicate system status, prevent errors and communicate brand. When triggered by an on-screen action, the feedback usually sits close to that trigger.",
    "Carbon duration tokens: duration-fast-01 (70ms) for microinteractions such as buttons and toggles, duration-fast-02 (110ms) for microinteractions such as fades.",
    "Timing: Carbon's checklist asks whether microinteractions are within a fixed 90–120ms and whether ease-out is used for user input. Nielsen Norman Group puts simple feedback like checkboxes and toggles at about 100ms. Atlassian says small elements (hover states, microinteractions) should be quick and restrained.",
  ],
  confusables: [
    { slug: "toggle", diff: "A toggle is a component; a microinteraction is the 'trigger → response' pair, such as the knob sliding and the color changing when you press that toggle. Nielsen Norman Group cites Material Design's toggle switch as an example of a roughly 100ms microinteraction." },
    { slug: "icon-button", diff: "An icon button is a component. When you press a like (♥) icon button and the heart fills and grows slightly, that response is the microinteraction — if pressing gives no feedback, it is not a microinteraction (Nielsen Norman Group)." },
    { slug: "shake", diff: "Shake is one motion used as a microinteraction's response — Nielsen Norman Group cites the iOS icon wiggle as an example." },
    { slug: "secondary-action", diff: "A secondary action is motion that accompanies and supports the main action; a microinteraction is a trigger-and-feedback pair. If a check mark is the feedback, a sparkle spreading around it is the secondary action — this dictionary's note." },
  ],
  wrong: [
    { text: "A flashy animation on the like button", why: "You get a long effect like fireworks crossing the screen, making people wait every time. Say 'microinteraction': a short response (around 100ms) close to the trigger." },
    { text: "Show a notification when like is pressed", slug: "toast", why: "A separate toast pops up in a corner of the screen. To make the pressed button itself respond right away, say microinteraction." },
  ],
  anatomy: {
    markup: [
      "Trigger (button press, state change) → rules → feedback (color, size, icon change) within one element. Keep feedback short with transform, opacity and color.",
      "Keep state in attributes, not motion — aria-pressed, aria-checked (this dictionary's note).",
    ],
    aria: [
      "An on/off icon button uses aria-pressed; a switch uses role=\"switch\" and aria-checked. Under the reduced-motion setting, drop the size change (this dictionary's note).",
    ],
    keyboard: ["It's a button, so press it with Enter or Space. This dictionary's demo changes the 'response time' to compare 70ms, 100ms and a slow response."],
  },
};

export default term;
