import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "scroll-snap",
  tagline: "Stopping exactly at set positions when scrolling ends",
  summary:
    "Making content come to rest at set positions (snap positions) when scrolling stops. MDN: CSS properties that define snap positions so that overflowing content in a scroll container snaps to those positions as the user scrolls. W3C CSS Scroll Snap: features that control panning and scrolling behavior with snap positions. web.dev gives paginated articles and image carousels as common examples.",
  table: {
    head: ["scroll-snap-type value", "Meaning (MDN)"],
    rows: [
      ["mandatory", "When scrolling stops, it always snaps to a snap position"],
      ["proximity", "It may snap to a snap position — the browser decides whether to"],
    ],
  },
  usage: [
    "In horizontally swiped card lists and carousels, so they don't stop with a card half cut off.",
    "Also used on screens that page vertically one screen at a time (this dictionary's note).",
    "Give the container scroll-snap-type and the children scroll-snap-align (MDN).",
  ],
  confusables: [
    { slug: "horizontal-scroll", diff: "A horizontal scroll list is a list you swipe sideways (a layout), and scroll snap is the behavior that makes that list stop aligned to positions." },
    { slug: "carousel", diff: "A carousel is a component you advance one slide at a time (including buttons, dots and auto-advance), and scroll snap is a CSS behavior that aligns scrolling to positions. web.dev gives carousels as a common example of snapping." },
    { slug: "smooth-scrolling", diff: "Smooth scrolling makes movement glide instead of jumping instantly, while scroll snap decides where it stops." },
  ],
  wrong: [
    { text: "Make it a carousel", slug: "carousel", why: "You get a carousel complete with previous/next buttons and auto-advance. If you only want swiping by hand to align to positions, say 'scroll snap'." },
  ],
  anatomy: {
    markup: ["Container: overflow + scroll-snap-type: x mandatory | proximity. Children: scroll-snap-align: start | center | end (MDN)."],
    aria: ["Snapping is a visual behavior, so no ARIA is needed. If it's a list, give it list structure (ul/li) and a name (this dictionary's note)."],
    keyboard: ["Moving with the arrow keys or Tab also aligns to snap positions. Don't leave the focused card off screen (this dictionary's note)."],
  },
};

export default term;
