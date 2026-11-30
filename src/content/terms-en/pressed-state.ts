import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "pressed-state",
  tagline: "The brief 'pressed' response you see the moment you press",
  summary:
    "The response shown the moment you tap or click. Material 3: \"A pressed state communicates a user-initiated tap or click via cursor, keyboard, or voice input\" — a ripple overlay shows the press. Nielsen Norman Group calls it feedback that the system received the press, which should appear within 100–150ms; if it's late, users may press several times and cause problems. In CSS it's :active — MDN: it represents an element (such as a button) that is being activated by the user, and with a mouse, activation typically starts when the user presses down the primary mouse button.",
  usage: [
    "Put it on every pressable component. Apple HIG: always include a press state for a custom button — without one, the button can feel unresponsive and people wonder whether their input was received.",
    "It usually shows as a very slight color change or a very short, small movement (Nielsen Norman Group). Material 3 says it should be high emphasis, and writes that buttons and cards can also show it through elevation.",
    "It's a response that appears briefly and disappears. It differs from a toggle button (aria-pressed) that stays pressed to mean 'on' — WAI-ARIA 1.2: aria-pressed indicates \"the current \"pressed\" state of toggle buttons\".",
    "The English 'active state' is easily misread as the 'enabled (usable)' state. Usable is the default (enabled) state; :active is while it's being pressed (this dictionary's note).",
  ],
  confusables: [
    { slug: "interaction-states", diff: "Interaction states are the whole set, and the pressed state is the response at the moment of pressing." },
    { slug: "toggle-button-group", diff: "A toggle button stays pressed after you press it, meaning on (aria-pressed=\"true\"). The pressed state (:active) shows only briefly while pressing." },
    { slug: "hover-state", diff: "Hover is just placing the pointer over it, and pressed is the moment of actually pressing. Material 3 writes that the two can overlap." },
    { slug: "selected-state", diff: "Selected is the state that remains after choosing, and pressed is the response at the moment of pressing. Nielsen Norman Group: the selected state of checkboxes and radio buttons is not the same as the pressed state of a button." },
    { slug: "squash-and-stretch", diff: "Squash and stretch is an animation principle that makes the moment of pressing look slightly flattened and then stretched back. It's one way to show the pressed state (this dictionary's note). IxDF gives the use of making a payment button inviting to press." },
  ],
  wrong: [
    { text: "Change it to the pressed state when pressed", slug: "toggle-button-group", why: "You get a toggle button (aria-pressed) that stays pressed, so it looks like an on/off button. For a brief response, say 'pressed feedback (:active)'." },
    { text: "Make an active state", why: "It's easily taken as the 'enabled (usable)' state, producing just the opposite of disabled. For the moment of pressing, say 'pressed state (:active)'." },
  ],
  anatomy: {
    markup: [
      "CSS :active. Material 3's ripple is an overlay covering the whole component, an element inside it, or a circle over part of it.",
    ],
    aria: ["A brief press isn't announced with ARIA. If it's a toggle that stays pressed, use aria-pressed (that's a toggle button)."],
    keyboard: ["Buttons are pressed with Enter and Space. Don't let the pressed look show only for the mouse (this dictionary's note)."],
  },
};

export default term;
