import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "closure",
  tagline: "We fill in gaps and see a complete shape",
  summary:
    "The principle that people perceive even a shape with missing parts as a complete object by filling in the gaps. NN/g defines it as \"people will fill in blanks to perceive a complete object whenever an external stimulus partially matches that object\", and IxDF describes \"a natural inclination to perceive incomplete or fragmented visual elements as a complete object\". It is one of the principles the Gestalt psychologists first identified (along with proximity and similarity) (NN/g).",
  usage: [
    "Often used in logos and icons — the PBS and Major League Baseball logos, and the Google Slides shape icon with a circle overlapping a square (NN/g). Still, test whether users recognize what a simple icon means, and give it a clear label (NN/g).",
    "Signaling there's more: showing only part of the next item in a carousel signals that there is more to the side to swipe to (NN/g — The Decision Lab also gives the example of partial images cut off at the left and right of a slider). If the visible slice is too small, it gets missed. NN/g cites a third button showing at about 40% the size of the other two as a good example.",
    "Conversely, if the first screen looks full, people don't realize there's more below — the 'illusion of completeness' (NN/g). However, the cut-off technique works well when screen sizes are predictable and is hard when window sizes vary (NN/g).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "The Gestalt principles are a set of principles about how we group what we see; closure is the one among them about seeing 'a complete shape by filling in gaps'." },
    { slug: "continuity", diff: "Continuity is following lines and paths as continuous even when parts are hidden; closure is filling in gaps to see a closed shape. IxDF writes that the two are closely related." },
    { slug: "pragnanz", diff: "Prägnanz is seeing something complex or ambiguous in its simplest interpretation; closure is filling in missing parts to see a complete shape." },
    { slug: "icon-button", diff: "An icon button is a button component with only an icon and no text; closure is the principle that lets people recognize the icon as a complete shape even when it's drawn with few lines. It still needs a name of its own (NN/g)." },
    { slug: "carousel", diff: "A carousel is a content component that shows only some of its items at a time; closure is the principle of showing part of the neighboring item to signal 'there's more' (NN/g, The Decision Lab)." },
  ],
  wrong: [
    { text: "Make the cards end exactly at the edge of the screen", why: "If the neighboring item isn't visible at all, there's no signal that there's more, and the illusion of completeness can occur (NN/g)." },
    { text: "Show just a sliver of the next card's edge", why: "If the visible slice is too small, it's easy to miss (NN/g)." },
  ],
  anatomy: {
    markup: [
      "It is not a UI component but a perceptual principle. On screen it shows up as icons and logos with broken lines, and the next item appearing cut off at the edge of a container.",
      "Peeking: make items inside a horizontal scroll container narrower than the container (e.g. flex-basis 70%) so the next item appears cut off.",
    ],
    aria: [
      "Give icon-only buttons a name (aria-label).",
      "This dictionary's note: the cut-off next item is only a visual signal — also convey in text how many more there are (e.g. '1 of 5').",
    ],
    keyboard: ["Don't make swiping the only way to page through; provide previous and next buttons. If paging is done by dragging, a single-pointer alternative is required (WCAG 2.5.7 Dragging Movements), and if the swipe is a path-based gesture, 2.5.1 Pointer Gestures also applies. Being able to page with the keyboard is 2.1.1 (Keyboard)."],
  },
};

export default term;
