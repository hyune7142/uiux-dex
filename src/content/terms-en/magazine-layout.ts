import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "magazine-layout",
  tagline: "A page with one lead story large and the rest across several columns",
  summary:
    "An editorial arrangement that, like a magazine or newspaper page, divides the screen into several columns, puts one lead story large (wide column, large image, large headline) and places the remaining stories in smaller columns at varying sizes. The key is that editors decide each story's position and size by importance, so it is used on news and blog home pages. On the web you draw the page regions with CSS Grid's grid-template-areas and can split long body text with CSS multi-column (columns).",
  usage: [
    "When showing many stories at once in order of importance, as on news, blog or shopping-feature home pages.",
    "Mark up in the order lead story → main stories → the rest. On narrow screens they stack into one column in that order.",
    "Splitting body text into several columns is awkward on the web because once it exceeds the screen height you have to scroll up and down — use multi-column only for short text.",
  ],
  confusables: [
    { slug: "bento-grid", diff: "A bento grid summarizes features with same-style rounded tiles fitted into cells. A magazine layout is a page of stories with headlines, images and summaries whose size and column width vary by editorial importance." },
    { slug: "zigzag-layout", diff: "A zigzag layout stacks image-and-text rows downward, alternating left and right. A magazine layout divides one screen into several columns and shows several stories at once." },
    { slug: "masonry-layout", diff: "Masonry automatically fills same-width cards into the shortest column. In a magazine layout, editors decide the lead story's position and size." },
  ],
  wrong: [
    { text: "Lay out the articles in a bento grid", slug: "bento-grid", why: "You get a composition of text-less rounded tiles, leaving too little room for article headlines and summaries." },
    { text: "List the articles in a card grid", slug: "card-grid", why: "Every article comes out the same size, so the lead story doesn't stand out." },
  ],
  anatomy: {
    markup: [
      "display: grid; grid-template-areas: \"lead lead side\" \"a b c\". Each story is an <article> containing a headline (h2/h3), image and summary.",
      "Use columns: 2; column-gap: 32px only when splitting short body text.",
    ],
    aria: [
      "Screen readers read in document order — mark up the lead story first and don't scramble the order with grid (WCAG 1.3.2).",
      "Use heading elements for story headlines so users can skip by heading.",
    ],
    keyboard: ["The arrangement itself has no key interaction. The Tab order of story links must match the visual order (lead story → side → below) (WCAG 2.4.3)."],
  },
  sourceTitles: {
    "https://developer.apple.com/design/human-interface-guidelines/layout": "Apple HIG — Layout (arranging by importance)",
  },
};

export default term;
