import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "baseline-grid",
  tagline: "Lines of text sit on lines spaced at a regular interval",
  summary:
    "Aligning the invisible line that letters rest on (the baseline) to a regular vertical interval to create an even rhythm across the whole screen. Material 3 says \"The baseline is the invisible line upon which a line of text rests.\" and that it is an important reference when measuring vertical distance between text and elements (for Android and cross-platform specs; web and iOS measure with padding and bounding boxes). Fluent writes \"Baseline grids consist of dense horizontal rows that provide alignment and spacing guidelines for text.\" and that aligning baselines to a specific grid establishes \"a vertical rhythm — a pattern that’s easier for the human brain to scan\". GOV.UK says every point on its type scale uses a line height in a multiple of 5px, creating a consistent vertical rhythm that makes pages easier to scan and read.",
  usage: [
    "Set line heights and vertical spacing to multiples of the same unit — GOV.UK keeps line heights to multiples of 5px. The unit can be chosen differently for each system (this dictionary's note).",
    "Fluent: especially useful for content spanning multiple columns — that text lines in neighboring columns then look level is this dictionary's note.",
    "Material 3: web and iOS specify spacing with padding and bounding boxes; Android uses distances from the baseline.",
  ],
  confusables: [
    { slug: "line-height", diff: "Line height is a single height between lines; a baseline grid / vertical rhythm sets that line height and the spacing to multiples of a fixed unit so text lines across the whole screen stand on the same grid (GOV.UK: line heights in multiples of 5px)." },
    { slug: "grid-system", diff: "A grid system mainly divides horizontal layout with vertical columns and gutters; a baseline grid aligns the vertical position of text with dense horizontal rows — Fluent lists the two side by side as different kinds of grids." },
    { slug: "base-unit", diff: "The base unit is the base number of all spacing; a baseline grid is a lattice of horizontal lines that text lines sit on. Setting line height to multiples of the same unit too connects the two (this dictionary's note)." },
  ],
  wrong: [
    { text: "Make the line spacing consistent", slug: "line-height", why: "Only the line height gets fixed. To fit line heights, spacing and headings to the same unit, say 'baseline (vertical rhythm)'." },
  ],
  anatomy: {
    markup: ["CSS has no dedicated baseline grid property — you imitate it by setting line-height, margin and padding to multiples of the same unit (this dictionary's note)."],
    aria: ["Don't squeeze line height too much to fit the rhythm — body line height of at least 1.5 (MDN line-height)."],
    keyboard: ["It is a layout rule, so keyboard behavior doesn't change."],
  },
};

export default term;
