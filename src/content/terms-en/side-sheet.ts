import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "side-sheet",
  tagline: "A panel that slides in from the side with details or settings for this screen",
  summary: "A panel that slides in from the side of the screen (usually the right) to show details, filters or edit fields for what you are looking at. You can view or edit the details of one row on the side while the list stays in place. There is the modal side sheet, which dims and blocks the screen behind, and the standard side sheet, which sits alongside without blocking. It looks similar to a navigation drawer that holds a menu, but what it holds is 'supporting content for the current screen', not a 'navigation menu'.",
  usage: [
    "To view or edit the details of a row pressed in a list or table (without changing pages).",
    "To lay out supporting settings such as filters or properties beside a wide screen.",
    "On narrow screens such as phones, switch to full screen or a bottom sheet.",
  ],
  confusables: [
    { slug: "drawer", diff: "A navigation drawer is a panel from the side that holds the 'site menu'. A side sheet also comes from the side but holds 'supporting content' for the current screen, such as details or filters." },
    { slug: "bottom-sheet", diff: "A bottom sheet rises from the bottom and suits phones. A side sheet comes from the side and works well alongside the main content on wide screens." },
    { slug: "modal", diff: "A modal dialog floats in the center of the screen and stops the flow. A side sheet is attached to the side and covers only part of the content, and the standard type does not even block the screen behind." },
  ],
  wrong: [
    { text: "Order details drawer", slug: "drawer", why: "You may get a navigation drawer (usually on the left) holding the site menu. If it shows details on the side, it's a 'side sheet'." },
    { text: "Order details modal", slug: "modal", why: "A window appears in the center of the screen and covers the table. To pin it to the side and check while looking at the table, it's a 'side sheet'." },
  ],
  anatomy: {
    markup: ["Modal type: open a <dialog> with showModal() and pin it to the right edge at full height. Standard type: an <aside> beside the main content.", "Header (title, close) + content (scrolls) + a bottom button row if needed (Save, Cancel)."],
    aria: ["Name the window by pointing aria-labelledby at its heading.", "On the element that opens it, aria-haspopup=\"dialog\" (modal type) or aria-expanded and aria-controls (standard type)."],
    keyboard: ["Modal type: on open focus moves inside, Tab stays inside, Esc closes and returns focus to the opening element.", "Standard type: do not trap focus. Collapse it with the close button."],
  },
  libraryNotes: {
    "swiftui:.inspector(isPresented:content:)": "Intended for a property-inspector panel attached as a right-hand column (becomes a sheet on narrow screens)",
  },
};

export default term;
