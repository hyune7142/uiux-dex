import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "high-contrast-mode",
  tagline: "A setting users turn on to raise the screen's contrast",
  summary:
    "A mode the user turns on in device settings to make the color differences on screen larger. Apple HIG says \"With the Increase Contrast setting turned on, the color differences become far more apparent\", and that for custom colors you should also provide, for light and dark each, an increased contrast variant \"that provides a significantly higher amount of visual differentiation\". It also says that if an app's default contrast falls short of the minimum, it should at least provide a higher-contrast color scheme when this setting is on. On the web there are two ways to detect it: MDN's prefers-contrast is used \"to detect whether the user has requested the web content to be presented with a lower or higher contrast\", and forced-colors detects whether \"a forced colors mode where it enforces a user-chosen limited color palette on the page\" is enabled — for example, Windows High Contrast mode.",
  kinds: {
    parent: "Two things detected on the web (MDN)",
    children: [
      { name: "Increased contrast — prefers-contrast: more", note: "A signal that the user wants higher contrast (MDN). That the browser doesn't change the page's colors, so you raise the contrast yourself, is this dictionary's note" },
      { name: "Forced colors — forced-colors: active", note: "The browser overrides colors, backgrounds, borders and so on with the user's palette (system colors). box-shadow and text-shadow disappear" },
    ],
  },
  usage: [
    "Apple HIG: give each custom color light and dark variants plus an increased contrast variant of each. System colors already have these variants.",
    "MDN example: with prefers-contrast: more, change a dotted outline to a solid one.",
    "In forced colors mode, shadows, background images (those that aren't url) and text shadows disappear (MDN) — check that places that showed boundaries or states only with shadows or background color don't become invisible.",
    "Carbon: don't use components darker than the background — except in high-contrast mode.",
  ],
  confusables: [
    { slug: "color-contrast", diff: "Color contrast is the minimum ratio (4.5:1 etc.) that must be met for all users. High contrast mode is a setting turned on in the device by users who need even higher contrast — take care of high contrast mode separately even if the default screen passes the standard." },
    { slug: "inverse-color", diff: "Inverse color is the opposite lightness a designer applies only to some elements, like tooltips (Carbon's 'high contrast moments'), whereas high contrast mode is a whole-screen setting the user turns on." },
    { slug: "theme", diff: "A theme is a way of swapping sets of values like high contrast, light and dark — Atlassian and Fluent treat high contrast as one of the themes." },
    { slug: "dark-mode", diff: "Dark mode changes the background to dark, which is different from raising contrast — Apple HIG says to provide separate increased contrast variants for light and dark each." },
  ],
  wrong: [
    { text: "Add dark mode", why: "Dark mode switches to a dark color scheme, which is different from raising contrast. Apple HIG says to provide separate increased contrast variants for light and dark each." },
    { text: "In high contrast mode, make the box-shadow darker", why: "In forced colors mode, box-shadow is changed to 'none' (MDN). Draw boundaries with borders." },
  ],
  anatomy: {
    markup: [
      "@media (prefers-contrast: more) { … } — values: no-preference, more, less, custom (MDN).",
      "@media (forced-colors: active) { … } — use CSS system color keywords such as Canvas, CanvasText and ButtonText (MDN).",
    ],
    aria: [
      "MDN: forced colors are determined by the original element's semantics, not its ARIA role — giving a div role=\"button\" doesn't make it painted in ButtonText. Use a real <button>.",
      "Since shadows and background images disappear in forced colors mode, draw focus and selection indicators with outline or border (this dictionary's note).",
    ],
    keyboard: ["Check that the focus indicator is visible in high contrast and forced colors modes too (this dictionary's note)."],
  },
};

export default term;
