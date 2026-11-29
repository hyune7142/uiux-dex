import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "toggle",
  tagline: "A switch whose on/off takes effect the moment you press it",
  summary: "A switch that turns a single feature on and off. It applies the moment you press it and does not wait for a 'Save' button.",
  usage: [
    "For a single setting that takes effect the moment you press it, such as Wi-Fi, notifications or dark mode.",
    "When there are only two states, on and off.",
    "When the changed result is visible right away or easy to reverse. It is not suited to things that need confirmation.",
  ],
  confusables: [
    { slug: "checkbox", diff: "A toggle applies immediately when pressed; a checkbox applies only after you choose and then press 'Save' or 'Submit'." },
    { slug: "segmented-control", diff: "A segmented control switches to one of two or more options; a toggle turns one feature on and off." },
    { slug: "toggle-button-group", diff: "A toggle button is button-shaped, stays pressed, and applies right away to the current task in a toolbar (aria-pressed). A toggle (switch) turns one setting on and off." },
    { slug: "settings-screen", diff: "A settings screen is the whole screen that gathers on/off switches, radio buttons and select boxes into groups. A toggle is one on/off control inside it, used for settings that apply as soon as they are pressed." },
    { slug: "morph", diff: "Morphing is motion in which one shape continuously turns into another. A toggle is an on/off component, and the sliding of its thumb is not morphing but a change of position." },
    { slug: "microinteraction", diff: "A microinteraction is the small response that comes back to a trigger such as a press. Nielsen Norman Group gives the roughly 100ms response of a toggle switch as an example — the toggle is the component, the microinteraction is its response." },
    { slug: "hidden-subscription", diff: "A hidden subscription is a dark pattern that signs people up for recurring payments without their knowing. Showing auto-renewal as a visible toggle with the amount and date next to it means it is not hidden — this dictionary's note." },
  ],
  wrong: [
    { text: "Make a check button", slug: "checkbox", why: "You get a checkbox, which looks like it applies only after pressing 'Save'. If it takes effect immediately, say 'toggle switch'." },
    { text: "A button whose text changes between On and Off", why: "You get a regular button whose label changes with the state, making it confusing whether it shows the current state or the state you'll get by pressing." },
  ],
  anatomy: {
    markup: [
      "<button role=\"switch\" aria-checked> or <input type=\"checkbox\" role=\"switch\">.",
      "Keep the label fixed as the feature name ('Push notifications') and do not change it with the state. The state is conveyed by the switch's look and aria-checked.",
    ],
    aria: [
      "aria-checked uses only two values, true/false (no mixed state).",
      "Connect the name to the visible label (<label> or aria-labelledby).",
    ],
    keyboard: ["Tab to move, Space to toggle on and off.", "You may also let Enter toggle it (optional)."],
  },
  libraryNotes: {
    "shadcn:Toggle": "A button that stays pressed (toggle button). Our toggle (switch) is Switch.",
    "radix:Toggle": "Toggle button. Our toggle (switch) is Switch.",
  },
};

export default term;
