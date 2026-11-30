import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "read-only-state",
  tagline: "An input you can see but can't change",
  summary:
    "A state in which you can view, select and copy the content but can't change it. Carbon: \"Read-only states allow users to review component content without making changes\" — it's applied only to components the user can modify when enabled, and that data is still used in the app's processing. WAI-ARIA 1.2 aria-readonly: \"not editable, but is otherwise operable\" — in contrast to disabled. MDN: the difference between disabled and readonly is that read-only controls still work and receive focus, while disabled controls don't receive focus and aren't submitted with the form.",
  table: {
    head: ["Aspect", "Read-only (readonly)", "Disabled (disabled)"],
    rows: [
      ["Tab focus", "Receives it", "Doesn't receive it"],
      ["Selecting and copying text", "Works", "Doesn't work (this dictionary's demo)"],
      ["Form submission", "Value is submitted", "Not submitted"],
      ["Text color", "Same as the default state, at least 4.5:1 (Carbon)", "Faded (Carbon: text at 25% opacity)"],
      ["Screen readers", "Read it", "Carbon default disabled: not read"],
    ],
  },
  usage: [
    "The three cases Carbon gives: temporarily preventing edits until the app's processing finishes, limiting how many people can edit at the same time (locking), and when permissions allow viewing but not editing.",
    "Carbon: don't use it to show fixed information with components that have no enabled state in the first place. If users need to read the content, use read-only instead of disabled.",
    "Carbon's look: a transparent input background, a subtle border, the text color unchanged, and icons kept but with a non-interactive color and cursor. Remove interaction cues such as hover and underlines.",
    "It must be reachable by keyboard — Carbon: \"The component should remain navigable with a keyboard.\"",
  ],
  confusables: [
    { slug: "disabled-state", diff: "Disabled doesn't receive focus, isn't submitted and looks faded. Read-only can be focused, copied and submitted, and the text color stays the same (MDN, Carbon)." },
    { slug: "text-field", diff: "A text field is a component you type text into, and read-only is one state that field can have (the readonly attribute)." },
    { slug: "tag", diff: "This dictionary's 'read-only tag' means a kind of label that can't be pressed. The read-only state is when an input that could normally be edited is temporarily or by permission made uneditable (Carbon)." },
  ],
  wrong: [
    { text: "Disable the address field", slug: "disabled-state", why: "disabled is added, so it fades, Tab doesn't reach it, it can't be copied, and its value is left out when the form is submitted (MDN). To only show it, say 'read-only'." },
    { text: "Just show the address as text", why: "Carbon says not to use read-only to show fixed information that has no enabled state — first decide whether you're locking a field that could be edited." },
  ],
  anatomy: {
    markup: ["<input readonly> · <textarea readonly>. readonly only applies to controls you type text into (input types such as text, search, email, date and number, and textarea) and has no effect on select or button (MDN).", "CSS :read-only matches elements the user can't edit (MDN)."],
    aria: ["For custom widgets, aria-readonly=\"true\" — not editable, but otherwise operable (WAI-ARIA 1.2)."],
    keyboard: ["Tab moves focus to it, and arrow keys move within the text so you can select and copy. Typing doesn't change it."],
  },
};

export default term;
