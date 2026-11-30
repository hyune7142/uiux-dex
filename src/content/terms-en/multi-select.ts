import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "multi-select",
  tagline: "A box where you pick several options from an opened list",
  summary:
    "An input where you pick several options from a list that opens like a dropdown. A check mark appears in front of each option, each press adds or removes it, and you can keep picking while the list is open. The closed box shows how many you picked, like 'Region (3)', or shows the picked items as chips.",
  usage: [
    "Filters with a fixed set of options where you pick several (region, brand, color).",
    "With around 5 options, a group of checkboxes laid out in the open is faster. Use a multi-select when there are enough to need collapsing.",
    "<select multiple> requires holding Ctrl/⌘ while picking, which most people don't know. Build it as a list with visible checks.",
  ],
  confusables: [
    { slug: "transfer-list", diff: "A transfer list actually moves the picked items to a list on the right and shows the two lists side by side. A multi-select marks items in one list and collapses it." },
    { slug: "dropdown", diff: "A dropdown closes as soon as you pick one. A multi-select stays open while you pick several, and a check remains on each picked item." },
    { slug: "checkbox", diff: "A group of checkboxes has all its options laid out. A multi-select collapses the same multiple picking into a box." },
    { slug: "tag-input", diff: "In a tag input the words the user types become the values. A multi-select can't take values outside its fixed option list." },
    { slug: "listbox", diff: "A listbox is an always-open list. A multi-select puts a listbox you can pick several from inside a box that opens when you press a button." },
  ],
  wrong: [
    { text: "Add a region dropdown", slug: "dropdown", why: "You get a <select> that allows picking only one. For several, say 'multi-select (multiple selection)'." },
    { text: "Use select multiple", why: "You get a native list that requires holding Ctrl/⌘ while picking, so most people end up picking just one." },
  ],
  anatomy: {
    markup: ["Open button (showing the picked count) + popup role=\"listbox\" aria-multiselectable=\"true\" + role=\"option\".", "Picked items are sometimes shown as chips below the button."],
    aria: ["Open button aria-haspopup=\"listbox\", aria-expanded. Options aria-selected (together with the check mark).", "Keep focus on the list and point to the current option with aria-activedescendant."],
    keyboard: ["↓/Enter: open. ↑/↓: move. Space: add or remove. Esc or Tab: close (Esc returns focus to the button)."],
  },
};

export default term;
