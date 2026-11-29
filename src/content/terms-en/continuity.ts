import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "continuity",
  tagline: "The eye follows lines and curves, seeing them as continuous",
  summary: "The principle that the human eye automatically follows lines and curves, seeing them as continuing, and perceives the elements along a continuous path as one group. NN/g explains, \"The eye automatically follows lines and curves, continuing them. Employ continuation to guide users along desired paths in the UI.\" IxDF explains, \"When humans face a sequence of visual elements, they tend to see them as a continuous line or pattern.\" The eye follows the smoothest path, regardless of how the lines were actually drawn (IxDF).",
  usage: [
    "In navigation links laid out in a single row, the eye moves easily from one to the next, so important links placed in that row are easily seen (The Decision Lab). IxDF gives as examples menus and navigation bars laid out in a straight line, and the continuous line of a progress bar showing how much is left.",
    "The eye follows the smoothest, simplest path, so place the information you want seen on that path (The Decision Lab). This dictionary's note: when alignment lines are off, that path breaks.",
    "Even when parts are missing or hidden, the eye continues the path — which is why it is close to the principle of closure, which fills in gaps (IxDF).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "The Gestalt principles are a collection of grouping principles, and continuity is the one about 'seeing things as continuing along lines and paths'." },
    { slug: "closure", diff: "Closure is filling in gaps to see a closed shape; continuity is seeing things as continuing along lines and paths. IxDF writes that the two are closely related." },
    { slug: "progress-bar", diff: "A progress bar is a component showing how far a task has gone; continuity is the principle by which its continuous line lets you read what is done and what is left along one line (IxDF's example)." },
  ],
  wrong: [
    { text: "Scatter the elements freely", why: "This dictionary's note: without a continuous path, the eye loses the order to follow." },
    { text: "Add a progress bar", slug: "progress-bar", why: "You get a progress bar component. If the goal is alignment that guides the eye, say 'align them to the same line'." },
  ],
  anatomy: {
    markup: ["Not a UI component but a perceptual principle. On screen it shows up as alignment on the same axis (the same left margin, flex and grid alignment) and continuous lines (progress bars, paths)."],
    aria: ["Keep the reading order the eye follows the same as the DOM order — meaningful sequence (WCAG 1.3.2)."],
    keyboard: ["Keep the Tab order the same as the path the eye follows too (WCAG 2.4.3 Focus Order — an order that preserves meaning and operability)."],
  },
};

export default term;
