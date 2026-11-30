import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "holy-grail-layout",
  tagline: "Nav | main | aside, three columns between a header and a footer",
  summary:
    "A full-page frame with a header at the very top, a footer at the very bottom, and three columns between them: a menu on the left, the main content in the middle and a supplementary column on the right. The side columns have fixed widths and only the main content in the middle stretches, and the footer sticks to the bottom of the screen even when the content is short. Its \"wide applicability\", \"along with its considerable difficulty, is what has earned the layout the title of Holy Grail\" (Matthew Levine, A List Apart 2006 — putting the main content first in source order was also a goal). Today it takes a few lines of CSS Grid's grid-template-areas.",
  usage: [
    "Wide screens that always have supplementary information on both sides of the main content, such as docs sites (table of contents on the left · content · 'on this page' contents on the right) or shopping lists (filters on the left · products · ads on the right).",
    "On narrow screens, stack everything in a single column in source order, and collapse the menu or move it into a drawer.",
    "If there's no supplementary column, a two-column sidebar layout is enough.",
  ],
  confusables: [
    { slug: "sidebar-layout", diff: "A sidebar layout has two parts: one menu strip + the main content. A holy grail layout is a five-region page frame that also has a header, a footer and two side columns." },
    { slug: "footer", diff: "A footer is the single region at the very bottom of the page. A holy grail layout is the frame for the whole page, including the footer, and keeping the footer at the bottom of the screen even with short content is one of its conditions." },
    { slug: "sticky-footer", diff: "A sticky footer (Pancake Stack) keeps the footer at the bottom of the screen with just three rows: header, content and footer. A holy grail layout is that frame plus the two side columns (web.dev)." },
  ],
  wrong: [
    { text: "Make a three-column grid", slug: "grid-system", why: "You only get a grid of three equal-width columns. If you need a header, a footer and fixed-width side columns, say 'holy grail layout'." },
    { text: "Use a left sidebar layout", slug: "sidebar-layout", why: "You only get two parts, menu + content, so the right supplementary column and the whole-page frame are missing." },
  ],
  anatomy: {
    markup: [
      "<header> <nav> <main> <aside> <footer> inside <body>. On the wrapping element: display: grid; grid-template-columns: 220px 1fr 220px; grid-template-rows: auto 1fr auto; min-height: 100dvh.",
      "If you place things with grid-template-areas, the narrow-screen arrangement only needs the areas line changed.",
    ],
    aria: [
      "These five elements become landmarks (banner, navigation, main, complementary, contentinfo), so screen reader users can skip between regions.",
      "Only one main per page. If the source order and the visual order differ too much, keyboard users get confused — if you use an order that puts the main content first, check it together with a 'Skip to main content' link.",
    ],
    keyboard: ["The arrangement itself has no keyboard interaction. Check that Tab goes header → menu → content → aside → footer, in the visual order (WCAG 2.4.3)."],
  },
};

export default term;
