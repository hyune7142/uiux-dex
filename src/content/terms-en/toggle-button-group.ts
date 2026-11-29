import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "toggle-button-group",
  tagline: "Buttons that stay pressed — each one turns on and off on its own",
  summary:
    "A set of buttons (toggle buttons) placed together, each of which stays in a pressed look when pressed and is released when pressed again. Like Bold, Italic and Underline in a writing tool, each button turns on and off separately, and several can be on at the same time. In the WAI-ARIA APG, a toggle button is a <button> with aria-pressed=\"true|false\", and the button's name (Bold) must stay the same when the state changes — if the name switches between 'Turn on bold' and 'Turn off bold', screen readers confuse the state. shadcn/ui calls this kind of set a toggle group and separates it from a set of buttons that only perform actions (a button group).",
  usage: [
    "To switch several unrelated settings on and off right from one row, such as formatting (Bold, Italic, Underline) or view options (show gridlines, turn on captions).",
    "If only one of them may be chosen (left, center or right alignment), build a segmented control (a radio group), not toggle buttons.",
    "Give icon-only buttons a name (aria-label) and a tooltip. Show the pressed state not only by color but also by the shape of the background or border.",
  ],
  confusables: [
    { slug: "segmented-control", diff: "A segmented control picks 'only one' of its joined buttons (radio). A toggle button group may look the same, but each button turns on and off separately, so several can be on together (aria-pressed)." },
    { slug: "toggle", diff: "A toggle (switch) is a sliding handle that turns one setting on and off, used on settings screens that save immediately. A toggle button is button-shaped, stays pressed, and applies right away to the current work from a toolbar." },
    { slug: "chip", diff: "Filter chips also turn several things on and off, but they are separate pills that filter a list. A toggle button group uses joined buttons to turn on actions such as formatting or view options." },
    { slug: "button-group", diff: "A button group is a set of buttons that only perform an action each time they are pressed and have no state. In a toggle button group the buttons stay pressed and have an on/off state (aria-pressed)." },
    { slug: "button", diff: "A regular button does the same thing every time it is pressed and has no state. A toggle button stays pressed and has an on/off state (aria-pressed)." },
    { slug: "toolbar", diff: "A toolbar is a larger bar that holds toggle button groups, regular buttons and menus in one row and lets you move between them with the arrow keys." },
    { slug: "rich-text-editor", diff: "A rich text editor is the whole input — the field, shortcuts and saving — in which Bold and Italic toggle buttons are used." },
    { slug: "pressed-state", diff: "The pressed state (:active) is a brief response shown only while you are pressing. A toggle button stays pressed after you press it, meaning it is on (aria-pressed)." },
    { slug: "selected-state", diff: "The selected state is a term covering chosen, checked and pressed toggles, and a toggle button's on state (aria-pressed) is one kind of it." },
  ],
  wrong: [
    { text: "Add a formatting segment", slug: "segmented-control", why: "You get a radio group that picks only one, so Bold and Italic can't be on together. If each one turns on separately, say 'toggle button group (aria-pressed)'." },
    { text: "Add a bold toggle", slug: "toggle", why: "You get a settings-screen switch (role=\"switch\"). If it's a toolbar button that stays pressed, say 'toggle button'." },
  ],
  anatomy: {
    markup: [
      "<div role=\"group\" aria-label=\"Text style\"><button type=\"button\" aria-pressed=\"true\">Bold</button>…</div>",
      "If the whole toolbar is made role=\"toolbar\", you enter it with one Tab and move between buttons with the arrow keys (APG Toolbar pattern).",
    ],
    aria: [
      "aria-pressed=\"true|false\" — keep the button's name the same when the state changes (changing the name too announces the state twice or confuses it).",
      "If only one may be chosen, build it as radios (role=\"radio\" aria-checked) instead of aria-pressed.",
    ],
    keyboard: ["Tab: to each button (in a toolbar, enter the group once, then ←→)", "Enter / Space: pressed ↔ released"],
  },
  libraryNotes: {
    "swiftui:Toggle + .toggleStyle(.button)": "A single toggle button; build the group of several yourself",
    "compose:MultiChoiceSegmentedButtonRow + SegmentedButton": "A single one is ToggleButton",
  },
};

export default term;
