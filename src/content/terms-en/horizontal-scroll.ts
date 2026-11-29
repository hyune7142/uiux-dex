import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "horizontal-scroll",
  tagline: "A row of cards you swipe sideways, snapping to each card",
  summary:
    "A list that lays cards out in one row and lets you swipe sideways through the overflow. CSS scroll snap (scroll-snap-type, scroll-snap-align) makes it stop exactly at a card edge when you let go. Showing the rightmost card half cut off gives a cue that 'there is more'. Nielsen Norman Group (Katie Sherwin, 2014) says people don't readily discover sideways scrolling and particularly dislike it on desktop, so use it only for content where seeing part is enough, such as photo collections, don't hide important content in it, and provide always-visible arrows and keyboard navigation along with it.",
  usage: [
    "Lists that save space and are fine to show only partly, like 'Recommended' or 'Recently viewed' shelves on an app home, or a row of filter chips.",
    "It doesn't advance on its own; the user swipes through it — unlike a carousel that rotates one slide at a time. Make it visible how many there are, which one you're on, and where the end is.",
    "On desktop, provide always-visible previous/next buttons (sideways scrolling with a mouse is hard), and put content people must see in a vertical list.",
  ],
  confusables: [
    { slug: "carousel", diff: "A carousel is a widget that swaps slides one at a time, centered on previous/next and dot indicators, and may autoplay. A horizontal scroll list shows several cards at once and the user swipes through it directly." },
    { slug: "card-grid", diff: "A card grid wraps rows to the width and spreads all cards out downward. A horizontal scroll list uses one row only and hides the rest to the side." },
    { slug: "scroll-snap", diff: "Scroll snap is the CSS behavior (scroll-snap-type) that makes a sideways list come to rest aligned to a card. A horizontal scroll list is the list arrangement itself." },
    { slug: "scrollbar", diff: "A scrollbar is the bar that shows scroll position in any direction; a horizontal scroll list is an arrangement you move through sideways." },
  ],
  wrong: [
    { text: "Show the products in a carousel", slug: "carousel", why: "You easily get slides that show one at a time and advance automatically. If it's a row of several cards you swipe yourself, it's a 'horizontal scroll list'." },
    { text: "Make it infinite scroll sideways", slug: "infinite-scroll", why: "You get behavior that loads the next batch automatically when you reach the end. If it's a list of a fixed few items you swipe sideways, say 'horizontal scroll + scroll snap'." },
  ],
  anatomy: {
    markup: [
      "On the <ul>: display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; on each <li>: flex: 0 0 160px; scroll-snap-align: start.",
      "Button movement uses element.scrollBy({ left: card width }) — turn off behavior: 'smooth' when reduced motion is set.",
    ],
    aria: [
      "Give the scroll area tabindex=\"0\" + role=\"region\" + aria-label so it can take keyboard focus and screen readers read its name.",
      "Make previous/next buttons disabled at the ends. If they use only arrow images, give them names with aria-label.",
    ],
    keyboard: [
      "With focus on the list, ←/→ scroll it sideways (browser default). If the cards inside are links, Tab moves through them in order and scrolls each into view automatically.",
      "Previous/next buttons use Enter or Space.",
    ],
  },
};

export default term;
