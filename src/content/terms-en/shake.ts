import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "shake",
  tagline: "A quick side-to-side tremble saying 'there's a problem here'",
  summary:
    "A motion in which an element briefly trembles side to side in place. Cloudscape (AWS): when an error occurs, a small shake draws attention to the warning — in the error state of a form field, 5px on either side, 165ms. Nielsen Norman Group: when you long-press an app icon on the iOS home screen, the system wiggles all the apps slightly to signal that it's waiting for the next action (deleting or moving). Apple SF Symbols' Wiggle moves back and forth along a directional axis to highlight a change or call to action that's easy to miss.",
  usage: [
    "Errors: briefly shake the wrong input field or password box to draw the eye (Cloudscape). Don't signal with the shake alone; include error text too (this dictionary's note).",
    "Edit mode: signals that things can now be moved or deleted (Nielsen Norman Group's iOS example).",
    "Briefly, once — long or repeated shaking gets in the way. Under the reduced motion setting, drop it and signal with color and text only (this dictionary's note).",
  ],
  confusables: [
    { slug: "bounce", diff: "A bounce is a speed curve that hits the target and bounces up and down; a shake is a side-to-side tremble in place." },
    { slug: "inline-error", diff: "An inline error message is text next to the field saying what's wrong; a shake is motion that draws the eye to that field. A shake alone can't tell you what's wrong." },
    { slug: "microinteraction", diff: "A microinteraction is the whole small interaction with a trigger, rules and feedback; a shake is one motion used as that feedback — Nielsen Norman Group cites the iOS icon wiggle as an example of a microinteraction." },
  ],
  wrong: [
    { text: "Make the field bounce when it's wrong", slug: "bounce", why: "You get an up-and-down bounce that can look like 'success'. For showing an error, say 'side-to-side shake'." },
  ],
  anatomy: {
    markup: ["With @keyframes, move briefly back and forth on translateX(-5px ↔ 5px) and end at 0. Keep the error text separate (this dictionary's note)."],
    aria: ["A shake isn't conveyed to screen readers — announce it with aria-invalid and error text (this dictionary's note)."],
    keyboard: ["After the shake, keep focus on the wrong field (this dictionary's note)."],
  },
};

export default term;
