import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "carousel",
  tagline: "Slides flipped through one after another in a single spot",
  summary: "A widget that shows several items (images, cards) in turn in the same spot. It has previous/next buttons and an indicator of which one is showing; if it advances on its own, it must have a pause button.",
  usage: [
    "To fit several product photos, or a few intro cards of similar weight, into a narrow space.",
    "People rarely look past the first slide — put important content on the first slide or outside the carousel.",
    "Auto-advancing is annoying because it changes while people are reading. If you use it, a pause button and pausing on focus or hover are required.",
    "Nielsen Norman Group notes that auto-forwarding carousels remove content before users with motor impairments can click it, move on before slow readers have finished, and, because they move, are easily mistaken for ads and ignored.",
    "In apps it is built as a 'pager' — Compose: HorizontalPager and VerticalPager to page content horizontally or vertically; SwiftUI: the page style of TabView is 'paged scrolling'. On the web, 'pager' often means pagination.",
  ],
  confusables: [
    { slug: "reduced-motion", diff: "Reduced motion removes or changes motion according to the device setting. Nielsen Norman Group notes that auto-forwarding carousels can make users with vestibular disorders dizzy." },
    { slug: "hero", diff: "A hero is a fixed intro area on the first screen; a carousel is a widget that flips through several slides. A carousel is sometimes placed inside a hero." },
    { slug: "tabs", diff: "Tabs let you pick a named panel; a carousel is flipped through in order." },
    { slug: "slider", diff: "A slider is an input where you drag a handle along a track to choose a value. Carousels are also called 'sliders', which is confusing — if it is a widget you flip through, say carousel." },
    { slug: "card-grid", diff: "A card grid lays out all its cards at once; a carousel flips through a few at a time in one spot." },
    { slug: "pagination", diff: "Pagination splits a long list into pages you move between by number; a carousel's dots (●○○) only show which slide is showing in one spot." },
    { slug: "marquee", diff: "A marquee is a single strip that just keeps flowing; a carousel advances one slide at a time, tells you which one is showing, and can be flipped manually." },
    { slug: "horizontal-scroll", diff: "A horizontal scroll list shows several cards at once, the user swipes it themselves, and it never advances on its own. A carousel swaps one slide at a time." },
    { slug: "lightbox", diff: "A lightbox appears large, covering the whole screen, only when a photo is tapped. A carousel flips sideways in its spot on the page." },
    { slug: "page-indicator", diff: "A page indicator is the small dots attached below a carousel that only tell which slide is showing. A carousel is the whole flipping widget." },
    { slug: "image-gallery", diff: "An image gallery shows all small photos at once and lets you pick one. A carousel flips one at a time in one spot." },
    { slug: "video-player", diff: "A video player plays one video over time. A carousel shows several slides in turn." },
    { slug: "testimonials", diff: "A testimonials section is an area that gathers customers' words. Primer describes placing testimonials together at the same size, up to 3–4 — turned into a carousel, only one is visible at a time." },
    { slug: "closure", diff: "Closure is the perceptual principle of filling in something partly visible as complete. In a carousel it is used to show the next item partly so people know there is more to the side (NN/g, The Decision Lab)." },
    { slug: "scroll-snap", diff: "Scroll snap is CSS behavior that makes manual scrolling stop aligned to a cell; a carousel is a component complete with buttons and indicator dots. web.dev gives carousels as a common example of snapping." },
  ],
  wrong: [
    { text: "Put a slide banner on the home page", slug: "hero", why: "It gets mixed up with a hero or banner, and what slides is left undecided. If it is a widget you flip through, say carousel." },
    { text: "Add a slider", slug: "slider", why: "You may get an input slider (range) for dragging to choose a value." },
  ],
  anatomy: {
    markup: ["<section aria-roledescription=\"carousel\" aria-label=\"Product photos\">", "Each slide: role=\"group\" aria-roledescription=\"slide\" aria-label=\"1 / 3\"", "Previous, next and auto-rotation buttons are real <button>s."],
    aria: [
      "aria-live=\"off\" while auto-rotating, \"polite\" when stopped — so it doesn't interrupt by announcing every change.",
      "The auto-rotation button's name matches its state ('Stop automatic slide show' / 'Start automatic slide show').",
    ],
    keyboard: ["Tab order: the auto-rotation button first, then previous/next and the content.", "Stop auto-rotation when focus is inside the carousel (WCAG 2.2.2)."],
  },
};

export default term;
