import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "grid-system",
  tagline: "A framework of columns, gutters and margins that sets every alignment line",
  summary:
    "A design framework that divides the screen width into several columns of equal width, sets the space between columns (gutters) and on both sides (margins), and places every element by how many columns it spans along those lines. Nielsen Norman Group (Kelley Gordon, 2022) sums up that 12 columns are enough for most desktop designs, and that the number of columns is reduced as the screen narrows (e.g., 12 → 8 → 4). Twelve divides by 2, 3, 4 and 6, so it can make halves, thirds and quarters.",
  usage: [
    "When aligning screens made across many pages and by many people. Give the design tool's layout grid and the code's CSS Grid the same values.",
    "Set column widths as ratios (fr, %) and gutters as fixed values (16 or 24px), and change the column count and gutter at each screen-width range.",
    "A grid is an invisible guide. Card grids, bento grids and magazine layouts are all built on this framework by choosing how many columns to span.",
  ],
  confusables: [
    { slug: "card-grid", diff: "A card grid is a visible result where same-size cards repeat. A grid system is the invisible framework that decides how many columns those cards span." },
    { slug: "masonry-layout", diff: "A masonry layout aligns columns but not rows. Placement aligned to a grid system's row-and-column intersections (modules) keeps rows straight too." },
    { slug: "single-column-form", diff: "A single-column form layout is a form rule that stacks inputs in one column even when the grid has many columns. The grid system decides how many of the 12 columns (e.g., 8) the form spans." },
    { slug: "responsive-layout", diff: "A responsive layout changes the arrangement at each breakpoint. Nielsen Norman Group gives examples of using different column counts for different screen sizes (4, 8 and 12 columns)." },
    { slug: "full-bleed", diff: "Full-bleed divides the grid into outer and center columns and brings only some items out to the screen edges (MDN Grid wrapper)." },
    { slug: "symmetry", diff: "Symmetry is the perceptual principle of seeing symmetrically placed things as one group and as balanced. A grid system that divides space evenly makes symmetry and order easier to achieve (IxDF)." },
    { slug: "baseline-grid", diff: "A grid system divides horizontal placement with vertical columns, and a baseline grid aligns the vertical position of text with tight horizontal lines — Fluent lists the two side by side as different kinds of grid." },
    { slug: "base-unit", diff: "An '8pt grid' is a rule for keeping spacing values to multiples of 8 (a base spacing unit), while a grid system is a layout framework that divides the screen into columns and gutters — both are called 'grid', which causes confusion (this dictionary's note)." },
    { slug: "container", diff: "A container is the outer frame that wraps the grid and sets its maximum width and centered position; a grid system divides the inside into columns and gutters (USWDS: container, row, column)." },
    { slug: "stack", diff: "A stack stacks items in one direction only with equal spacing; a grid system divides in two directions, rows and columns." },
  ],
  wrong: [
    { text: "Lay it out as a card grid", slug: "card-grid", why: "You get a list of same-size cards. If you need an alignment standard for the whole page, say '12-column grid system' with column, gutter and margin values." },
    { text: "Put a grid pattern in the background", why: "Visible decorative lines get drawn. A grid system is an invisible alignment guide." },
  ],
  anatomy: {
    markup: [
      "display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; padding-inline: 32px.",
      "Set the number of columns each element spans, like grid-column: span 8, and change the column count with @media (or container queries).",
    ],
    aria: [
      "A grid is visual layout only and carries no meaning — keep the document order in reading order and do not reorder it with grid (WCAG 1.3.2).",
      "At 400% zoom (320px wide), content must still flow into one column without horizontal scrolling (WCAG 1.4.10 Reflow).",
    ],
    keyboard: ["There is no keyboard interaction. Check that the Tab order does not jump across columns (WCAG 2.4.3)."],
  },
  sourceTitles: {
    "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Realizing_common_layouts_using_grids": "MDN — Realizing common layouts using grids (12-column example)",
  },
};

export default term;
