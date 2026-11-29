import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "bento-grid",
  tagline: "A layout of rounded tiles in different sizes fitted together like bento box compartments",
  summary:
    "A layout of rounded rectangle tiles of different sizes fitted together without gaps, like the compartments of a Japanese lunch box (bento). Large tiles are the stars and small tiles the side items, so importance shows through size alone. It is a style that spread widely from Apple's product pages.",
  usage: [
    "To show content of different weights at a glance, as in an intro section summarizing several product features on one screen, or the first screen of a dashboard.",
    "If every cell is a list of equal weight (products, posts), a card grid of repeated same-size cells is right.",
    "On narrow screens the tiles stack in one column, so mark them up so the large → small tile order matches the reading order.",
  ],
  confusables: [
    { slug: "card-grid", diff: "A card grid is a list of repeated same-size cards; a bento grid is a single composition that divides importance with tiles of different sizes." },
    { slug: "hero", diff: "A hero is a single intro area at the very top of the first screen; a bento grid is a way of laying out several pieces of content in tiles. Bento is often used for the features section below a hero." },
    { slug: "masonry-layout", diff: "In masonry, cards of the same width differ only in height and stack staggered without horizontal rows. A bento grid aligns rows and columns and enlarges only a few tiles." },
    { slug: "magazine-layout", diff: "A magazine layout is a page of articles with headline, image and summary, sized differently by editorial importance. A bento grid summarizes features in tiles with short names." },
    { slug: "dashboard-layout", diff: "A dashboard layout is a type of screen for checking real numbers and charts daily. A bento grid is a layout method, sometimes borrowed for arranging dashboard tiles." },
  ],
  wrong: [
    { text: "List the features in a card grid", slug: "card-grid", why: "Same-size cards come out in rows, so it isn't clear which one is the star." },
    { text: "Lay it out with Masonry", slug: "masonry-layout", why: "You get a Pinterest-like layout where cells differing only in height stack staggered vertically. For a lunch-box shape with aligned rows and columns, it's a bento grid." },
  ],
  anatomy: {
    markup: ["display: grid + grid-template-columns: repeat(4, 1fr). Large tiles get grid-column: span 2; grid-row: span 2.", "Each tile is an <article> or <li>. Keep visual order the same as document order (don't reorder with grid)."],
    aria: ["Screen readers read in document order — mark up the large tile first.", "Text on tiles keeps 4.5:1 contrast even over a background image."],
    keyboard: ["The layout itself has no key handling. If tiles are links, Tab order must match the visible order (left → right, top → bottom) (WCAG 2.4.3)."],
  },
};

export default term;
