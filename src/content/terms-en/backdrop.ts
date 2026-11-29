import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "backdrop",
  tagline: "A translucent layer behind an overlay window that covers the rest of the screen",
  summary:
    "The layer laid behind an overlay window, such as a modal dialog, and over the rest of the screen when it opens. Atlassian describes it as covering \"the underlying UI for a layered component, such as a modal dialog or a tooltip\", and Material UI (MUI) says it \"narrows the user's focus to a particular element on the screen\". The layer is not the window but the background behind it. On the web platform, it is the ::backdrop pseudo-element created behind a <dialog> opened with showModal(), and MDN says you can use it to blur or darken the content behind.",
  usage: [
    "Lay it behind windows that block what's behind them, such as modal dialogs, modal bottom sheets and drawers.",
    "Whether pressing the layer closes the window is up to you — Atlassian provides onBlanketClicked to catch clicks outside the window, and in the MUI example a click anywhere closes it.",
    "MUI says it can also be used on its own, showing just the layer, to display a loading state (a loader).",
    "Atlassian's Blanket package is currently marked as deprecated, with guidance to use modal dialog, drawer or popup instead.",
  ],
  confusables: [
    { slug: "modal", diff: "A modal is the window itself, which blocks what's behind and makes you answer first. A backdrop is the layer laid behind that window to cover the rest of the screen. When a <dialog> is opened with showModal(), the browser draws a ::backdrop along with it (MDN)." },
    { slug: "dialog", diff: "A dialog is a window that asks or informs. A modal dialog opened with showModal() gets a ::backdrop behind it; a modeless dialog opened with show() does not (MDN)." },
    { slug: "bottom-sheet", diff: "A bottom sheet is a panel that rises from the bottom. When it is a modal bottom sheet that blocks what's behind, the layer covering the rest of the screen behind it is the backdrop." },
    { slug: "drawer", diff: "A navigation drawer is a menu panel that comes out from the side. The dark layer laid over the content when the drawer opens is the backdrop." },
    { slug: "figure-ground", diff: "Figure-ground is the perceptual principle that separates what we see into front and back. A backdrop covering what's behind with a darker or blurred layer so the window rises to the foreground is an example of it (The Decision Lab)." },
    { slug: "glassmorphism", diff: "Glassmorphism is a translucent style in which the panel itself shows a blurred view of what's behind (backdrop-filter). A backdrop is the layer covering the rest of the screen behind a modal (::backdrop) — both have 'backdrop' in the name, but they are different things." },
    { slug: "material", diff: "Material is the name for a surface's texture. Fluent calls the material that dims the screen beneath a blocking component, such as a dialog, and pushes it back Smoke — this dictionary's backdrop is that layer." },
  ],
  wrong: [
    { text: "Put an overlay on the modal", why: "Radix uses Dialog.Overlay, \"A layer that covers the inert portion of the view when the dialog is open\", to mean this layer, but 'overlay' is also used broadly for any window that floats on top, so the meaning splits. If you mean the layer behind the window, 'backdrop' or 'scrim' is clear." },
    { text: "Show a delete confirmation popup", slug: "popup", why: "You get a window, but whether a layer goes behind it isn't decided. To cover the screen behind, also say 'backdrop'." },
  ],
  anatomy: {
    markup: [
      "Web platform: give a color to the ::backdrop of a <dialog> opened with showModal() (dialog::backdrop { background: … }). ::backdrop is a box the size of the viewport, drawn immediately beneath the top layer element (MDN).",
      "::backdrop is created beneath fullscreen elements, a <dialog> opened with showModal(), and a popover opened with showPopover() (MDN).",
    ],
    aria: [
      "The layer is a visual signal. What actually blocks the screen behind is showModal(), which makes the content outside the window inert (not operable) (MDN <dialog>).",
      "This dictionary's note: if you only draw the layer without making what's behind inert, keyboard focus can reach the screen behind the layer.",
    ],
    keyboard: [
      "The layer itself doesn't receive focus. A <dialog> opened with showModal() closes with Esc by default (MDN).",
      "This dictionary's demo: pressing the layer or Esc closes it, and focus returns to the opening button. Even with 'remove layer color' turned on, the screen behind stays blocked.",
    ],
  },
  libraryNotes: {
    "radix:Dialog.Overlay": "A part of Dialog",
  },
};

export default term;
