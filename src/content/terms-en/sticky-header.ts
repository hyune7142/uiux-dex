import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "sticky-header",
  tagline: "A header that stays stuck to the top of the screen as you scroll",
  summary: "A header that stays at the very top of the screen even as you scroll. Menus and search remain within reach even on long pages, but it takes up screen height and can hide the focused element.",
  usage: [
    "When search or the main menu must always be usable in long lists and documents.",
    "Keep it short. On phones it takes up a lot of the screen, so it's sometimes hidden when scrolling down and shown when scrolling up.",
    "Set scroll-padding-top to the header's height so anchor links and keyboard focus aren't hidden beneath the header (WCAG 2.4.11).",
  ],
  confusables: [
    { slug: "header", diff: "A sticky header is a header that stays at the top as you scroll. A plain header scrolls up with the page and disappears." },
    { slug: "bottom-tab-bar", diff: "A bottom tab bar is an app menu fixed to the bottom of the screen; a sticky header is a site header fixed to the top." },
    { slug: "sticky-footer", diff: "Despite its name, a sticky footer doesn't follow the scroll — it only touches the bottom of the screen when the content is short (MDN). A sticky header stays at the top of the screen as you scroll." },
    { slug: "safe-area", diff: "The safe area is the distance that keeps a sticky header's text from being hidden by the notch or status bar, and the sticky header is the strip stuck inside it." },
    { slug: "sticky-section-header", diff: "A sticky section header is a group heading within a list that sticks only while its group is shown; a sticky header is the page's top header row sticking. Compose's stickyHeader is the sticky section header kind." },
  ],
  wrong: [
    { text: "Fix the header to the top", why: "It gets made with position: fixed, and the content below can slide under the header so its beginning is hidden. Say 'sticky' and the spacing too." },
    { text: "Make a header", slug: "header", why: "You get a regular header that disappears when you scroll. To keep it stuck, say 'sticky header'." },
  ],
  anatomy: {
    markup: ["position: sticky; top: 0 on the <header> — it takes up space in the document flow and doesn't cover the content below (unlike fixed).", "html { scroll-padding-top: header height } so anchors and focus aren't hidden."],
    aria: ["The header itself is the same as a regular header (the banner landmark if outside <main>).", "A focused element must not be hidden by the header (WCAG 2.4.11 Focus Not Obscured)."],
    keyboard: ["Keyboard interaction is the same as a regular header. As you Tab through the content below, check that the focused element doesn't hide behind the header."],
  },
  libraryNotes: {
    "compose:LazyListScope.stickyHeader": "A section heading within a list sticking, not the page's top header",
  },
};

export default term;
