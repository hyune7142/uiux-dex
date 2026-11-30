import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "split-screen",
  tagline: "A layout splitting the screen into two big halves, each with different content",
  summary:
    "A layout that splits the first screen into two big parts with a vertical line and gives equal weight to different content on each side — an image or brand color on one side, text or an input form on the other. It's common on sign-in and sign-up screens and on first screens that ask you to pick one of two paths, like 'Men/Women'. It's a different thing from the iPad's 'Split View' (two apps side by side) or screens that put a list and detail side by side.",
  usage: [
    "Sign-in and sign-up: a brand image on one side, the form on the other.",
    "Two-way choice: when placing two equal paths on either side, like 'Buyer/Seller'.",
    "On narrow screens, stack them top and bottom. Shrink the image side to a short band so the form is visible on the first screen (WCAG 1.4.10 Reflow).",
  ],
  confusables: [
    { slug: "hero", diff: "A hero is the name of the first-screen section, and a split screen is a layout that divides the screen in half. A hero divided in half is called a 'split hero'." },
    { slug: "zigzag-layout", diff: "A zigzag stacks two-column rows downward many times, swapping left and right; a split screen divides one screen once into two big parts." },
    { slug: "list-detail", diff: "In master-detail, the content on the right changes according to the item picked from the list on the left. The two areas of a split screen differ in nature and don't change each other." },
    { slug: "single-column-form", diff: "A single-column form is the rule of stacking the fields within a form in one column. The sign-in form on the right of a split screen is also built as a single-column form." },
  ],
  wrong: [
    { text: "Add a hero to the sign-in screen", slug: "hero", why: "You get a vertical composition with a big intro section on top and the form below. For left and right halves, say 'split screen'." },
    { text: "Split the screen", why: "You may get two list/detail columns (master-detail) or split panes. Say the content too, like 'left and right halves, image on the left and form on the right'." },
  ],
  anatomy: {
    markup: [
      "display: grid; grid-template-columns: 1fr 1fr; min-height: 100dvh. At narrow widths, one column via a media query.",
      "Each side is a <section>, or <aside>/<main>. If the form side is the main content, it's <main>.",
    ],
    aria: [
      "If the image side is decorative, use alt=\"\" or a CSS background. Text over the image needs 4.5:1 contrast.",
      "On narrow screens too, it must stack without horizontal scrolling (WCAG 1.4.10).",
    ],
    keyboard: ["The layout itself has no keyboard interaction. If the form side is the purpose, don't make Tab go through a long run of links on the decorative side."],
  },
  sourceTitles: {
    "https://developer.apple.com/design/human-interface-guidelines/split-views": "Apple HIG — Split views (a different concept: list and detail side by side)",
  },
};

export default term;
