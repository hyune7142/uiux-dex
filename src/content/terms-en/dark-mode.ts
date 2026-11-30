import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "dark-mode",
  tagline: "A color scheme switched to light text on a dark background",
  summary:
    "Switching an app's or website's color scheme from a light background to a dark background (with light text). IxDF calls it \"a feature that changes the color scheme of an application or website from light to dark\", and Apple HIG calls it \"a systemwide appearance setting that uses a dark color palette to provide a comfortable viewing experience tailored for low-light environments\". NN/g explains it in terms of 'contrast polarity' — dark text on a light background is positive polarity (light mode) and light text on a dark background is negative polarity (dark mode) — and says that with normal vision, visual performance tends to be better in light mode, while for some people, such as those with cataracts, dark mode may be better. On the web, prefers-color-scheme detects the light or dark theme the user chose in the operating system or browser (MDN), and the color-scheme property matches even browser UI colors such as scrollbars and form controls (MDN).",
  usage: [
    "Apple HIG: dark mode colors aren't necessarily inverted light colors. Contrast at least 4.5:1, and for custom colors aim for 7:1, especially for small text.",
    "Apple HIG: don't add an app-specific appearance setting — people would have to change settings in two places, and if the app doesn't respond to the system setting they may think it's broken. CSS-Tricks covers how to build a toggle on the web that overrides the system setting — sources differ.",
    "In dark mode, the higher a surface, the lighter it is (Atlassian elevation, Carbon's layer model) — see the elevation and surface entries.",
    "web.dev: you can also match the browser UI color with meta theme-color.",
  ],
  confusables: [
    { slug: "theme", diff: "A theme is the whole method of swapping sets of values, and dark mode is one dark color scheme among them (Atlassian: dark mode is an example of a theme)." },
    { slug: "high-contrast-mode", diff: "Dark mode changes the background to dark, which is different from raising contrast — Apple HIG says to provide separate increased contrast variants for light and dark each." },
    { slug: "inverse-color", diff: "Inverse color puts only some elements, like tooltips, in the opposite lightness to their surroundings, whereas dark mode changes the color scheme of the whole screen." },
  ],
  wrong: [
    { text: "Do dark mode with filter: invert(1)", slug: "css-filter", why: "Photos and shadows get inverted too and look wrong. Apple HIG: dark colors aren't inverted light colors — choose the values separately." },
  ],
  anatomy: {
    markup: [
      "@media (prefers-color-scheme: dark) { :root { --bg: #111; --ink: #f5f5f7; } } — MDN: light means the user wants a light theme or has expressed no preference, dark means the user wants a dark theme.",
      ":root { color-scheme: light dark; } — MDN: changes the browser UI's default colors such as the canvas, scrollbars and form controls; match the other elements yourself with prefers-color-scheme.",
    ],
    aria: ["NN/g: with normal vision light mode tends to be better, and with some visual impairments dark may be better — don't force one side; follow the user's setting (this dictionary's note)."],
    keyboard: ["Make the mode toggle pressable by keyboard and announce the current mode by name (this dictionary's note). This dictionary's header button is an example."],
  },
};

export default term;
