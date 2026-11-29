import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "proximity",
  tagline: "Things close together are seen as one group",
  summary: "The Gestalt principle that elements close together are seen as one group. Laws of UX defines it as \"Objects that are near, or proximate to each other, tend to be grouped together,\" and NN/g as \"Items close together are likely to be perceived as part of the same group — sharing similar functionality or traits.\" It is one of the principles the Gestalt psychologists discovered first (along with similarity and closure) (NN/g).",
  usage: [
    "It is one of the most important grouping principles and can beat other cues such as similarity of color or shape (NN/g — IxDF also writes that the eye puts proximity ahead of color). So build groups with the size of whitespace first: narrow within a group, wide between groups.",
    "The same goes for text and forms. Split sentences into paragraphs separated by whitespace, and place a heading closer to the body text that follows it. Three groups of 4 form fields look less overwhelming than one block of 12, and the space between a label above and its field is narrower than the space before the next label (NN/g).",
    "Put unrelated things together and they get buried; put them far apart and they get missed: in one form, an 'Add' button mixed in among 'Next', 'Save as Draft' and 'Cancel', and a 'Skip' link far from the primary button, went unfound by users (NN/g).",
    "Check that groups don't break when the layout changes responsively. There is an example of a Transport for London (TfL) page where two links side by side on a wide screen drifted apart on phones as columns stacked (NN/g). IxDF also says to check that proximity holds as screen sizes and devices change.",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "The Gestalt principles are a collection of grouping principles, and proximity is the one that groups by 'being close'." },
    { slug: "common-region", diff: "Common region groups by a boundary such as a border or background; proximity groups by distance alone. A boundary can beat proximity (NN/g)." },
    { slug: "card-grid", diff: "A card grid is a layout method that lays out cards in a grid; proximity is the principle by which the whitespace between those cards makes each card look separate (The Decision Lab — whitespace between cards)." },
    { slug: "divider", diff: "A divider is a UI component that separates by drawing a line; proximity is the principle of separating by the size of whitespace alone, without lines. This dictionary's note: if whitespace alone makes the groups visible, a line becomes added decoration." },
    { slug: "whitespace", diff: "White space is the empty space between elements itself; proximity is the perceptual principle by which that distance makes clusters appear — Carbon and Fluent: the more space, the weaker the relationship appears." },
  ],
  wrong: [
    { text: "Space every input field the same 16px apart", why: "When every gap is the same, groups are not visible. The spacing within a group and between groups must differ." },
    { text: "Draw lines between the field groups to separate them", slug: "divider", why: "You get dividers. If whitespace alone makes the groups visible, lines can just clutter the screen — NN/g also says to remove unnecessary borders for the same reason." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a perceptual principle. On screen it shows up as differences in gap and margin size: spacing within a group < spacing between groups.",
      "Mirror visible groups in structure too: fieldset/legend, section with a heading, lists.",
    ],
    aria: ["Visible groups are not conveyed to screen readers, so match them with structure and names (WCAG 1.3.1)."],
    keyboard: ["There is no key interaction. This dictionary's note: make the Tab order go through one whole group before moving to the next."],
  },
};

export default term;
