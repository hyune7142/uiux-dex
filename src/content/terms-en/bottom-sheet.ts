import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "bottom-sheet",
  tagline: "A panel that rises from the bottom and is dragged down to close",
  summary:
    "A panel that rises from the bottom of the screen. It shows options that follow from the current screen, such as Share or More, where the thumb can reach, and can be closed by dragging its handle down.",
  usage: [
    "To show a list of options, such as Share or More, on a phone.",
    "There is the 'modal bottom sheet', which blocks the screen behind, and the 'standard bottom sheet', which doesn't block and is used alongside the screen (like the place-info panel in a map app).",
    "On wide screens, a centered modal or a menu may feel more natural.",
    "Put a handle (grabber) at the top of a resizable sheet — Apple HIG: it shows the sheet can be resized by dragging, tapping it cycles through the detent heights, and it lets VoiceOver users resize it too. In Compose it's DragHandle.",
  ],
  confusables: [
    { slug: "modal", diff: "A bottom sheet rises from the bottom and is dragged down to close. A modal appears in the center." },
    { slug: "snackbar", diff: "A bottom sheet is a panel holding options; a snackbar is a short notice strip that doesn't block the flow." },
    { slug: "drawer", diff: "A navigation drawer is a navigation menu panel that slides out from the side." },
    { slug: "slide-up", diff: "Bottom sheet is the name of a UI component; slide up is the name of the motion used when that component opens." },
    { slug: "dialog", diff: "A bottom sheet is a dialog shaped to rise from the bottom. If it blocks what's behind, it's a modal bottom sheet." },
    { slug: "side-sheet", diff: "A side sheet comes out from the side and works well alongside the content on wide screens. A bottom sheet rises from the bottom and suits phones." },
    { slug: "backdrop", diff: "A backdrop is the layer that covers the rest of the screen behind a modal bottom sheet when it opens. The bottom sheet is the panel that rises on top of it." },
  ],
  wrong: [
    { text: "Show a popup", slug: "modal", why: "You get a centered modal. If it's a panel that rises from the bottom, say bottom sheet." },
    { text: "Make a window at the bottom", why: "It may be built as a strip permanently attached to the bottom of the screen (a bottom banner)." },
  ],
  anatomy: {
    markup: [
      "Open a <dialog> with showModal() and only move its position and shape to the bottom (a modal bottom sheet).",
      "The drag handle is only decoration — provide a separate close button.",
    ],
    aria: [
      "Use aria-labelledby to link the sheet's title as its name.",
      "No action should be possible only by dragging (WCAG 2.5.7 Dragging Movements).",
    ],
    keyboard: ["On open, focus moves into the sheet, and Tab cycles only within it.", "Esc closes it, and on close focus returns to the button that opened it."],
  },
  libraryNotes: {
    "compose:ModalBottomSheet": "Experimental API (opt-in required)",
    "compose:BottomSheetScaffold": "A standard bottom sheet (shown together with the content). Experimental API (opt-in required)",
  },
};

export default term;
