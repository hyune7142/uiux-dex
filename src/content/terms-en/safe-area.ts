import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "safe-area",
  tagline: "The inner area not covered by the notch, status bar or home indicator",
  summary:
    "The inner area that isn't covered by hardware at the screen's edges (the notch, rounded corners) or by system bars. Apple HIG: the area within a window whose edges aren't covered by hardware features or by other views such as toolbars, tab bars and the status bar. On the web it is read through the CSS env(safe-area-inset-*) values — MDN: the top, right, bottom and left inset distances within which content can be placed without worrying about being clipped by a non-rectangular display shape. Android calls the same thing 'window insets' and 'display cutouts'.",
  table: {
    head: ["Where", "Name / value"],
    rows: [
      ["Apple (HIG)", "safe area — so that system UI and the Dynamic Island don't cover content"],
      ["Web (MDN)", "env(safe-area-inset-top · right · bottom · left), 0 on a rectangular screen"],
      ["Web (MDN)", "viewport-fit=cover — fill the whole screen and avoid the notch using the safe area values"],
      ["Android", "window insets, display cutout insets (edge-to-edge documentation)"],
    ],
  },
  usage: [
    "Add env(safe-area-inset-bottom) to the bottom padding so tab bars, primary buttons and bottom sheets attached to the bottom don't overlap the home indicator.",
    "Paint the background to the edge, and keep only the text and buttons inside the safe area (this dictionary's note).",
    "MDN: as a second argument to env() you can give a fallback value for when the value isn't available — env(safe-area-inset-right, 1em).",
  ],
  confusables: [
    { slug: "bottom-tab-bar", diff: "A bottom tab bar is the row of tabs at the very bottom of the screen (a component), and the safe area is the inner area left clear so that row isn't covered by the home indicator or rounded corners (a rule)." },
    { slug: "sticky-header", diff: "A sticky header is a band that stays at the top as you scroll, and the safe area is the distance that keeps that band's text from being covered by the notch or status bar." },
    { slug: "full-bleed", diff: "Full-bleed is a layout that widens part of the page to both edges of the screen, and the safe area is the inner boundary that text and buttons must stay within even when widened that way." },
  ],
  wrong: [
    { text: "Give it 34px of bottom padding", why: "The home indicator height differs by device, so on some devices there's a gap and on others it overlaps. Say 'safe area (env(safe-area-inset-bottom))'." },
    { text: "Fill it all the way to the edge of the screen", slug: "full-bleed", why: "You get only a full-bleed that widens the background, and text and buttons may end up under the notch. Say both: the background to the edge, the content inside the safe area." },
  ],
  anatomy: {
    markup: [
      "<meta name=\"viewport\" content=\"width=device-width, viewport-fit=cover\"> (MDN) — only then does it use the whole screen and produce safe area values (this dictionary's note).",
      "padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left) — only the sides you need.",
    ],
    aria: ["It's visible spacing, so no ARIA is needed. A covered button can't be pressed, so check that touch targets are inside the safe area (this dictionary's note)."],
    keyboard: ["There is no keyboard interaction. Make sure a focused element isn't hidden behind a system bar (this dictionary's note)."],
  },
};

export default term;
