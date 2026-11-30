import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "virtual-list",
  tagline: "Drawing only the rows currently visible in a long list",
  summary:
    "A technique where, in a very long list, only the rows visible on screen are actually drawn, and the drawn range (the window) moves as you scroll. web.dev: list virtualization, or \"windowing\", is the concept of rendering only what's visible to the user; the elements rendered at first are a very small part of the whole, and the visible \"window\" moves as you scroll — improving both rendering and scrolling performance. Android Compose: components that compose and lay out only the items visible in the component's viewport (LazyColumn and others). SwiftUI LazyVStack: creates items only as needed.",
  usage: [
    "Places that slow down when drawn all at once, like tables, lists and chat histories with thousands of rows.",
    "If row height is fixed, the implementation is simple. If each row has a different height, they have to be measured as they're drawn (this dictionary's note).",
    "Rows that aren't drawn aren't caught by find in page (Ctrl+F) — decide whether to provide a separate search field (this dictionary's note).",
  ],
  confusables: [
    { slug: "infinite-scroll", diff: "Infinite scroll 'loads' more data when you reach the end, and a virtual list 'draws' only the visible ones among rows that are already there. The two are sometimes used together." },
    { slug: "load-more", diff: "A load more button decides when to load more data, and a virtual list decides how many of the loaded rows to draw." },
    { slug: "list", diff: "A list is the visible component, and a virtual list is a way of drawing that list when it's very long. They look the same." },
    { slug: "feed", diff: "A feed is a structure of what to show, and a virtual list is a performance technique that draws only the visible rows. A long feed is sometimes drawn as a virtual list." },
  ],
  wrong: [
    { text: "Make it infinite scroll", slug: "infinite-scroll", why: "It only loads more at the end, and the loaded rows keep piling up until it eventually slows down. To reduce the number drawn, say 'virtual list (windowing)'." },
    { text: "Split the list into pages", why: "The amount you can see at once shrinks. If you want to keep scrolling as it is and only want performance, say 'virtual list'." },
  ],
  anatomy: {
    markup: ["Outer scroll box (fixed height) > inner box as tall as the full height > only the visible rows, absolutely positioned or with empty space above and below (this dictionary's note)."],
    aria: ["Since some rows aren't drawn, convey the total count and position on the rows of role=\"list\" (or grid) with aria-setsize and aria-posinset (for tables, aria-rowcount and aria-rowindex) (this dictionary's note)."],
    keyboard: ["When moving with the arrow keys or Page Down, the focused row must be inside the drawn range — if the focused row disappears, focus is lost (this dictionary's note)."],
  },
};

export default term;
