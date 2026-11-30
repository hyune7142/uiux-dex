import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "z-pattern",
  tagline: "Placing things top-left → top-right → bottom-left → bottom-right",
  summary:
    "A layout method that assumes the eye scans a screen with little text in a Z shape — top-left → top-right → diagonally to bottom-left → bottom-right — and places the logo, menu, key content and action button at those four points. It's a rule of thumb from practice that comes from the 'Gutenberg diagram' (Edmund Arnold) of newspaper pages. On text-heavy pages, the gaze concentrates on the left, like the F-pattern in Nielsen Norman Group's eyetracking studies (2006, 2017).",
  usage: [
    "Landing first screens with little text and big images and buttons, ad spaces, single-page sign-up intros.",
    "Put the key action button at the last point (bottom right) — where the gaze ends.",
    "It doesn't fit text-heavy screens like articles and search results (there, the F-pattern applies, where left-aligned headings and first words matter). Since it's a rule of thumb, confirm with real user testing.",
  ],
  confusables: [
    { slug: "zigzag-layout", diff: "The Z-pattern is four points the gaze passes within one screen. A zigzag layout is an arrangement that stacks image and text rows downward many times, alternating left and right." },
    { slug: "hero", diff: "A hero is the name of the first-screen section, and the Z-pattern is the order in which elements are placed inside it. Heroes are often laid out in a Z-pattern." },
    { slug: "f-pattern", diff: "The F-shaped pattern is a reading habit measured by eyetracking on text-heavy screens, concentrated on the top two lines + down the left side (an outcome to avoid). The Z-pattern is a layout rule of thumb for placing elements on screens with little text." },
  ],
  wrong: [
    { text: "Lay it out in a zigzag", slug: "zigzag-layout", why: "You get a long layout where image and text rows are stacked many times, alternating left and right. For placing four points on one screen, say 'Z-pattern'." },
    { text: "Lay it out so the eye flows well", why: "What goes where isn't decided. Name the four points (logo, menu, headline, button)." },
  ],
  anatomy: {
    markup: [
      "Set the four points with a CSS Grid of 2 columns × 2–3 rows (header: logo and menu; below: headline and button).",
      "Make the document order match the visual order — don't change the order with order or grid placement (WCAG 1.3.2).",
    ],
    aria: ["No ARIA is needed. Screen reader and keyboard users follow the document order, not the gaze, so that order must itself be the Z order."],
    keyboard: ["The layout itself has no keyboard interaction. The Tab order must match the visual order: logo → menu → button (WCAG 2.4.3)."],
  },
};

export default term;
