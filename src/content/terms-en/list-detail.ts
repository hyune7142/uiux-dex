import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "list-detail",
  tagline: "Two panes: pick from the list on the left and its content shows on the right",
  summary:
    "An arrangement that splits the screen into a list pane and a detail pane, so when you pick an item from the list, its content appears immediately in the pane beside it. It's the basic structure of apps where you scan a list and open items one by one, such as mail, messaging, contacts and file management, and Material Design 3 defines it as one of its three 'canonical layouts' (list-detail, feed, supporting pane). On wide screens the two panes sit side by side; on narrow screens only the list or the detail is visible — picking an item goes to the detail, and Back returns to the list. Apple calls the same structure a 'split view' and says to always keep the currently selected item highlighted.",
  usage: [
    "Apps where you go back and forth through a list checking several items in a row (mail, conversations, order management, settings).",
    "Keep the currently open item highlighted in the list to show how the two panes relate. When the detail pane is empty, show an empty state such as 'Select an item'.",
    "Always design the narrow-screen transition: picking an item shows the detail full screen + a '← List' back button, and on returning, focus goes to the picked item.",
  ],
  confusables: [
    { slug: "split-screen", diff: "A split screen divides two regions of different nature in half, like brand image | form, and neither changes the other. In list-detail, the content on the right changes according to what you pick in the list on the left." },
    { slug: "sidebar-layout", diff: "A sidebar is a menu for choosing a section of the app (Inbox, Sent). The left side of list-detail is a data list (each individual message). Mail apps use three panes: sidebar + list + detail." },
    { slug: "shared-element-transition", diff: "A shared element transition is the motion where, on a narrow screen, the picked item moves into the detail position 'while going' from list → detail. List-detail is an arrangement." },
    { slug: "data-table", diff: "A data table compares several items' attributes in columns. The list side of list-detail is sometimes built as a table." },
    { slug: "splitter", diff: "A splitter is a component placed between the list and detail panes so users can change the ratio. List-detail is the arrangement of those two panes." },
    { slug: "detail-screen", diff: "A details page is a single screen, separate from the list, filled with just one item. List-detail places the list and the detail side by side on one screen." },
  ],
  wrong: [
    { text: "Split the screen in half", slug: "split-screen", why: "You get two unrelated regions split half and half. If picking from a list changes the side next to it, say 'list-detail (master-detail)'." },
    { text: "Open a detail modal when a list item is clicked", slug: "modal", why: "The detail covers the list, so you have to close and open it every time you view another item in a row." },
  ],
  anatomy: {
    markup: [
      "display: grid; grid-template-columns: 360px 1fr. The list is links or buttons inside a <ul>, and the detail is a region starting with a heading (h2).",
      "On narrow screens only one pane is visible, and the state (the picked item) is kept in the URL so it survives Back and reload.",
    ],
    aria: [
      "aria-current=\"true\" on the picked item (\"page\" if it's a link that changes the URL).",
      "When an item is picked, move focus to the detail heading or announce it. On narrow screens, when returning to the list, put focus back on the picked item.",
    ],
    keyboard: [
      "Tab through the list items and pick with Enter. On narrow screens, return with the 'List' button (or the browser's Back).",
      "To make the list move with the arrow keys, separately provide the listbox role and the APG key rules.",
    ],
  },
};

export default term;
