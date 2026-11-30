import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "shared-element-transition",
  tagline: "The same element moves position to connect two screens",
  summary:
    "An effect that connects a screen transition by having an element present on both screens change position and size — like tapping a small photo in a list and having that photo grow and move into the place of the large photo on the detail screen. The user doesn't lose track of 'the thing they just tapped'. On the web, with the View Transitions API you give the elements the same view-transition-name and the browser measures their positions in the two states and moves them (same-document transitions are supported in all major browsers since Firefox 144 in October 2025); when building it yourself you use the FLIP method, measuring the first position, putting it back there in reverse and then releasing it. Material Design calls the related variant in which a whole container such as a card grows into the next screen a 'container transform', and this dictionary's card → detail window works that way too.",
  usage: [
    "When the same thing is on both screens, such as list → detail (photo, card, album cover) or mini player → full-screen player.",
    "Move only one element (two at most). Change the rest quietly with a crossfade.",
    "300–500ms on a decelerating curve. With the reduced-motion setting, substitute a crossfade or an instant change.",
    "Apple SwiftUI's zoom transition (navigationTransition(.zoom(sourceID:in:))) \"zooms the appearing view from a given source view\" — on the shared element side, continuing from the tapped source. Motion calls connecting two elements layoutId ('Shared layout animations').",
  ],
  confusables: [
    { slug: "view-transition", diff: "A view transition is a browser API (a tool), and a shared element transition is one effect made with that tool by giving an element a view-transition-name." },
    { slug: "crossfade", diff: "A crossfade changes only opacity in the same place. In a shared element transition, the element moves position and size — in View Transitions only named elements move, and the rest crossfade." },
    { slug: "list-detail", diff: "A list-detail layout places the list and the detail side by side on one screen. A shared element transition is the movement of the chosen item 'when moving' from the list to the detail." },
    { slug: "layout-animation", diff: "A layout animation (FLIP) moves an element whose position changed within one screen from its old place to its new one. A shared element transition connects the same element across two screens." },
  ],
  wrong: [
    { text: "Make it zoom in when going to the detail", why: "You tend to get a zoom of the whole screen (Apple SwiftUI's zoom transition is on the shared element side, zooming from the tapped source). To move only the tapped photo into its place on the detail, say 'shared element transition'." },
    { text: "Smooth screen transition", slug: "crossfade", why: "You only get a crossfade in which the whole screen blends over. You have to specify the element that connects them." },
  ],
  anatomy: {
    markup: [
      "View Transitions: view-transition-name: hero-photo on the same element in both states (a name unique in the document) → document.startViewTransition(() => change the screen).",
      "For multi-page apps, @view-transition { navigation: auto; } in both pages' CSS.",
      "Building it yourself (FLIP): first position (getBoundingClientRect) → after changing to the final position, put it back at the first position with transform: translate and scale, then release it to none.",
    ],
    aria: [
      "When the transition ends, move focus to the new screen's heading (and back to the tapped item when returning).",
      "With prefers-reduced-motion: reduce, ::view-transition-group(*) { animation: none; } or a short crossfade (WCAG 2.3.3).",
    ],
    keyboard: ["There is no keyboard interaction. The same transition happens when opening with Enter, and focus movement must not be blocked during the transition."],
  },
  libraryNotes: {
    "swiftui:.navigationTransition(.zoom(sourceID:in:)) + .matchedTransitionSource(id:in:)": "iOS 18+",
  },
};

export default term;
