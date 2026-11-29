import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "pagination",
  tagline: "Splitting a long list into pages that people move between by number",
  summary:
    "A way of splitting a long list into pages of a set number of items and letting people move between them with 'Previous · 1 2 3 · Next' links below the list. People can tell roughly where they are and how much there is in total, and it is easy to come back to a particular page.",
  usage: [
    "When what people look for is clear and they need to remember where they were and come back, as with search results, message boards or order history.",
    "Each page needs its own address (?page=3) for sharing, back and refresh to work.",
    "For a feed people browse endlessly, use infinite scroll; in between, there is also the approach of pressing a 'Load more' button to append the next batch.",
  ],
  confusables: [
    { slug: "infinite-scroll", diff: "With infinite scroll the next batch attaches on its own when you reach the end; with pagination you press a number to change pages." },
    { slug: "carousel", diff: "The dots (●○○) under a carousel also show 'which one', but they flip slides in one spot; pagination splits a whole list into pages." },
    { slug: "breadcrumb", diff: "A breadcrumb is a path up the levels of the site structure (Home › Appliances); pagination moves sideways through the pages of one list." },
    { slug: "page-indicator", diff: "A page indicator shows only the position in a short paged screen with unnumbered dots. Pagination moves through a long list with numbered buttons." },
    { slug: "load-more", diff: "Load more appends the next batch below the current list, so the items already seen remain. Pagination swaps the list shown when a page number is pressed." },
  ],
  wrong: [
    { text: "Load more automatically when the end of the list is reached", slug: "infinite-scroll", why: "You get infinite scroll, which makes it hard to come back to a particular page or reach the footer." },
    { text: "Show the pages as dots at the bottom", slug: "carousel", why: "You get a carousel's dot indicator, so the page number isn't shown." },
  ],
  anatomy: {
    markup: ["A <ul> list inside <nav aria-label=\"Pagination\">, each page an <a href=\"?page=N\">.", "Hide (or disable) 'Previous' and 'Next' on the first and last pages."],
    aria: ["aria-current=\"page\" on the current page's link.", "Links that are just numbers can get added visually hidden text so they are heard as, e.g., 'Page 3'."],
    keyboard: ["They are all ordinary links, so Tab reaches them in order and Enter navigates.", "After changing pages, move focus to the list heading so it isn't left at the bottom."],
  },
};

export default term;
