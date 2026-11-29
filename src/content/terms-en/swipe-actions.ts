import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "swipe-actions",
  tagline: "Slide a list row sideways to reveal hidden action buttons",
  summary:
    "Sliding a row of a list sideways with your finger reveals 'Delete, Archive, Read' buttons hidden underneath it. Sliding all the way sometimes runs the action immediately. It is fast when the same action is repeated on many rows, as in mail and messaging apps. But a swipe is an invisible action, so first-time users don't know about it, and it can't be done with a mouse, keyboard or screen reader — so always provide the same actions as buttons or menus as well (WCAG 2.5.1, 2.5.7).",
  usage: [
    "When the same one or two actions (delete, archive) are repeated quickly on every row, as in an inbox, notifications or a to-do list.",
    "A swipe is only a shortcut. Also put the same actions in the row's 'more' menu or a selection mode.",
    "For actions that are hard to undo, such as deleting, show an 'Undo' snackbar after running them.",
    "Keep the meaning of left and right swipes the same throughout the app. Show color (red = delete) and icons too.",
  ],
  confusables: [
    { slug: "kebab-menu", diff: "A kebab menu opens a list of actions when you press its three dots — it is visible and works from the keyboard. Swipe actions are a hidden shortcut revealed only by sliding a row, so an alternative like a kebab menu is needed alongside." },
    { slug: "context-menu", diff: "A context menu brings up a list of actions in place on right-click or long press. Swipe actions reveal one or two buttons hidden underneath a row when you slide it sideways." },
    { slug: "snackbar", diff: "A snackbar is the short notice that offers 'Undo' after you swipe something away. Swipe actions are the deleting action itself." },
  ],
  wrong: [
    { text: "Make it swipe to move on", slug: "carousel", why: "You may get a carousel where the whole content slides sideways, not a row. If it's hidden buttons under a list row, say 'swipe actions'." },
    { text: "Add a delete menu", slug: "kebab-menu", why: "Only a three-dot menu appears, and the swipe shortcut is left out. If you want both, say 'swipe actions + more menu'." },
  ],
  anatomy: {
    markup: ["Inside the row (<li>): a layer of action buttons at the back + a content layer covering it. On swipe, only the content layer moves sideways with translate.", "Keep the action buttons as real <button>s (so they can be pressed once revealed)."],
    aria: ["Put an alternative that doesn't rely on swiping (a menu button, selection mode) in the same row (WCAG 2.5.1 Pointer Gestures, 2.5.7 Dragging Movements).", "Keep hidden buttons from receiving focus until revealed (inert, hidden)."],
    keyboard: ["There is no swiping on a keyboard: the row's 'more' button → the same action in the menu.", "After deleting, move focus to the next row."],
  },
};

export default term;
