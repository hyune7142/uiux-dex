import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "pragnanz",
  tagline: "We see ambiguous or complex shapes in the simplest way possible",
  summary:
    "The principle that people perceive and interpret ambiguous or complex images as the simplest form possible. Laws of UX gives the reason: \"it is the interpretation that requires the least cognitive effort of us\". The German word Prägnanz is translated as \"good figure\", and it is also called the law of simplicity or the law of good Gestalt (IxDF). Sources date its origin differently — as the table below shows, Laws of UX points to an idea from 1910, while IxDF points to a 1923 paper.",
  table: {
    head: ["Source", "What it names as the origin"],
    rows: [
      ["Laws of UX", "1910 — an idea Wertheimer had at a railway crossing, watching lights that flashed on and off in sequence look like a single moving light"],
      ["IxDF", "1923 — Wertheimer treated Prägnanz as a basic principle of perception in his paper on Gestalt theory"],
      ["The Decision Lab (Gestalt principles as a whole)", "The school began with Wertheimer's 1912 paper on the perception of motion; the individual principles were set out in his 1923 paper"],
    ],
  },
  usage: [
    "We see the Olympic rings as five interlocking rings, not as pieces shaped like Cs and lenses — because circles are simpler shapes that are easier to process (IxDF). People process and remember simple figures better than complex ones (Laws of UX).",
    "It is also why interface elements use simple shapes such as rectangles and circles. Use simple shapes, less text and intuitive icons, and cut the clutter (IxDF).",
    "This dictionary's note: Prägnanz is not a style rule saying 'make it minimal' but a description of how people see. Test whether users recognize even simply drawn icons, and give them labels (NN/g, article on closure).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "The gestalt principles are a collection of principles about how we group things; Prägnanz is the underlying tendency to 'see things in the simplest way' (Laws of UX writes that the grouping principles emerged to explain this phenomenon)." },
    { slug: "symmetry", diff: "IxDF's article on symmetry says that in Gestalt, symmetry and order are sometimes called Prägnanz. This dictionary separates them: grouping things placed symmetrically is symmetry, and the tendency to see something complex as its simplest interpretation is Prägnanz." },
    { slug: "closure", diff: "Closure is filling in gaps to see a complete shape; Prägnanz is seeing overlapping or complex things as the simplest interpretation." },
  ],
  wrong: [
    { text: "Draw the icons as detailed and realistic as possible", why: "Complex figures are harder to process and remember than simple ones (Laws of UX)." },
    { text: "Make the screen minimal", why: "Too vague. Say what to remove and what to turn into simple shapes." },
  ],
  anatomy: {
    markup: ["It is a principle of perception, not a UI component. On screen it shows up as simple shapes (rectangles, circles), few colors and lines, and a tidy arrangement."],
    aria: ["Simply drawn icons still need a name — give icon-only buttons a name with aria-label or visible text."],
    keyboard: ["There is no keyboard interaction."],
  },
};

export default term;
