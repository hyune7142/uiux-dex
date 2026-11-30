import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "sticky-footer",
  tagline: "A layout that keeps the footer at the bottom of the screen even with short content",
  summary:
    "A layout where the footer stays at the bottom of the screen (viewport) even when the page content is shorter than the screen height, and is pushed down below the content when the content is long. The MDN layout cookbook (Sticky footers) lists these two as requirements, and shows a solution that makes the wrapping element a single-column grid with a minimum height of 100% and grid-template-rows: auto 1fr auto (header · content · footer), and a solution with flexbox (column direction, content flex-grow: 1). web.dev (Una Kravets, 'Ten modern layouts in one line of CSS') calls the same one-liner the 'Pancake Stack', says it is commonly called a sticky footer, and says it's used on both websites and apps (in mobile apps the footer is often a toolbar). Despite the name, it is not a fixed bottom bar that floats on screen while you scroll — when the content is long, the footer only becomes visible at the very end (MDN's second requirement).",
  usage: [
    "When you want the footer at the bottom of the screen even on pages with short content (sign-in, errors, empty lists) — this dictionary's note.",
    "Of the three rows, header · content · footer, only the content row (1fr) takes the remaining space (MDN, web.dev).",
    "The MDN example uses min-height: 100% on the wrapping element, and says that for a whole page you can also give <body> min-height: 100vh and use it as the grid container.",
  ],
  confusables: [
    { slug: "footer", diff: "A footer is the information area at the very bottom of a page itself (what it holds). A sticky footer is the layout that keeps that footer at the bottom of the screen even when the content is short (where it is placed)." },
    { slug: "sticky-header", diff: "A sticky header stays attached to the top of the screen and follows you as you scroll. A sticky footer doesn't follow you — it touches the bottom of the screen only when the content is short, and when it's long you have to scroll to the very end to see it (MDN's requirements)." },
    { slug: "holy-grail-layout", diff: "The holy grail layout is a page frame with three columns, menu | content | secondary, between a header and footer. In the same article, web.dev explains the holy grail as the sticky footer (Pancake Stack) with sidebars added on both sides." },
  ],
  wrong: [
    { text: "Fix the footer to the bottom of the screen", why: "You may get a bottom bar with position: fixed that always floats, even as you scroll. To attach it to the bottom only when the content is short, say 'sticky footer (auto 1fr auto)'." },
    { text: "Make the footer follow along like the header", slug: "sticky-header", why: "You get a fixed bar that follows the scroll. Despite the similar name, a sticky footer doesn't follow you." },
  ],
  anatomy: {
    markup: [
      "On the wrapping element (or <body>): display: grid; grid-template-rows: auto 1fr auto; a minimum height of 100% (or 100vh) — children in the order <header> <main> <footer> (MDN).",
      "With flexbox: the wrapping element flex-direction: column, flex-grow: 1 on the content, flex-shrink: 0 on the header and footer (MDN's alternative).",
    ],
    aria: ["The layout only decides where things appear. A <header> or <footer> not placed inside another sectioning element (article · aside · main · nav · section) becomes a banner or contentinfo landmark (APG Landmark Regions)."],
    keyboard: ["The layout itself has no keyboard interaction. Tab order follows the document order (header → content → footer)."],
  },
};

export default term;
