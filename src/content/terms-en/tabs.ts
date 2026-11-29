import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "tabs",
  tagline: "Pick a label to switch the content panel shown in the same spot",
  summary: "Several content panels stacked in the same spot, with one chosen and shown by its label (tab). Only one panel is visible at a time, and the page does not change.",
  usage: [
    "To split content about the same thing, like 'Description | Reviews | Q&A' on a product page.",
    "When panels don't need to be compared with each other. If they must be seen together, lay them out on one page.",
    "Keep tab names short, usually 2–6 tabs. If it is a set of links to other pages, it is navigation, not tabs.",
  ],
  confusables: [
    { slug: "segmented-control", diff: "Tabs switch between different content panels; a segmented control changes a value (sort order, unit) of the same content." },
    { slug: "carousel", diff: "Tabs let you pick the panel you want directly by its label; a carousel is flipped through in order." },
    { slug: "accordion", diff: "An accordion expands content downward when a heading is pressed, and several can be open at once. Tabs show only one in the same spot." },
    { slug: "bottom-tab-bar", diff: "A bottom tab bar is the app's main menu fixed at the bottom of the screen (moves between pages); tabs switch content panels within one screen." },
    { slug: "breadcrumb", diff: "A breadcrumb is a path that goes back up the levels of the site structure; tabs switch sideways between content panels at the same level." },
  ],
  wrong: [
    { text: "Make sort tabs", slug: "segmented-control", why: "If only a value changes, a segmented control is right. Tabs switch content panels." },
    { text: "Let people flip through the details like tabs", slug: "carousel", why: "You may get a carousel that slides sideways. If you pick by label, say tabs." },
  ],
  anatomy: {
    markup: ["role=\"tab\" buttons inside role=\"tablist\"; each tab points to its own role=\"tabpanel\" with aria-controls.", "Each panel gets the tab name through aria-labelledby. Panels not shown are hidden."],
    aria: ["Only the selected tab has aria-selected=\"true\"; the rest are false.", "Only the selected tab has tabindex=0; the rest are -1 (roving tabindex)."],
    keyboard: ["Tab: entering the tab list focuses the selected tab; Tab again moves into the panel.", "←/→: previous/next tab (wraps from the end to the start); Home/End: first/last tab."],
  },
  libraryNotes: {
    "swiftui:TabView": "A tab bar that switches the app's whole screen (a bottom tab bar on iPhone). Not tabs that switch content panels within one screen",
  },
};

export default term;
