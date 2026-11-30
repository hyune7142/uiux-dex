import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "responsive-spacing",
  tagline: "Change spacing steps depending on screen size",
  summary:
    "Using different spacing in the same place depending on screen size. GOV.UK splits its spacing scale in two and says \"The responsive spacing scale adapts based on screen size\" — wider than the tablet breakpoint (640px) it uses the 'large screen' values, and the smallest units (0 to 3) are the same on every screen. Fluent says that in responsive scenarios you should \"consider changing the spacing within components, patterns, and layouts to fit the scale of various devices\". Carbon says its spacing tokens themselves don't change value with screen size, but that skipping one or two steps of the scale at breakpoints is fine (e.g. $spacing-05 at 1440px, $spacing-03 at 768px).",
  table: {
    head: ["Spacing unit (GOV.UK)", "Small screens", "Large screens (over 640px)"],
    rows: [["0 to 3", "0 · 5 · 10 · 15px", "Same"], ["4", "15px", "20px"], ["6", "20px", "30px"], ["8", "30px", "50px"], ["9", "40px", "60px"]],
  },
  usage: [
    "Carbon: skip one step (or several) of the spacing scale at breakpoints (e.g. $spacing-05 at 1440px, $spacing-03 at 768px). GOV.UK: keep the step the same and let that step's value change with screen size (unit 8: 30px on small screens, 50px on large screens).",
    "Leave small gaps (like the one between an icon and its text) the same when the screen changes (GOV.UK: units 0 to 3 are the same on every screen).",
    "Fluent: don't apply consistent spacing mechanically — use spacing as a tool for creating consistency.",
  ],
  confusables: [
    { slug: "spacing-scale", diff: "A spacing scale is the list of values you can use, and responsive spacing is the rule for picking a different step from that list depending on screen size." },
    { slug: "fluid-typography", diff: "Fluid typography changes font size continuously with screen width, while responsive spacing changes spacing in steps at each breakpoint (GOV.UK, Carbon) — the difference is continuous vs. stepped (this dictionary's note)." },
    { slug: "responsive-layout", diff: "A responsive layout changes the arrangement (number of columns, order), and responsive spacing changes the size of the gaps within the same arrangement." },
  ],
  wrong: [
    { text: "Use vw for spacing so it grows with the screen", why: "The sources switch to preset values at breakpoints — Carbon skips steps of the scale, and GOV.UK gives each step a small-screen and a large-screen value. Name the steps so off-scale values don't pile up." },
  ],
  anatomy: {
    markup: ["Change only the value of the spacing variable at the breakpoint, like @media (min-width: 641px) { --space-section: 64px; } (this dictionary's note). GOV.UK provides responsive spacing helpers."],
    aria: ["Even when you shrink spacing on narrow screens, don't let pressable elements get too close together (this dictionary's note)."],
    keyboard: ["It's a layout rule, so keyboard behavior doesn't change."],
  },
};

export default term;
