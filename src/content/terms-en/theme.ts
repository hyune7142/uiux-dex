import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "theme",
  tagline: "Plugging a different set of values into the same token names",
  summary:
    "Changing the look of the whole interface by plugging a different set of values into the same token names. Atlassian writes \"A theme is a collection of token values designed to achieve a certain look or style\", that light mode, dark mode and high-contrast mode are all examples of themes, and that non-color themes are also possible, such as cozy, comfortable and compact views, reduced motion, and different typography styles. Carbon calls a theme \"A collection of visual attributes assigned to the tokens in order to create a specific aesthetic\", says the tokens don't change between themes and only the values do, and has four themes: White, Gray 10, Gray 90 and Gray 100. Fluent tokens support the operating system's light, dark, high-contrast and branded themes.",
  usage: [
    "When changing the whole interface, such as light, dark, high-contrast or branded, swap only the set of token values (Atlassian: a single set of tokens switches color schemes and styles everywhere).",
    "Besides color, density, motion and typography can also be changed with themes (Atlassian).",
    "Carbon: each theme is named after its default background color (White, Gray 10, Gray 90, Gray 100), and the layering model is built up from the background.",
  ],
  confusables: [
    { slug: "dark-mode", diff: "Dark mode is one look that uses a dark color scheme, and a theme is the whole method of changing value sets, including it as well as light, high contrast, branded and density — Atlassian gives dark mode as an example of a theme." },
    { slug: "design-tokens", diff: "Design tokens are names given to values, and a theme is one set of values that go into those names." },
    { slug: "high-contrast-mode", diff: "High contrast mode is a setting the user turns on, and a theme is the method of making the set of values to plug in for that setting — Atlassian and Fluent treat high contrast as one of the themes." },
    { slug: "density", diff: "Density is how tight the spacing is, and Atlassian gives cozy, comfortable and compact views as examples of non-color themes." },
  ],
  wrong: [
    { text: "Make separate components for the dark theme", why: "With two copies of a component, every fix has to be made to both. A theme changes only the values for the same token names (Carbon: tokens don't change between themes)." },
  ],
  anatomy: {
    markup: [":root { --color-bg: #fff; } [data-theme=\"dark\"] { --color-bg: #111; } — the token names are the same and only the values differ (this dictionary's note). This dictionary also splits light and dark this way in globals.css."],
    aria: ["Check contrast separately for each theme — passing in light is no guarantee of passing in dark (this dictionary's note)."],
    keyboard: ["If there is a theme switch button, it can be pressed with a keyboard and tells you the current theme (this dictionary's note)."],
  },
};

export default term;
