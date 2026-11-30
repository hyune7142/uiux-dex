import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "responsive-layout",
  tagline: "The same HTML switching to different layouts by screen width",
  summary:
    "A way for the same page to change its layout with screen size, so three columns on a wide screen become two on a tablet and one on a phone. Nielsen Norman Group (Amy Schade, 'Responsive Web Design (RWD) and User Experience') says it sends the same HTML to every device and changes the look with CSS, uses different designs above and below breakpoints, and that breakpoints are commonly based on browser width. It says that elements fitting isn't enough — it must be usable at every size — and that you should test on multiple devices. Another article from the same company (Kelley Gordon, 'Breakpoints in Responsive Design') calls a breakpoint the screen size at which the design changes to a different layout, says practitioners commonly use 2–3, and says that at the change the left menu often collapses under a hamburger icon, the right column merges into the main content, and the number of cards per row changes. MDN (Responsive web design) calls the point where a media query kicks in and the layout changes a breakpoint, calls building the single column for narrow screens first and adding columns on wider screens mobile first, and recommends setting breakpoints in relative units rather than specific device sizes. It differs from adaptive design, where the server detects the device and sends different HTML (Nielsen Norman Group).",
  kinds: {
    parent: "Ways to fit the screen size",
    children: [
      { name: "Responsive", note: "The same HTML for every device, with CSS changing the layout at each breakpoint (Nielsen Norman Group)" },
      { name: "Adaptive", note: "The server detects the requesting device and sends a different set of HTML for each device (Nielsen Norman Group)" },
    ],
  },
  usage: [
    "Practitioners commonly use 2–3 breakpoints (Nielsen Norman Group). Set the values where the content starts to look bad, in relative units (MDN).",
    "Decide what content and features to hide on small screens based on knowing your users and their needs (Nielsen Norman Group).",
    "Don't just check that it fits — test that it's usable at every size, and on slow connections too (Nielsen Norman Group).",
  ],
  confusables: [
    { slug: "grid-system", diff: "A grid system is the layout framework of columns, gutters and margins. Nielsen Norman Group calls grids the foundation of layout and gives as a common example 4 columns on extra-small screens, 8 on small screens and 12 on medium and up — responsive is the way that framework and layout change with screen size." },
    { slug: "sidebar-layout", diff: "A sidebar layout is one layout: a menu strip + main content. Nielsen Norman Group gives the example of the left menu collapsing under a hamburger icon at a breakpoint — responsive is the rule by which such layouts change with screen size." },
    { slug: "fluid-typography", diff: "Fluid typography continuously changes the font size with screen width, while a responsive layout changes the arrangement (web.dev's responsive design course)." },
    { slug: "responsive-spacing", diff: "Responsive spacing changes the size of the spacing within the same layout to fit the screen, while a responsive layout changes the layout itself." },
  ],
  wrong: [
    { text: "Make a separate mobile version", why: "You may get different pages per device (adaptive, or a separate mobile site). To have the same HTML change with width, say 'responsive'." },
    { text: "Lay down a 12-column grid", slug: "grid-system", why: "You only get the column framework, without the rules for how the number of columns and the layout change at each width." },
  ],
  anatomy: {
    markup: [
      "A default layout for narrow screens (one column) → add wide-screen layouts with media queries such as @media (min-width: 40rem) { … } (MDN mobile first). MDN covers that <meta name=\"viewport\"> is needed for the document to display properly on phones.",
      "This dictionary's demo changes the width of the demo area instead of the actual window size and picks the layout from that width value (real pages use media queries).",
    ],
    aria: ["Keep the document order and Tab order the same when the layout changes — this dictionary's note.", "This dictionary's demo: changing the width announces the current width and layout with role=\"status\"."],
    keyboard: ["The layout itself has no key controls. In the demo, change the width slider with ←/→, and expand the collapsed menu with the 'Menu' button (Enter, Space)."],
  },
};

export default term;
