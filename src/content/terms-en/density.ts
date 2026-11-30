import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "density",
  tagline: "How tightly content is packed into the same space",
  summary:
    "The amount of content that fits in a given space, and the tightness of spacing that determines it. Material 3 says \"Information density refers to the amount of content (such as text, images, or videos) in a given space\", and that density is increased or decreased by changing margins, spacing and padding. Component density goes from the default 0 down to -1, -2 and -3 as space shrinks, usually reducing the top and bottom padding or the height by 4dp each step. It says high density is useful for scanning and comparing a lot of information, as in data tables, and that raising the density of lists, tables and long forms fits more on the screen, but not to raise density for tasks that need focus, such as choosing from a menu, because the targets to choose become cramped. Carbon says the larger steps of its spacing scale are used to \"control the density of a design\", and Atlassian gives cozy, comfortable and compact views as examples of non-color themes.",
  usage: [
    "Raising the density of lists, tables and long forms fits more on the screen (Material 3). Don't raise density for tasks that need focus, such as choosing from a menu, or for components that announce changes, such as snackbars and dialogs (Material 3).",
    "Material 3: let people choose to turn on a dense screen (opt in) rather than making it the default — don't use component reductions that bring the touch target below 48×48 CSS px by default, and use them carefully where the targets to choose become smaller. Keep the density setting itself at the default size (48×48) so it's easy to change back.",
    "Keep the font size as it is and reduce only the container size (padding) (Material 3).",
  ],
  confusables: [
    { slug: "target-size", diff: "Target size is the lower limit on the size of what can be pressed (an accessibility criterion), and density is reducing spacing to fit more in — Material 3 says not to use reductions that bring the touch target below 48×48 by default, and to use them carefully." },
    { slug: "whitespace", diff: "White space is the empty space itself; density is the amount of content determined by shrinking and growing that empty space." },
    { slug: "theme", diff: "A theme swaps a whole set of token values, and density is one branch of it that changes spacing — Atlassian gives cozy, comfortable and compact views as examples of non-color themes." },
  ],
  wrong: [
    { text: "Make the dropdown menu items more compact too", why: "Material 3: don't raise density for tasks that need focus, such as choosing from a menu — the targets to choose become cramped and hard to use." },
  ],
  anatomy: {
    markup: ["Change only the spacing token values with a state such as html[data-density=\"compact\"] (this dictionary's note — Atlassian: density can be changed with a theme)."],
    aria: ["Material 3: the default touch target is at least 48×48 CSS px, and the density control must be accessible."],
    keyboard: ["Make the density choice selectable by keyboard, like radio buttons or a menu (this dictionary's note)."],
  },
};

export default term;
