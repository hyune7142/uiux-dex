import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "inverse-color",
  tagline: "Flipping lightness against the surroundings to create contrast",
  summary:
    "A background with its lightness flipped relative to its surroundings, and the text color on top of it. Used like a dark tooltip on a light screen. Atlassian says \"Inverse tokens are designed to show on bold backgrounds\", that there are ones for text, borders and icons on bold backgrounds, and that warning.inverse tokens for bold yellow warning backgrounds (bold warning backgrounds) were made separately to pass WCAG AA. Carbon describes 'high contrast moments' — placing light components on dark backgrounds or dark components on light backgrounds — as a technique for focusing attention, and writes that some are built into the themes with inverse tokens, like the tooltip. Material 3 says the inverse roles use colors that are the \"reverse of those in the surrounding UI, creating a contrasting effect\", and GOV.UK says to use inverse-text for \"text on dark backgrounds\".",
  usage: [
    "Use it on small surfaces that need to stand out sharply from their surroundings, like tooltips and snackbars (Carbon's tooltip, the snackbar example for Material 3's inverse roles).",
    "Text on dark-colored buttons and badges takes the inverse text color — Atlassian: \"Use inverse tokens on bold backgrounds\".",
    "Material 3 inverse roles: inverse surface (a background that contrasts with its surroundings), inverse on surface (the text on it), inverse primary (text buttons on it).",
  ],
  confusables: [
    { slug: "surface-color", diff: "Surfaces are background layers stacked in the same family as their surroundings, while an inverse color is a background with its lightness flipped relative to its surroundings." },
    { slug: "high-contrast-mode", diff: "An inverse color is opposite lightness that the designer deliberately puts on only some elements (tooltips etc.) — Carbon calls this 'high contrast moments'. High contrast mode is a mode the user turns on in device settings that raises the contrast of the whole screen." },
    { slug: "dark-mode", diff: "Dark mode changes the color scheme of the whole screen, while an inverse color puts only some elements at the opposite lightness of their surroundings." },
  ],
  wrong: [
    { text: "Invert the tooltip colors (filter: invert)", slug: "css-filter", why: "filter: invert flips images, icons and even shadows into a negative. An inverse color means defining the background and text color pair separately." },
    { text: "Make the tooltip in high contrast mode", slug: "high-contrast-mode", why: "High contrast mode is a device setting the user turns on. To put just one element at opposite lightness, say 'inverse color'." },
  ],
  anatomy: {
    markup: ["This dictionary's note: keep a pair, --color-inverse-surface and --color-on-inverse-surface, and have the two values swap places in the dark theme."],
    aria: ["Carbon: in high contrast moments, the focus color also uses $focus-inverse — the default focus color may not be visible on an inverse background."],
    keyboard: ["It's a color, so keyboard behavior doesn't change."],
  },
};

export default term;
