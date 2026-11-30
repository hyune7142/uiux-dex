import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "speed-dial",
  tagline: "Pressing a floating action button fans out a few related actions",
  summary:
    "Pressing the floating action button (+) in a corner of the screen fans out 3–6 small action buttons above it. It groups creation actions of the same kind, such as 'Post, Photo, Event' under 'Create'. When it opens, the + turns into × and becomes the close button, and each action gets a label. MUI calls it Speed dial, and Material Design 3 calls it a FAB menu.",
  usage: [
    "When the main action isn't one but 2–6 of the same kind (new post, new photo, new event).",
    "Show a text label for each fanned-out action. Icons alone are confusing.",
    "If the actions aren't related to each other, put them in a menu or toolbar rather than a speed dial.",
  ],
  confusables: [
    { slug: "floating-action-button", diff: "A floating action button does one main action immediately when pressed. A speed dial is that button acting as a menu that fans out a few related actions." },
    { slug: "menu-button", diff: "A menu button drops a text list down below it in place. A speed dial raises small action buttons above a round button floating on the screen." },
  ],
  wrong: [
    { text: "Add a floating action button", slug: "floating-action-button", why: "You get a button that does one thing immediately when pressed. To fan out several actions, say 'speed dial (FAB menu)'." },
    { text: "Make a menu appear when + is pressed", slug: "menu-button", why: "You may get an ordinary menu with a text list dropping below the button. If it should rise above a floating button, it's a 'speed dial'." },
  ],
  anatomy: {
    markup: ["A floating <button> (+) + a list of small action <button>s stacked above it. A text label next to each action.", "When closed, hide the actions with hidden (so focus doesn't go to them)."],
    aria: ["aria-expanded and aria-controls (or aria-haspopup=\"menu\") on the button that opens it.", "If the action list is a menu, use role=\"menu\"/\"menuitem\", named by the label text."],
    keyboard: ["Enter or Space opens it and focuses the first action; ↑/↓ move.", "Esc closes it and returns focus to the button that opened it."],
  },
  libraryNotes: {
    "compose:FloatingActionButtonMenu + ToggleFloatingActionButton": "The FAB menu that replaces the speed dial in Material 3",
  },
};

export default term;
