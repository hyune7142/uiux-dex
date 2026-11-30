import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "selected-state",
  tagline: "A mark that stays after you choose or check something",
  summary:
    "The state in which what the user chose stays visible after the interaction ends. Nielsen Norman Group: the selected state is associated with checkboxes and radio buttons and indicates that the option was chosen — it isn't a button state, but it's covered alongside them because it's confused with a button's pressed state. WAI-ARIA 1.2 splits this into three: aria-selected (the \"selected\" state of various widgets), aria-checked (checking in checkboxes, radio buttons and so on — true, false, mixed) and aria-pressed (toggle buttons — similar but not identical to aria-checked). Fluent writes that components get darker as you interact, reaching \"the darkest selected state\", and Material 3 writes that selection can overlap with hover and focus.",
  kinds: {
    parent: "Selected state",
    children: [
      { name: "Selected (selected)", note: "What's chosen in tabs, listboxes or grid cells — aria-selected." },
      { name: "Checked (checked)", note: "Checkboxes and radio buttons — HTML :checked, or aria-checked if you build it yourself. Checkboxes also have 'partial' (mixed)." },
      { name: "Pressed toggle (pressed)", note: "A toggle button left on — aria-pressed (items in a toggle button group)." },
    ],
  },
  usage: [
    "Distinguish focus from selection: focus is where the keyboard is now, selection is the result of choosing. Apple: in many cases moving focus also selects, but if that would cause a distracting change such as opening a new screen, make selection a separate step.",
    "Don't convey it with color alone — pair it with other cues such as a check mark, underline or border (Atlassian's advice, included in this dictionary's 'Interaction state colors').",
    "Use the attribute that fits the kind of control: aria-selected for tabs, checked and aria-checked for checkboxes, aria-pressed for on/off buttons (WAI-ARIA 1.2).",
    "MDN :checked matches radio buttons, checkboxes and <option>s that are checked or toggled on.",
  ],
  confusables: [
    { slug: "interaction-states", diff: "Interaction states are the whole set, and selected is a state that remains after the interaction ends. Nielsen Norman Group lists it as an additional state outside the button states." },
    { slug: "focus-visible", diff: "Focus visible is where the keyboard is now and disappears when you move with Tab. Selected is the result of choosing, so it stays even after focus leaves." },
    { slug: "checkbox", diff: "A checkbox is a component, and checked and mixed are the selection states that checkbox can have." },
    { slug: "toggle-button-group", diff: "A toggle button being on is one kind of selected (aria-pressed). WAI-ARIA 1.2: aria-pressed is similar but not identical to aria-checked." },
    { slug: "pressed-state", diff: "The pressed state is the brief response at the moment of pressing, and selected is the mark that remains after choosing. Nielsen Norman Group: the selected state of checkboxes and radio buttons is not the same as the pressed state of a button." },
  ],
  wrong: [
    { text: "Show the chosen tab in the focus color", slug: "focus-visible", why: "Selection and focus look the same, so when you move with Tab it looks as though what you chose has vanished. Draw them separately." },
    { text: "Show the chosen button in the pressed state", slug: "pressed-state", why: "It's easily taken as the :active response that shows only at the moment of pressing. If it needs to stay, say 'selected' or 'a toggle that stays pressed (aria-pressed)'." },
  ],
  anatomy: {
    markup: ["Tabs: role=\"tab\" aria-selected. Checkboxes and radio buttons: <input type=\"checkbox\"> checked (CSS :checked). Toggle buttons: <button aria-pressed>."],
    aria: [
      "aria-selected: \"Indicates the current \"selected\" state of various widgets.\" (WAI-ARIA 1.2).",
      "aria-checked: true, false, mixed — mixed isn't used on radio buttons, menu item radios or switches (WAI-ARIA 1.2).",
    ],
    keyboard: ["In tabs and listboxes, moving with the arrow keys either moves the selection along with it (automatic) or you choose with Enter or Space (manual). Checkboxes and toggle buttons change with Space (this dictionary's note)."],
  },
};

export default term;
