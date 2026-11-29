import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "masonry-layout",
  tagline: "Cards of different heights staggered like bricks with no gaps",
  summary:
    "A layout that splits cards of equal width but varying height across several columns and attaches each card below whichever column is currently shortest, stacking them like bricks with no vertical gaps. Because it does not align rows, it is used to show many items of different lengths, such as photos and pins. The CSS standard is still experimental: after a long syntax debate it was settled in CSS Grid Level 3 under the name 'Grid Lanes' (display: grid-lanes), and per the MDN compatibility table (as of 2026-11) it is supported from Safari 26.4, in Firefox only in pre-release builds, and not yet in stable Chrome or Edge.",
  usage: [
    "Many cards of varying height where order does not matter much, such as photo collections, inspiration boards, and recipe or article previews.",
    "There are two alternatives available today. CSS columns (column-count) is simple but fills column 1 top to bottom, then column 2, breaking left-to-right reading order. JavaScript (e.g. the Masonry library) computes the shortest column for each card and keeps left-to-right order, but must recompute when images load late. When using grid-lanes, wrap it in @supports and fall back to an ordinary grid.",
    "For lists where order matters (newest first, rankings) or products that need comparing, a card grid with aligned rows is better. To separate content of different weight by size, use a bento grid.",
  ],
  confusables: [
    { slug: "bento-grid", diff: "A bento grid is a single composition that aligns rows and columns and enlarges only a few tiles. A masonry layout has same-width cards that differ only in height, staggered with no rows." },
    { slug: "card-grid", diff: "A card grid matches heights row by row, so rows stay straight even if gaps appear. A masonry layout gives up rows to remove vertical gaps." },
    { slug: "magazine-layout", diff: "A magazine layout is a spread where an editor sets the position and size of each article. A masonry layout automatically fills same-width cards into the shortest column." },
    { slug: "grid-system", diff: "A grid system is a design framework that creates alignment lines with columns, gutters and margins. A masonry layout is one arrangement that uses those columns but deliberately does not align the horizontal lines (rows)." },
    { slug: "image-gallery", diff: "An image gallery is a photo collection component; a masonry layout is one way of staggering those photos." },
  ],
  wrong: [
    { text: "Make it a card grid like Pinterest", slug: "card-grid", why: "You get a straight grid with heights matched row by row, leaving gaps under short cards." },
    { text: "Stack the photos in a bento grid", slug: "bento-grid", why: "You get a lunchbox shape with only a few tiles enlarged to two cells. For same-width cards that differ only in height, say 'masonry layout'." },
  ],
  anatomy: {
    markup: [
      "Standard (experimental): display: grid-lanes; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px.",
      "Alternatives: columns: 3 + break-inside: avoid on cards (fills column by column), or JavaScript that places each card in the shortest column.",
      "For a list, <ul>/<li>; each card is an <article>.",
    ],
    aria: [
      "Screen readers and Tab follow document order — choose a method where visual order (left to right) and document order do not diverge (WCAG 1.3.2, 2.4.3). The columns method reads top to bottom visually, so do not use it for lists where order matters.",
      "Give images alt text. If card heights change after images load, the layout shifts, so set width and height (aspect ratio) in advance.",
    ],
    keyboard: ["The layout itself has no keyboard interaction. If cards are links, check that Tab does not zigzag (that it matches visual order)."],
  },
  libraryNotes: {
    "mui:Masonry": "Lab",
  },
  sourceTitles: {
    "https://www.w3.org/TR/css-grid-3/": "CSS Grid Layout Module Level 3 (W3C draft)",
  },
};

export default term;
