import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "page-indicator",
  tagline: "Small dots that tell you 'which page' you're on in a swipeable screen",
  summary:
    "A row of small dots, one per page, placed below a swipeable screen (a carousel, onboarding cards, a photo viewer), with only the current page's dot filled in. Apple HIG calls it a 'page control' and says to use it only for screens of the same kind that you page through in order, and not to let the number of dots grow too large. The dots are very small and hard to tap, so it's better to put 'previous/next' buttons or '2 / 5' text alongside them. If the dots are made tappable, they become buttons (or tabs) with names like 'Slide 3', as in the APG carousel.",
  usage: [
    "Screens with few pages (roughly under 10) that you page through in order, such as carousels, onboarding and photo viewers.",
    "The dots only show position; moving is handled by swiping and previous/next buttons. If the dots are tappable, widen the tap area to 24px or more.",
    "For many pages or a list without an order, use '2 / 20' text or pagination instead of dots.",
  ],
  confusables: [
    { slug: "carousel", diff: "A carousel is the whole widget that pages content sideways. A page indicator is the small part attached below it that only shows 'which page'." },
    { slug: "pagination", diff: "Pagination moves through a long list with page-number buttons (1 2 3 … 10). A page indicator shows the position in a short swipeable screen with unnumbered dots." },
    { slug: "onboarding", diff: "Onboarding is the whole first-run guidance flow. A page indicator is the dots below its cards that show which step of the guidance you're on." },
    { slug: "step-indicator", diff: "A step indicator is a process display where each step has a name and a done/current state. A page indicator shows only position, without names." },
    { slug: "scrollbar", diff: "A scrollbar shows the position in continuous scrolling with a bar, while a page indicator shows which page you're on with dots in a screen that pages one at a time (HIG: a page control for page-by-page scrolling)." },
  ],
  wrong: [
    { text: "Add pagination under the photos", slug: "pagination", why: "You get a row of '‹ 1 2 3 4 5 ›' number buttons. For small dots, say 'page indicator (dots)'." },
    { text: "Make a photo slide", slug: "carousel", why: "You get the whole paging widget, and the dots may or may not be there. If you need dots, say so separately." },
  ],
  anatomy: {
    markup: [
      "If it's display-only, the dots are aria-hidden decoration + hidden text '3 of 5'. If they're tappable, a <button> for each dot.",
      "Make the current dot different not only by color but also by shape (elongated) and size.",
    ],
    aria: [
      "Tappable dots: button name 'Photo 3', with aria-current=\"true\" on the current one. Like the APG tabbed carousel, they're sometimes built as tablist/tab.",
      "Even when the page changes, don't announce it every time during auto-rotation (aria-live=\"off\").",
    ],
    keyboard: ["If the dots are buttons, reach them with Tab and go to that page with Enter or Space. If they're tabs, move with ←/→."],
  },
  libraryNotes: {
    "compose:HorizontalPager + PagerState": "No dedicated component — draw the indicator yourself from PagerState",
  },
};

export default term;
