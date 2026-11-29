import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "load-more",
  tagline: "A button at the end of a list that appends the next batch when pressed",
  summary:
    "A pattern that places a 'Load more' button at the end of a list and, each time it is pressed, appends the next batch below on the same screen. Carbon Design System (the Load more section of Loading) says it is used to expand a partially shown list or a list populated from a database, loading data in batches one after another. The accessibility section on the same page says screen readers should announce loading, busy, paused and failed states. Nielsen Norman Group (Kate Moran, 2022) says that, unlike infinite loading, a Show more button only brings the next batch when the user presses it, so they can reach the footer; that a large button is easier to press than small page numbers; and that it is good for mobile users trying to save on data. It says to communicate the total count, how many have been loaded so far and how many remain, to remove the button and show only the total when there is nothing more, and to preserve the user's place when they view a product and come back. It says traditional pagination is better where there are very many products.",
  usage: [
    "Small to medium-sized lists (Nielsen Norman Group). For very large lists, pagination.",
    "Show the total and the number loaded together, as in 'Showing 6 of 24', and remove the button when done (Nielsen Norman Group).",
    "Announce loading to screen readers (Carbon).",
  ],
  confusables: [
    { slug: "pagination", diff: "Pagination swaps the list when you press a page number. Load more appends the next batch below the current list, so the items you've already seen stay in place." },
    { slug: "infinite-scroll", diff: "Infinite scroll appends automatically when you reach the end. With load more, nothing is appended until the user presses the button, so they can reach the footer (Nielsen Norman Group)." },
    { slug: "progressive-disclosure", diff: "ui-patterns.com gives a simple 'Show more' link as the simplest form of progressive disclosure. Progressive disclosure is the broad principle of deferring less-used features and information; the load more in this entry is a button that loads the next batch of a list." },
    { slug: "virtual-list", diff: "List virtualization decides how many of the loaded rows to render; a load more button decides when to load more." },
  ],
  wrong: [
    { text: "Automatically load more when the end of the list is reached", slug: "infinite-scroll", why: "You get infinite scroll, which makes the footer hard to reach. To load on a press, say 'load more button'." },
    { text: "Put page numbers below the list", slug: "pagination", why: "You get pagination, where the list changes page by page. To append, say 'load more'." },
  ],
  anatomy: {
    markup: ["List <ul> → 'Showing 6 of 24' <p> → 'Load more' <button> (removed once everything is loaded)."],
    aria: [
      "In this dictionary's demo: while loading, the list has aria-busy=\"true\", and the loading state and number loaded are read out with role=\"status\".",
      "In this dictionary's demo: once loading finishes, focus moves to the first newly appended item so the user doesn't get lost where the button was.",
    ],
    keyboard: ["Tab to 'Load more' and press Enter or Space."],
  },
  libraryNotes: {
    "antd:List (loadMore)": "List is slated for deprecation (to be replaced by Listy)",
  },
  sourceTitles: {
    "https://ui-patterns.com/patterns/ProgressiveDisclosure": "ui-patterns.com — Progressive Disclosure (Show more link)",
  },
};

export default term;
