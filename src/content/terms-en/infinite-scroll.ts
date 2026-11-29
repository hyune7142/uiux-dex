import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "infinite-scroll",
  tagline: "A list where the next batch is appended automatically when you reach the end",
  summary:
    "A pattern that automatically loads the next batch and appends it below when you get close to the end of a list. You can keep scrolling down and browsing without turning pages, but it is easy to lose your current position and hard to reach the footer.",
  usage: [
    "Suits screens for aimless, continuous browsing, such as social feeds and photo browsing. It does not suit screens for finding or comparing something (Nielsen Norman Group).",
    "The footer (company info, customer support) keeps getting pushed down, so put important links somewhere else too.",
    "As a middle ground, instead of appending automatically, let people press a 'Load more' button to append — this reduces the position and footer problems.",
  ],
  confusables: [
    { slug: "pagination", diff: "Pagination changes pages when you press a number, and each page has its own URL. Infinite scroll keeps appending within one page when you reach the end." },
    { slug: "back-to-top", diff: "A back to top button is a helper button that takes you back to the top in one move on a page made long by infinite scroll." },
    { slug: "load-more", diff: "With load more, the next batch is appended only when the user presses the button, so they can reach the footer (Nielsen Norman Group). Infinite scroll appends automatically when you reach the end." },
    { slug: "pull-to-refresh", diff: "Pull to refresh loads new items at the top when you pull down from the top of a list. Infinite scroll appends the following items when you reach the bottom." },
    { slug: "virtual-list", diff: "List virtualization 'renders' only the visible ones among the rows you already have; infinite scroll 'loads' more data at the end. They are sometimes used together." },
    { slug: "feed", diff: "A feed is a 'structure' of posts with the same shape following one another; infinite scroll is one 'way' of loading it (it's still a feed if you load with a load more button)." },
  ],
  wrong: [
    { text: "Put page numbers below the list", slug: "pagination", why: "You get pagination, where you press numbers to change pages." },
    { text: "Auto-load when scrolled to the end", why: "It tends to produce a list that just appends, without a loading indicator, screen reader announcements or handling of the end. Mention the announcements and end handling too." },
  ],
  anatomy: {
    markup: ["Place an empty sentinel element at the end of the list and watch whether it's visible with IntersectionObserver (lighter than scroll events).", "Append only at the bottom so the position of items already seen doesn't shift when new ones are added."],
    aria: ["While loading, set aria-busy=\"true\" on the list, and when done announce how many were appended with role=\"status\".", "For a list of articles, you can use the WAI-ARIA feed pattern (role=\"feed\" + an article for each)."],
    keyboard: ["Keyboard users should also trigger loading when they reach the end with Tab or scrolling. If appending automatically is hard, provide a 'Load more' button.", "With the feed pattern, PageDown/PageUp move to the next and previous article."],
  },
};

export default term;
