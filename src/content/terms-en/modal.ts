import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "modal",
  tagline: "A dialog that blocks the screen behind it and makes you answer first",
  summary:
    "A dialog that blocks the screen behind it (a modal dialog). You cannot interact with the content behind it until you close the window or answer. It usually appears in the center of the screen, but 'modal' refers not to a position but to the property of blocking what is behind.",
  usage: [
    "When the user must stop what they are doing and answer first, as in a delete confirmation.",
    "To take a short input (such as renaming) without leaving the current screen.",
    "It interrupts the flow, so use it only when stopping is truly necessary. Do not use it for things that only need to be announced.",
  ],
  confusables: [
    { slug: "scale-in", diff: "Scale in is the motion of a modal appearing by growing from a slightly smaller size (Atlassian 95%, Material Design 2 80%). The modal is the window (component) itself." },
    { slug: "bottom-sheet", diff: "Unlike a centered modal dialog, a bottom sheet slides up from the bottom. A bottom sheet that blocks what is behind is also modal (a modal bottom sheet)." },
    { slug: "popup", diff: "'Popup' is a loose word covering everything from a new browser window to a small overlapping window. A window that blocks what is behind is called a modal." },
    { slug: "popover", diff: "A popover appears attached next to the element that was pressed and does not block what is behind." },
    { slug: "alert", diff: "An alert is a modal just for warnings and confirmations, so clicking outside does not close it. A modal has broader uses, such as input." },
    { slug: "dialog", diff: "Modal is one property of a dialog. The precise name is 'modal dialog', and there are also modeless dialogs that do not block what is behind." },
    { slug: "confirm", diff: "A confirm is a modal that asks yes/no before an action runs. Modal is the property of blocking what is behind, so it has other uses too, such as input forms." },
    { slug: "command-palette", diff: "A command palette is a lightweight modal with only a search field and a list of commands; it opens with a shortcut and closes quickly with Esc." },
    { slug: "lightbox", diff: "A lightbox is a modal specialized for showing photos large and moving between them." },
    { slug: "side-sheet", diff: "A side sheet is a panel attached to the side, not the center, that covers only part of the content. A modal floats in the center and stops the flow." },
    { slug: "backdrop", diff: "A backdrop is the translucent layer laid behind a modal that covers the rest of the screen. The modal is the window itself, and what actually blocks the content behind is not the layer but the inert state that showModal() creates (MDN)." },
    { slug: "cookie-banner", diff: "The GOV.UK cookie consent banner is a region at the top of the page (role=\"region\"), so it does not block the content behind. A modal blocks what is behind and makes you answer first." },
    { slug: "figure-ground", diff: "Figure-ground is the perceptual principle (contrast, shadow, a darkened background) that makes a modal look like it floats in front; a modal is the window component that actually blocks what is behind and takes a response." },
    { slug: "nagging", diff: "Nagging is a dark pattern that keeps interrupting with the same request even after you decline. Shown as a modal, the same request blocks you and demands an answer every time you try to do something — this dictionary's note." },
  ],
  wrong: [
    { text: "Show a popup", slug: "popup", why: "You can't tell whether you'll get a new window, a modal or a tooltip. If it's a centered window that blocks what's behind, say modal." },
    { text: "Show a confirmation window from the bottom", slug: "bottom-sheet", why: "You get a bottom sheet. If it's a window that asks in the center, say modal." },
  ],
  anatomy: {
    markup: [
      "Open a <dialog> with showModal() (or role=\"dialog\" aria-modal=\"true\").",
      "Buttons inside <form method=\"dialog\"> close the window without any script.",
    ],
    aria: [
      "Use aria-labelledby to connect the window's title as its name.",
      "While it is open, the screen behind must be blocked from interaction and reading (showModal() or inert).",
    ],
    keyboard: [
      "On open, focus moves to the first element in the window, and Tab and Shift+Tab cycle only within the window.",
      "Esc closes it, and on close focus returns to the button that opened the window.",
    ],
  },
};

export default term;
