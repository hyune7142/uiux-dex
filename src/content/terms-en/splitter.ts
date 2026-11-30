import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "splitter",
  tagline: "A bar between two panes you drag or move with the arrow keys to resize them",
  summary:
    "The bar on the boundary of a window split into two panes. Dragging it or moving it with the keyboard makes one pane larger and the other smaller. APG calls it a window splitter, \"a moveable separator between two sections, or panes, of a window\"; Ant Design calls it Splitter (\"Resizable split panel layout\"); shadcn/ui calls it Resizable (\"Accessible resizable panel groups and layouts with keyboard support.\"). In APG the bar is a focusable role=\"separator\" that reports the primary pane's size with aria-valuenow (the minimum is often 0 and the maximum often 100).",
  usage: [
    "When users should freely drag to set the size of two panes (Ant).",
    "You can set a minimum and maximum size for each pane (Ant min, max).",
    "It can split horizontally or vertically (Ant and shadcn orientation).",
    "APG divides splitters into variable ones that move to any position and fixed ones that toggle between two positions, and fixed ones don't use arrow keys.",
  ],
  confusables: [
    { slug: "divider", diff: "A divider is a line between groups of content and doesn't move. A splitter is a focusable separator that you drag or move with the arrow keys to resize the two panes (APG)." },
    { slug: "slider", diff: "A slider is an input for picking a value. A splitter also reports its position with aria-valuenow, but that value is the size of the two panes." },
    { slug: "list-detail", diff: "A list-detail (master-detail) layout is a two-pane layout of a list and details. A splitter is the part placed between such panes to let people change their ratio." },
  ],
  wrong: [
    { text: "Add a divider in the middle", slug: "divider", why: "You get a line that doesn't move. To resize by dragging, say 'splitter (window splitter)'." },
    { text: "Split the screen", slug: "split-screen", why: "You may get a fixed half-and-half layout. If users should change the ratio, also say 'splitter'." },
  ],
  anatomy: {
    markup: [
      "A focusable bar element between the two panes (tabindex=\"0\"). The primary pane's size changes with the bar's value.",
      "shadcn/ui Resizable is built on react-resizable-panels, and orientation sets horizontal or vertical.",
    ],
    aria: [
      "role=\"separator\" (a focusable separator works as a widget — APG). aria-valuenow = the current position, aria-valuemin = when the primary pane is smallest, aria-valuemax = when it's largest (APG).",
      "Give it the same name as the primary pane (aria-labelledby or aria-label), and point to the primary pane with aria-controls (APG). This dictionary's demo is a vertical bar, so it has aria-orientation=\"vertical\".",
    ],
    keyboard: [
      "←/→ (vertical bar) or ↑/↓ (horizontal bar): move the bar. Enter: collapse the primary pane, or if it's collapsed, restore it to its previous position (APG).",
      "Optional keys Home, End: make the primary pane smallest or largest (APG). This dictionary's demo also supports Home and End, moves 10% at a time, has a maximum of 70%, and lowers it on narrow screens so the body pane remains (aria-valuemax too).",
      "F6 (move between panes), an optional key only in APG, isn't in this demo.",
    ],
  },
  libraryNotes: {
    "swiftui:HSplitView, VSplitView": "macOS only",
  },
};

export default term;
