import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "scrollbar",
  tagline: "A bar at the edge showing there's more content and where you are now",
  summary:
    "A bar at the edge of a scrolling area that shows there's more content and where you are now. NN/g: hide scrollbars when all content is visible — if a scrollbar is showing, people assume there's more. Use your platform's standard scrollbars. Apple HIG: a scroll view shows a translucent scroll indicator when scrolling starts, and in macOS it's commonly called a scroll bar. MDN: the CSS scrollbars styling module changes the width and the track and thumb colors.",
  table: {
    head: ["CSS property (MDN)", "What it does"],
    rows: [
      ["scrollbar-width", "auto (platform default) · thin (thinner) · none (scrolling without a bar)"],
      ["scrollbar-color", "Thumb color and track color"],
      ["scrollbar-gutter", "Reserves room for the bar in advance so content isn't pushed when the bar appears"],
    ],
  },
  usage: [
    "NN/g's five guidelines: provide a scrollbar where content scrolls, hide it when everything is visible, use scrollbars that look like scrollbars, avoid horizontal scrolling on web pages, and put all important information above the fold.",
    "MDN: when styling, give the thumb and track enough contrast with the surrounding background, and make the hit area generous for people using touch.",
    "HIG: scroll indicators aren't always visible, so let content run halfway off the edge to show there's more.",
  ],
  confusables: [
    { slug: "horizontal-scroll", diff: "A horizontal scroll list is a layout you swipe sideways, while a scrollbar is a bar that shows the scroll position in any direction. NN/g says to avoid horizontal scrolling for whole web pages." },
    { slug: "page-indicator", diff: "A page indicator uses dots to show which page you're on in screens you flip one page at a time, while a scrollbar uses a bar to show the position in continuous scrolling. HIG says to use a page control for page-by-page scrolling." },
  ],
  wrong: [
    { text: "Remove the scrollbar", why: "With scrollbar-width: none, people don't know there's more, and NN/g says to provide a scrollbar where content scrolls. To change only thickness and color, say 'style it thin'." },
    { text: "Make a custom scrollbar", why: "A bar redrawn with divs needs dragging, the wheel and the keyboard rebuilt, and NN/g recommends standard scrollbars. Change only the color and thickness of the standard bar with CSS." },
  ],
  anatomy: {
    markup: ["The browser draws the bar on a box with overflow: auto. To style it, use scrollbar-width, scrollbar-color and scrollbar-gutter (MDN)."],
    aria: ["Standard scrollbars need no ARIA. A hand-drawn bar would need role=\"scrollbar\", aria-controls and aria-valuenow (this dictionary's note — which is why you use the standard bar)."],
    keyboard: ["When the scroll box has focus, the arrows, Page Up/Down and Home/End scroll it. If there are no focusable elements inside, give the box tabindex=\"0\" and a name (this dictionary's note)."],
  },
  libraryNotes: {
    "shadcn:ScrollArea": "An area that layers a styled bar over native scrolling",
    "radix:ScrollArea": "An area that layers a styled bar over native scrolling",
    "swiftui:.scrollIndicators(_:axes:)": "Only sets show or hide",
    "compose:nonInteractiveScrollbar": "A display-only bar — it can't be dragged",
  },
};

export default term;
