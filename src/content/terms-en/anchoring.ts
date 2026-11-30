import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "anchoring",
  tagline: "The first number you see becomes a reference that pulls later judgments toward it",
  summary:
    "A cognitive bias where the first number you see (the anchor) becomes the reference point, pulling later estimates and judgments toward it. It works even when the anchor is a completely unrelated number. It was first set out by Tversky & Kahneman (1974, Science).",
  usage: [
    "The original experiment: after seeing a number from a spinning wheel (10 or 65), people were asked to estimate 'the percentage of African countries in the United Nations' — the group that saw 10 gave a median of 25%, and the group that saw 65 gave 45% (Tversky & Kahneman, 1974).",
    "On screen, a sale price next to a struck-through regular price, suggested donation amount buttons, and the default value of an input become anchors (Nielsen Norman Group). A pricing table that shows the expensive plan first works on the same principle.",
    "Defaults and first numbers really do move users' judgments, so set them honestly — making a discount look bigger with an inflated 'regular price' is deceptive design (a dark pattern).",
  ],
  confusables: [
    { slug: "framing-effect", diff: "Framing is when choices change based on how the same fact is told (90% success / 10% failure); anchoring is when the first number you see pulls later estimates toward it." },
    { slug: "default-effect", diff: "The default effect is leaving a preset value as it is without changing it; anchoring is when the first number you see pulls later estimates toward it. A default number in an input works as both." },
    { slug: "priming", diff: "Priming is when a stimulus you saw first activates related thoughts and responses in general ahead of time; anchoring is the bias where the first number you see becomes the reference point for later numeric judgments. This dictionary's note." },
    { slug: "availability-heuristic", diff: "The availability heuristic is estimating frequency or probability from examples that come to mind easily; anchoring is when the first number you see becomes the reference point for numeric estimates. Both came from Tversky and Kahneman's research (availability 1973, anchoring 1974)." },
  ],
  wrong: [
    { text: "Reword the discount as something like '90% left'", slug: "framing-effect", why: "That's framing, telling the same fact differently. Anchoring deals with the reference number shown first." },
    { text: "List a high regular price so the discount looks big", why: "You end up with deceptive design that uses a regular price that never existed as an anchor. It can also run into consumer protection rules." },
  ],
  anatomy: {
    markup: [
      "It's a judgment principle, not a UI component. On screen it shows up in the order, size and defaults of the first numbers.",
      "Write a struck-through price with <s> or <del>, and put the words 'Regular price' next to it.",
    ],
    aria: [
      "Screen readers often don't announce strikethrough — make the meaning come through in text too, like 'Regular price $189.00, sale price $129.00'.",
      "Don't distinguish a discount by color or strikethrough alone (WCAG 1.4.1).",
    ],
    keyboard: ["There is no keyboard interaction. If you have suggested amount buttons, make Tab reach the custom amount input in the same order too."],
  },
};

export default term;
