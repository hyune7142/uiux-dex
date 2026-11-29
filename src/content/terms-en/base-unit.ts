import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "base-unit",
  tagline: "Every spacing value is a multiple of one number (8 or 4)",
  summary:
    "The base number that all spacing and sizes are multiples of. Atlassian says \"Our spacing system is built around a base unit of 8 pixels. This base unit determines the spacing scale and ensures visual consistency across apps.\", and USWDS also writes that its spacing unit tokens \"are based on multiples of 8px\". Fluent says \"The base unit is four pixels\" and \"A 4x system reduces confusion while being easy to implement.\", with 2, 6 and 10 as exceptions for fitting icon padding to the 4px grid. Carbon uses multiples of 2, 4 and 8 — the base unit differs by source, 8 or 4.",
  table: {
    head: ["Source", "Base unit"],
    rows: [["Atlassian", "8px (space.100)"], ["USWDS", "Multiples of 8px (separate tokens for small sizes)"], ["Fluent", "4px (2, 6, 10 as icon exceptions)"], ["Carbon", "Multiples of 2, 4, 8"]],
  },
  usage: [
    "Matching spacing to multiples of the base unit makes choosing values easier (Fluent: a 4x system reduces confusion and is easy to implement). Fitting component heights and icon sizes to the same unit is this dictionary's note.",
    "What is commonly called an '8pt grid' refers to this 8px (point) base unit — a different meaning from the grid system (columns, gutters) that divides the screen (this dictionary's note).",
  ],
  confusables: [
    { slug: "spacing-scale", diff: "The base unit is a single base number; the spacing scale is the list of values built from its multiples." },
    { slug: "grid-system", diff: "A grid system is a layout frame that divides the screen into columns and gutters; an '8pt grid' is a rule that keeps spacing values to multiples of 8 — both names include 'grid', which causes confusion (this dictionary's note)." },
    { slug: "baseline-grid", diff: "A baseline grid is a lattice of horizontal lines that text lines sit on; the base unit is the base number of all spacing. Setting line height to multiples of the same unit too connects the two (this dictionary's note)." },
  ],
  wrong: [
    { text: "Add an 8pt grid", slug: "grid-system", why: "You may get a screen lattice like 12 columns (a grid system). If you mean a rule for spacing values, say 'make all spacing multiples of 8'." },
  ],
  anatomy: {
    markup: ["--unit: 8px; spacing as calc(var(--unit) * n) or precomputed tokens (this dictionary's note). Atlassian space.100 = 8px = 0.5rem."],
    aria: ["Don't let tighter spacing make pressable elements too small (this dictionary's note)."],
    keyboard: ["It is a layout rule, so keyboard behavior doesn't change."],
  },
};

export default term;
