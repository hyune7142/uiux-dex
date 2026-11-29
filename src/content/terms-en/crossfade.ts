import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "crossfade",
  tagline: "The old item disappears as the new one appears in the same spot",
  summary:
    "A transition in which, in the same spot, the old content fades out while the new content fades in, so the two briefly overlap as one changes into the other. It is common for photo slides, tab content and state changes. The default transition of the View Transitions API (::view-transition-old and ::view-transition-new) is also a crossfade. When the new item appears only after the old one has fully disappeared, Material Design calls it 'fade through', used when the two pieces of content are unrelated so the overlap does not look messy.",
  kinds: {
    parent: "Transitions that change by opacity",
    children: [
      { name: "Crossfade", note: "Disappearing and appearing at the same time — the two briefly overlap" },
      { name: "Fade through", note: "Appears after the old one has fully disappeared — no overlap, for unrelated content" },
    ],
  },
  usage: [
    "When a photo, image, tab content or icon (play ↔ pause) changes in the same spot.",
    "Crossfade if the two pieces of content look similar, fade through if they are unrelated (so the overlapping moment does not look blurry).",
    "When text-heavy content overlaps, the two texts briefly mix and are hard to read — keep it short (200–300ms) or use fade through.",
  ],
  confusables: [
    { slug: "fade-through", diff: "By Material's definition: in fade through, the new item appears after the old one has fully disappeared, so they do not overlap; in a crossfade, both change at the same time and briefly overlap. It is the same entry as the fade transition between top-level destinations that Fluent 2 and Material 3 call 'Top level'." },
    { slug: "view-transition", diff: "A view transition (View Transition API) shows a crossfade by default when nothing is specified (MDN). Crossfade is the name of the effect; view transition is the browser tool that renders it." },
    { slug: "fade-in", diff: "A fade in only makes one item appear. A crossfade makes the new item appear in the same spot while the old one disappears." },
    { slug: "fade-out", diff: "A fade out only makes one item disappear. In a crossfade the new item overlaps and appears in the meantime, so it becomes a 'change'." },
    { slug: "shared-element-transition", diff: "A shared element transition links two screens as the same element moves and resizes. A crossfade keeps the position and changes only opacity — in View Transitions, unnamed parts crossfade and named elements move as shared elements." },
    { slug: "card-flip", diff: "A card flip turns the card over to its back; a crossfade overlaps as one disappears and the other appears. Android says a crossfade is \"also known as a dissolve\" and covers it in the same guide as the card flip." },
  ],
  wrong: [
    { text: "Make the photos slide over", slug: "carousel", why: "You get a carousel (slide transition) that pushes sideways. If it changes in place by overlapping, it is a crossfade." },
    { text: "Make the photo appear gradually", slug: "fade-in", why: "Only the new photo may appear while the old one vanishes abruptly. Say 'make the old one disappear while the new one appears at the same time'." },
  ],
  anatomy: {
    markup: [
      "Stack the two elements in the same cell (the same grid row and column, or position: absolute). Old one opacity 1→0, new one 0→1, over the same time.",
      "View Transitions: document.startViewTransition(() => change) — crossfade by default. The duration is the animation-duration of ::view-transition-old(root) and ::view-transition-new(root).",
      "For fade through, give the new item an animation-delay equal to the old item's duration.",
    ],
    aria: [
      "Remove the old content after the transition or set aria-hidden — so the two are not read together.",
      "An opacity transition is not motion, so it is usually fine even under the reduced motion setting (keep it short).",
    ],
    keyboard: ["There is no keyboard interaction. If the changed content held focus, do not leave focus on the element that disappeared."],
  },
  libraryNotes: {
    "swiftui:CrossFadeNavigationTransition": "iOS 27+ — limited to navigation transitions",
  },
};

export default term;
