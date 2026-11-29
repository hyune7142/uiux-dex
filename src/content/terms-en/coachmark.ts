import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "coachmark",
  tagline: "Usage hints laid over the screen that point out 'tap here'",
  summary:
    "A usage hint for first-time users: a translucent layer covers the screen, one real button is lit up, and a note says 'this is where you ~'. When several are shown one after another, it is also called a 'product tour'. Nielsen Norman Group recommends keeping them short and using them only for a single unfamiliar feature that really needs it, because people close them quickly and rarely read them.",
  usage: [
    "To introduce, once, a feature you cannot discover just by looking at the screen, such as a gesture (swiping).",
    "One at a time, one or two sentences. A tour of more than 5 steps is not remembered — always offer Skip.",
    "If a hint is needed because there is no visible name, fix the screen (names, labels) first. A coach mark is hard to see again.",
  ],
  confusables: [
    { slug: "tooltip", diff: "A tooltip is a one-line name that appears every time the user hovers or focuses. A coach mark is shown first by the app to point out a feature, and does not appear again once closed." },
    { slug: "popover", diff: "A popover is a small window the user opens by clicking. A coach mark is shown first by the app and dims the rest of the screen to draw the eye to one spot." },
    { slug: "onboarding", diff: "Onboarding is a separate multi-step guide flow before entering the actual screen. A coach mark points at one button on top of the actual screen." },
  ],
  wrong: [
    { text: "Add a tooltip to each button to explain it", slug: "tooltip", why: "You get labels that only appear on mouse hover, so first-time visitors don't notice the features." },
    { text: "Show a guide popup when they first arrive", slug: "popup", why: "An explanation window appears in the middle of the screen, so it's unclear what it refers to. To point at a button directly, use a coach mark." },
  ],
  anatomy: {
    markup: [
      "A dimming layer + an empty hole around the highlighted target (outline, box-shadow) + a bubble next to the target.",
      "Inside the bubble: a counter (1/3), title and description, 'Skip' and 'Next' buttons.",
    ],
    aria: [
      "The bubble is role=\"dialog\" + aria-labelledby. The target can be tied to the description with aria-describedby.",
      "While the layer is up the screen behind can't be clicked, so focus also stays inside the bubble.",
    ],
    keyboard: ["Focus 'Next' on open; Tab cycles within the bubble. Esc equals Skip, and at the end focus returns to where it started."],
  },
  libraryNotes: {
    "swiftui:TipView, .popoverTip(_:arrowEdge:action:)": "TipKit — no translucent layer covering the screen",
  },
};

export default term;
