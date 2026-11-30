import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "stepper",
  tagline: "An input that changes a number one step at a time with −/+ buttons",
  summary:
    "An input where you press the − and + buttons on either side of a number to decrease or increase the value one step at a time. Used to pick an exact number in a small range, like a quantity. Its web accessibility name is 'spin button' (spinbutton). The '1·2·3 step marker' in a sign-up process split into several steps is also called a stepper, so tell the AI which one you mean.",
  usage: [
    "When picking an exact number from about 0–20, like a cart quantity, the number of people or the number of rooms.",
    "If the range of values is wide or only needs to be roughly right, a slider is better; if people need to type a large number directly, a number field is better.",
    "When the value reaches the minimum or maximum, dim the button on that side and say why (e.g. 'Maximum 10').",
  ],
  confusables: [
    { slug: "slider", diff: "A stepper changes the value exactly by 1 with −/+, and a slider sets an approximate value by dragging along a range." },
    { slug: "text-field", diff: "A text field takes any characters typed directly. A stepper is an input with −/+ buttons and arrow-key increments attached to a number field." },
    { slug: "segmented-control", diff: "A segmented control picks one of 2–5 fixed options, and a stepper increases and decreases a number within a range." },
    { slug: "step-indicator", diff: "The step indicator, which has the same name 'stepper', shows which step you're on now in a sign-up or payment process. This stepper is an input that changes a number with −/+." },
    { slug: "shopping-cart", diff: "A shopping cart screen is the whole screen holding the quantity −/+ and remove button for each item, plus the total. A stepper is the part inside it that changes the quantity." },
  ],
  wrong: [
    { text: "Add a quantity slider", slug: "slider", why: "You get a bar you pick by dragging, and it's hard to land exactly on something like 3." },
    { text: "Make a step-indicator stepper", slug: "step-indicator", why: "You get a '1·2·3 step' progress marker for a sign-up process. If it's an input that increases and decreases a number, say 'quantity stepper (−/+ buttons)'." },
  ],
  anatomy: {
    markup: ["<button aria-label=\"Decrease quantity\"> + a role=\"spinbutton\" number field + <button aria-label=\"Increase quantity\">.", "For something simple, <input type=\"number\" min max step> is also read as a spinbutton."],
    aria: ["Number field: role=\"spinbutton\", aria-valuenow, aria-valuemin, aria-valuemax, and a name (label).", "The −/+ buttons are symbols rather than words, so give them names with aria-label."],
    keyboard: ["↑/↓: increase and decrease by 1. Home/End: minimum and maximum. PageUp/PageDown: larger steps (optional).", "If the number can also be typed in directly, snap out-of-range values to the nearest limit."],
  },
  libraryNotes: {
    "mui:NumberField": "A composition example, not a component (requires installing Base UI)",
    "mui:Stepper": "Shows progress through multiple steps (this dictionary's step indicator). A −/+ number input is Number Field.",
  },
};

export default term;
