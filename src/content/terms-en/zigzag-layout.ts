import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "zigzag-layout",
  tagline: "Stacking image and text rows, swapping sides every row",
  summary:
    "A layout that stacks rows, each made of one image cell and one text cell, swapping the left and right positions of image and text on every row. It is common on feature introductions and 'how it works' pages. It breaks monotony, but a Nielsen Norman Group eyetracking study (Kim Flaherty, 2017) reported that alternating decorative images makes the eyes catch on the images and slows scanning.",
  usage: [
    "Short introduction sections of 3–4 rows where each row's image carries information (a screenshot or diagram).",
    "If the images are only decorative or there are many items, an aligned layout with the images on one side reads faster.",
    "On narrow screens stack each row into a single column, with every row in the same order (image → text).",
  ],
  confusables: [
    { slug: "z-pattern", diff: "A Z-pattern is the gaze order across four points within one screen, while a zigzag layout stacks rows with alternating left and right sides many times down the page." },
    { slug: "split-screen", diff: "A split screen divides one screen into two large halves, left and right, while a zigzag stacks such two-cell rows many times, swapping sides as it goes." },
    { slug: "magazine-layout", diff: "A magazine layout divides one screen into several columns to show several articles at once. A zigzag stacks one image-and-text row at a time down the page, alternating sides." },
  ],
  wrong: [
    { text: "Introduce the features with a Z-pattern", slug: "z-pattern", why: "You may get a four-point layout on one screen. To stack rows swapping sides each time, say 'zigzag layout'." },
    { text: "List the features as cards", slug: "card-grid", why: "You get same-sized cards in a grid. To show images and text large, one row at a time, use a zigzag or an aligned layout." },
  ],
  anatomy: {
    markup: [
      "Each row is display: grid with two columns. Even rows swap only left and right with flex-direction: row-reverse (or by swapping grid positions).",
      "Swap only the positions and keep the document order the same in every row — screen readers always read in the same order.",
    ],
    aria: [
      "Let decorative images be skipped with alt=\"\", and for informative images write in alt what they show.",
      "Check that the visual order and the reading order don't diverge (WCAG 1.3.2).",
    ],
    keyboard: ["The layout itself has no key interaction. Keep the Tab order of links within rows from jumping around from row to row."],
  },
};

export default term;
