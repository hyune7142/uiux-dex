import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "feed",
  tagline: "A flow of same-shaped posts and items that continues as you scroll",
  summary:
    "A structure in which same-shaped posts, articles or products continue endlessly and new ones are added as you scroll. W3C APG: a feed is a section of a page that automatically loads new sections of content as the user scrolls, and it is a 'structure', not a widget. MDN: a dynamic scrollable list in which articles are added to or removed from either end of the list as the user scrolls. Android: a layout that places content elements of equal rank in a grid so people can see a lot of content quickly. ui-patterns.com: an activity stream is a real-time feed that gathers social activity in one place.",
  usage: [
    "Screens where content of equal rank continues endlessly, such as social media updates, news lists and product recommendations.",
    "APG: each post is an article and the whole is role=\"feed\" — a screen reader can skip post by post in reading mode and load new posts.",
    "Provide a way to reach the footer and links after the feed (Control+End) (APG).",
  ],
  confusables: [
    { slug: "infinite-scroll", diff: "Infinite scroll is the 'method' of loading more at the end, and a feed is the 'structure' of same-shaped posts continuing. A feed is often loaded with infinite scroll, but it's still a feed if it uses a load-more button." },
    { slug: "card-grid", diff: "A card grid is a layout that places cards in a grid, and a feed is a flow to which new posts keep being added. Android sometimes lays a feed out as a grid." },
    { slug: "timeline", diff: "A timeline is a record that lines up one subject's events in chronological order, and a feed is a flow that gathers posts from many sources and keeps showing them in succession." },
    { slug: "virtual-list", diff: "List virtualization is a performance technique that renders only the visible rows, and a feed is a structure for what is shown. Long feeds are sometimes rendered with list virtualization." },
  ],
  wrong: [
    { text: "Add infinite scroll", slug: "infinite-scroll", why: "Only the loading method gets attached, and the post structure (the article and feed roles) may be left out. If you want the structure of the whole screen, say 'feed'." },
    { text: "Make a timeline", slug: "timeline", why: "You may get a record component with dots along a date line. For a screen where posts continue like social media, say 'feed'." },
  ],
  anatomy: {
    markup: ["role=\"feed\" (aria-labelledby if there's a visible title) > an <article> for each post (APG)."],
    aria: ["On each article, aria-labelledby (title), aria-describedby (body, recommended), aria-posinset, aria-setsize (-1 if unknown). While adding or removing posts, aria-busy=\"true\" on the feed, and always false when done (APG)."],
    keyboard: ["APG recommends: Page Down next post, Page Up previous post, Control+End first element after the feed, Control+Home first element before the feed."],
  },
};

export default term;
