import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "container",
  tagline: "An outer frame that stops content growing past a set width on wide screens",
  summary:
    "An outer frame that wraps page content, centers it and sets a maximum width. However wide the screen gets, the content never exceeds that width. GOV.UK: govuk-width-container sets the maximum width of the content but adds no vertical spacing. USWDS: grid-container centers the container and gives it a maximum width of desktop (1024px) — the grid system lays out content with containers, rows and columns.",
  table: {
    head: ["Design system", "Name · what it does"],
    rows: [
      ["GOV.UK", "govuk-width-container — maximum width only; govuk-main-wrapper inside it adds vertical spacing"],
      ["USWDS", "grid-container — centered + maximum width 1024px. Leave it out to span the full width"],
    ],
  },
  usage: [
    "Wrap page content so body lines don't get too long on wide monitors.",
    "When the header, main content and footer use the same container, their left edges line up (this dictionary's note).",
    "Stretch only the background band to the screen edges and put the text inside it back in a container (together with full-bleed, this dictionary's note).",
  ],
  confusables: [
    { slug: "grid-system", diff: "A grid system divides content with columns and gutters; a container is the outer frame that wraps that grid and sets its maximum width and centered position (USWDS: containers, rows, columns)." },
    { slug: "full-bleed", diff: "Full-bleed stretches beyond the container width to the screen edges; the container is the maximum width it is measured against." },
    { slug: "line-length", diff: "Line length is the number of characters in one line of text; a container is the maximum width of all the page content. Body text is sometimes narrowed again to a line length inside the container." },
  ],
  wrong: [
    { text: "Make a grid", slug: "grid-system", why: "You get a 12-column grid, but it may stretch endlessly as the screen widens. The outer frame that sets the maximum width is a 'container (max width)'." },
    { text: "Center it", why: "You may get only the text centered with text-align: center. Say 'center a max-width container'." },
  ],
  anatomy: {
    markup: ["Outer <div class=\"container\">: max-width + margin-inline: auto + side padding. Landmarks (main, etc.) can go inside or outside it, one each (this dictionary's note)."],
    aria: ["It is a visual frame, so no ARIA is needed."],
    keyboard: ["No keyboard interaction."],
  },
};

export default term;
