import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "rem-font-size",
  tagline: "Font size as a multiple of the default size instead of px",
  summary:
    "Setting font size as 'a multiple of the default font size' instead of fixed px. MDN says rem \"Represents the font-size of the root element (typically <html>)\", and that \"A common browser default is 16px, but user-defined preferences may modify this.\" Atlassian uses rem instead of px in its type tokens and writes \"Unlike pixels which are absolute (or fixed), rem are relative units that adjust according to the root element (html) size\" — letting users change the text size to suit their needs or browser settings. GOV.UK says it outputs CSS in relative units like em and rem so text resizes better when zoomed or scaled, and USWDS also outputs final font sizes in rem rather than px.",
  table: {
    head: ["Unit", "Based on", "Use"],
    rows: [
      ["px", "Fixed", "Stays the same even if the user changes the default font size (Atlassian: an absolute unit)"],
      ["rem", "Root (html) font size", "The same base everywhere — 1rem is 16px by default (MDN, Atlassian)"],
      ["em", "The element's own (inherited) font size", "Multiplies when nested — MDN line-height: em values may produce unexpected results"],
    ],
  },
  usage: [
    "Keep font size and line height tokens in rem (Atlassian). When users increase the browser's default font size, the text on screen grows with it.",
    "web.dev: if you set font size with vw alone, users can't change the size, so mix in a relative unit like rem — see the fluid typography entry.",
    "Dynamic Type in Apple apps serves the same purpose of letting users choose a text size (Apple HIG) — on the web, rem and the browser setting do that job (this dictionary's note).",
  ],
  confusables: [
    { slug: "fluid-typography", diff: "rem is a unit that grows with the user's default size, and fluid typography is a way to make font size change continuously with screen width. Combine them, as in clamp(1rem, 0.75rem + 1.5vw, 2rem) (web.dev)." },
    { slug: "type-scale", diff: "A type scale is a table of size steps, and rem is the unit those steps are written in — GOV.UK shows its scale in px but outputs CSS in rem and em." },
  ],
  wrong: [
    { text: "Set html { font-size: 62.5% } so 1rem = 10px", why: "It can end up shrinking the default size the user enlarged — the sources say to follow user settings (Atlassian, GOV.UK). Leave 1rem = the default size (this dictionary's note)." },
  ],
  anatomy: {
    markup: ["font-size: 1.125rem; — rem is based on the root font size (MDN). In nested elements, em multiplies by the parent's size (this dictionary's note)."],
    aria: ["It helps with WCAG 1.4.4 (resizing text up to 200%) — with text in rem, it follows the user's setting (this dictionary's note; Atlassian: lets users change text size to suit their needs)."],
    keyboard: ["It's a unit, so keyboard behavior doesn't change."],
  },
};

export default term;
