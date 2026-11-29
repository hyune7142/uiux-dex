import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "button-group",
  tagline: "A few related action buttons joined so they read as one set",
  summary:
    "A few buttons for related actions on the same target — such as Archive, Report and Delete — joined or placed side by side so they look like one unit. component.gallery describes it as \"a wrapper for related buttons; useful if you want to display multiple, related actions together\", and shadcn/ui as \"A container that groups related buttons together with consistent styling.\" shadcn/ui separates buttons that perform actions (button group) from buttons that switch a state on and off (toggle group). It differs from a toolbar, which you move through with the arrow keys, in that Tab stops at each button.",
  usage: [
    "For 2–4 actions on one target (archive, mark as read and delete a mail; zoom in and out).",
    "If the buttons must stay pressed (Bold, Italic), build a toggle button group, not a button group.",
    "If there are so many buttons that Tab stops too often, switch to a toolbar (one Tab + arrow keys).",
  ],
  confusables: [
    { slug: "toggle-button-group", diff: "In a toggle button group the buttons stay pressed and have an on/off state (aria-pressed). A button group only performs an action each time it is pressed and has no state." },
    { slug: "toolbar", diff: "A toolbar is entered with one Tab, and you move between tools with the arrow keys (role=\"toolbar\"). In a button group, Tab stops at each button (role=\"group\")." },
    { slug: "split-button", diff: "A split button joins one default action with a ▾ button that opens the other actions. In a button group, all actions carry the same weight and are always visible." },
  ],
  wrong: [
    { text: "Add a toggle button group for mail actions", slug: "toggle-button-group", why: "You get buttons that stay pressed (aria-pressed), creating an odd 'Archive is on' state. If they only perform actions, say 'button group'." },
    { text: "Add a segmented control for mail actions", slug: "segmented-control", why: "You get a radio group that picks only one. For action buttons, say 'button group'." },
  ],
  anatomy: {
    markup: [
      "Several <button>s inside <div role=\"group\" aria-label=\"Mail actions\">. The joined look comes from removing the corners of the middle buttons and sharing borders.",
      "Icon-only buttons each need their own name (aria-label).",
    ],
    aria: [
      "role=\"group\" on the set, named with aria-label or aria-labelledby (shadcn/ui).",
      "Do not put aria-pressed on the buttons — adding it turns them into toggle buttons.",
    ],
    keyboard: ["Tab: stops at each button (shadcn/ui). Enter / Space: runs that button (APG button pattern)."],
  },
  libraryNotes: {
    "antd:Space.Compact": "The Button Group example in the Button docs is deprecated",
  },
};

export default term;
