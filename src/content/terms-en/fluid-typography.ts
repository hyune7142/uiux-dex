import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "fluid-typography",
  tagline: "Font size that changes smoothly with screen width",
  summary:
    "A way to make font size grow and shrink smoothly with screen width, instead of jumping at each breakpoint. web.dev says \"Switching between fixed text sizes at specific breakpoints is quite jumpy\", so use vw (viewport width units) to make font size proportional to the browser width — but with vw alone the user can't resize the text, so mix in a relative unit like rem. To keep it from getting too small or too large, set a minimum, a middle formula and a maximum with CSS clamp() — e.g. clamp(1rem, 0.75rem + 1.5vw, 2rem). CSS-Tricks' 'Fluid Typography' uses vw and calc() to grow text from 16px on a 320px screen to 22px on a 1000px screen, and MDN says clamp() lets you set \"a font-size that grows with the size of the viewport, but doesn't go below a minimum font-size or above a maximum font-size\" in one line, without media queries.",
  usage: [
    "Use it for text whose size differs a lot across screen widths, like heroes and large headings (this dictionary's note).",
    "Keep the minimum from going below the user's default size, like 1rem (web.dev).",
    "web.dev: it's hard to predict exactly how many px it will be, but you know it's within the right range — the browser does the math.",
  ],
  confusables: [
    { slug: "rem-font-size", diff: "rem is a unit that follows the user's default size, and fluid typography is a way to change size continuously with screen width. Mix rem into the fluid formula so users can still enlarge text (web.dev)." },
    { slug: "responsive-layout", diff: "A responsive layout changes the arrangement (number of columns, order) with screen width, and fluid typography changes font size — web.dev covers both in its responsive design course." },
    { slug: "responsive-spacing", diff: "Responsive spacing changes spacing in steps at each breakpoint (GOV.UK, Carbon), and fluid typography changes font size continuously with screen width (this dictionary's note)." },
  ],
  wrong: [
    { text: "Heading font-size: 5vw", why: "web.dev: with vw alone the user can't resize the text, and it gets too small on narrow screens and too large on wide ones. Mix in rem and set a range with clamp()." },
  ],
  anatomy: {
    markup: ["font-size: clamp(minimum, preferred (rem + vw), maximum); — clamp() keeps the middle value between the two ends (MDN, web.dev)."],
    aria: ["With vw alone users can't enlarge text (web.dev) — put rem in the minimum and preferred values."],
    keyboard: ["It's a font-size rule, so keyboard behavior doesn't change."],
  },
};

export default term;
