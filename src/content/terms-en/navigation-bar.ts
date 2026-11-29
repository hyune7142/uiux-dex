import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "navigation-bar",
  tagline: "The title, back and action bar at the top of each app screen",
  summary:
    "A bar at the very top of each app screen holding 'this screen's title', 'Back' on the left, and on the right action icons for this screen (search, edit, more). Apple HIG calls it a 'navigation bar'; Material 3 calls it a 'top app bar'. It looks similar to a header, but a header is the logo and main menu strip that is the same on every page of a website, while a navigation bar changes with each screen and tells 'where you are now and how to go back'. In Material 3, plain 'navigation bar' means the tab row at the bottom of the screen (bottom tab bar), so saying 'top app bar' to an AI is more precise.",
  usage: [
    "On a screen one level in, like an app's detail or settings screen: '‹ Back' on the left, the screen title in the middle, 1–2 actions on the right.",
    "Up to 2–3 action icons. If there are more, gather them into a More (⋮) menu.",
    "On list screens it sometimes starts with a large title that collapses to a small title as you scroll (large title / small title).",
  ],
  confusables: [
    { slug: "header", diff: "A header is the logo and main menu strip that is the same on every page of a website. A navigation bar is a bar whose title, back and actions change on each app screen." },
    { slug: "bottom-tab-bar", diff: "A bottom tab bar moves between the app's main sections (Home, Search, Profile) at the bottom of the screen. Material 3 calls this the 'navigation bar', so the names overlap. The title bar at the top is the 'top app bar'." },
    { slug: "toolbar", diff: "A toolbar is a group of tools for the content you are editing now. A navigation bar centers on the screen title and back, with only a few actions alongside." },
    { slug: "back-link", diff: "A back link is a single link placed on its own at the top of a web step-by-step page, before <main> (GOV.UK). A navigation bar's back button is part of the app screen's title bar." },
    { slug: "page-header", diff: "A page header is the title, breadcrumb and action area at the top of a web page (Atlassian). It does a similar job to the navigation bar, the title bar of an app screen — this dictionary's note." },
  ],
  wrong: [
    { text: "Make a header for the detail screen", slug: "header", why: "You get a website-wide header with a logo and main menu, missing the per-screen title and back. For the bar at the top of an app screen, say 'top app bar'." },
    { text: "Add a navigation bar (Material)", slug: "bottom-tab-bar", why: "In Material 3 you get the bottom tab row. For the title bar at the top, say 'top app bar'." },
  ],
  anatomy: {
    markup: [
      "Inside <header>: a back button (or link) · the screen title · a group of action buttons. If the screen is the page, the title is <h1>.",
      "Icon-only buttons get a name with aria-label (Back, Share, More).",
    ],
    aria: ["A <header> in an app screen becomes a banner landmark when it is outside <main>. Only one per screen.", "The back button's name says where it goes, like 'Back' or 'Back to list'."],
    keyboard: ["Tab order is back → action buttons. The title doesn't take focus.", "Press buttons with Enter or Space. More follows the menu button rules (↑/↓, Esc)."],
  },
  libraryNotes: {
    "swiftui:NavigationStack + .navigationTitle(_:) + .toolbar(content:)": "Inside a NavigationStack",
    "compose:NavigationBar": "Compose's NavigationBar is a bottom tab bar. The title bar at the top of the screen is TopAppBar",
  },
};

export default term;
