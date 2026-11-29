import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "bottom-tab-bar",
  tagline: "Three to five main destinations fixed to the bottom of the screen",
  summary: "The main menu bar fixed to the very bottom of a phone screen. It moves between three to five major sections (Home, Search, Me and so on) in a single tap, and the section you are in is highlighted.",
  usage: [
    "When an app has three to five top-level sections people move between often. It sits at the bottom where the thumb reaches, so it is fast.",
    "Pair each icon with a short label (an icon alone blurs the meaning).",
    "If there are many sections, use a bottom tab bar together with a hamburger menu or drawer.",
  ],
  confusables: [
    { slug: "fade-through", diff: "Fade through (a top-level transition) is the transition that swaps destinations chosen from the bottom tabs with a fade instead of a slide (bottom tabs and the navigation bar are Material Design 2 and 3 examples; in Material the new screen comes in after the previous one has fully faded out). The bottom tab bar is the component it belongs to." },
    { slug: "tabs", diff: "A bottom tab bar moves between the app's major sections; tabs only switch content panels within one screen." },
    { slug: "sticky-header", diff: "A bottom tab bar is an app menu fixed to the bottom of the screen; a sticky header is a site header fixed to the top." },
    { slug: "hamburger-menu", diff: "A bottom tab bar keeps the main menu always visible; a hamburger menu hides the menu and expands it on demand." },
    { slug: "floating-action-button", diff: "A floating action button performs one action, such as 'Create', rather than navigating; a bottom tab bar moves between the app's sections." },
    { slug: "navigation-bar", diff: "Material 3 calls the bottom tab bar a 'navigation bar', so the names collide. On iOS, the navigation bar is the title-and-back row at the top of the screen (the top app bar)." },
    { slug: "side-navigation", diff: "On wide screens, the same sections move from bottom tabs to a navigation rail or side navigation on the left." },
    { slug: "serial-position-effect", diff: "The serial position effect is the principle that the first and last items in a sequence are remembered better; a bottom tab bar is a row of navigation buttons laid out in such a sequence. Laws of UX advises placing key actions at the far left and right of navigation." },
    { slug: "safe-area", diff: "The safe area is the inner region kept clear so the tab bar isn't covered by the home indicator or rounded corners (a rule); the bottom tab bar is the tab row placed on top of it (a component)." },
  ],
  wrong: [
    { text: "Put tabs at the bottom", slug: "tabs", why: "You get role=\"tablist\" tabs that behave like panel switching rather than page navigation." },
    { text: "Use a hamburger for the menu", slug: "hamburger-menu", why: "Even sections people visit often get hidden and need an extra tap." },
  ],
  anatomy: {
    markup: [
      "A list of links (<a>) inside <nav aria-label>. It is not the tabs pattern (role=\"tab\") — because it navigates between pages.",
      "position: fixed; bottom: 0 plus spacing below the content, and env(safe-area-inset-bottom) for the iPhone home indicator.",
    ],
    aria: ["aria-current=\"page\" on the link for the current section.", "Icons are aria-hidden; the name comes from the visible label."],
    keyboard: ["Same as ordinary links: Tab to move, Enter to navigate."],
  },
  libraryNotes: {
    "compose:NavigationBar + NavigationBarItem": "ShortNavigationBar is also available",
  },
};

export default term;
