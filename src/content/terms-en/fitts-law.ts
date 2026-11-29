import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "fitts-law",
  tagline: "The bigger and closer the target, the faster you hit it",
  summary:
    "A law stating that the time to move a hand or pointer to a target and press it grows with distance and shrinks as the target gets larger. Fitts (Paul M. Fitts, 1954) formulated it from an experiment of tapping alternately between bars. The formula is movement time = a + b·log2(2D / W) (D = distance, W = target width), so doubling the distance or halving the size adds one step to the time.",
  usage: [
    "Make frequently pressed buttons large and place them near where the hand is. Make the padding clickable too, not just the button text, to widen the pressable surface (Nielsen Norman Group).",
    "Screen edges and corners become practically infinitely large targets because the pointer cannot go past them — this is why operating systems put the menu bar and start button at the edges. On phones, the bottom area within thumb reach is the close spot.",
    "Minimum target size: WCAG 2.2 recommends 24×24 CSS px (2.5.8, AA) and 44×44 (2.5.5, AAA), and Apple HIG recommends 44×44pt. Buttons that are hard to undo, like Delete, are sometimes deliberately placed far away and small to prevent mistakes.",
  ],
  confusables: [
    { slug: "hicks-law", diff: "Hick's law is the time to decide what to press; Fitts's law is the time to move there and press after deciding." },
    { slug: "doherty-threshold", diff: "The Doherty threshold is the time the system takes to respond after a press; Fitts's law is the movement time it takes a person to press." },
    { slug: "floating-action-button", diff: "A floating button is a large button floating at the bottom within thumb reach — a typical shape that applies Fitts's law on screen, while Fitts's law is the principle that explains that placement." },
    { slug: "target-size", diff: "Minimum target size is an accessibility requirement that sets a lower bound on the size of what you press (WCAG 2.5.8 24×24 CSS px, etc.). NN/g cites Fitts's law as the reason small touch targets are slow." },
  ],
  wrong: [
    { text: "Cut down the options so people can choose faster", slug: "hicks-law", why: "The number of options affects the time to decide what to choose (Hick). The time to press is governed by size and distance (Fitts)." },
    { text: "Make the button respond faster when pressed", slug: "doherty-threshold", why: "Response speed after a press belongs to the Doherty threshold." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a design principle. On screen it shows up as target size (min-width, min-height, padding), position (position: fixed at the bottom, edges) and spacing (gap).",
      "Even if the icon is small, enlarge the pressable surface — give the button padding or widen a transparent hit area with ::after.",
    ],
    aria: [
      "WCAG 2.5.8 (minimum target size, AA): targets must be at least 24×24 CSS px or have enough spacing around them.",
      "For people with tremors or motor impairments, small targets are not just 'slow' but impossible to press.",
    ],
    keyboard: ["Fitts's law is a law of pointer and finger operation. With a keyboard, the cost is the number of Tab presses rather than distance, so put frequent actions early in the Tab order and make the focus outline clearly visible."],
  },
};

export default term;
