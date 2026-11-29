import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "color-role",
  tagline: "Calling colors by what they are for, not by their values",
  summary:
    "A way of defining and referring to colors by the name of their use (role) — 'primary action color', 'background color', 'error color' — instead of 'blue #0066cc'. Material 3 says \"Color roles are like the 'numbers' in a paint-by-number canvas. They're the connective tissue between elements of the UI and what color goes where.\" and divides 26 standard roles into six groups: primary, secondary, tertiary, error, surface and outline. Atlassian says \"Color roles describe the intention behind the color\" and has the roles neutral, brand, information, success, warning, danger, discovery, accent, inverse and input. Carbon defines a role as \"the systematic usage of a color assigned to a token\" and writes \"Roles cannot be changed between themes\" — when the theme (light or dark) changes, only the values change. Apple's HIG also says \"Each dynamic color is semantically defined by its purpose, rather than its appearance or color values.\"",
  table: {
    head: ["Source", "Example role names", "Basis for division"],
    rows: [
      ["Material 3", "primary · secondary · tertiary · error · surface · outline (+ on-, container)", "Degree of emphasis and use. 'on' is the text and icon color on its paired background"],
      ["Atlassian", "neutral · brand · information · success · warning · danger · discovery · accent · inverse · input", "The intention behind the color. Emphasis levels and interaction states are added on top"],
      ["Carbon", "$background · $layer · $text-primary · $border-subtle · $support-error", "What it applies to (background, text, border) + the role within it (+ state)"],
      ["Apple HIG", "label · link · separator, colors by background hierarchy", "Purpose (background hierarchy, foreground content)"],
    ],
  },
  usage: [
    "When choosing a color, pick a role name (token) instead of starting with a hex value — Atlassian says \"rather than choosing a certain shade or value, you'll choose a design token to apply colors\", and Carbon names tokens so the role shows ($text-secondary is Gray 70 or Gray 30 depending on the theme).",
    "When supporting light and dark together: keep the roles and change only the values per theme (Carbon: roles do not change between themes).",
    "Material 3 says its role pairs (e.g., primary and on primary) are built to have at least 3:1 contrast, and advises \"Use caution when changing color roles for visual effect\".",
    "Apple HIG: do not repurpose the meaning of dynamic system colors — for example, do not use the separator color as a text color or the secondaryLabel color as a background color.",
  ],
  confusables: [
    { slug: "primary-color", diff: "Primary and secondary colors are a few of the color roles defined by 'how much to emphasize' (primary, secondary, tertiary). Color roles are the whole system that includes them and names every color by its use, down to background, text, border and error." },
    { slug: "semantic-color", diff: "Semantic colors (status colors) are a few roles that carry 'the meaning of information', such as success, warning and error. Color roles are the larger framework that also includes meaningless roles like background and border." },
    { slug: "brand-color", diff: "A brand color is a specific color that makes the product recognizable; color roles are the labels that decide where that color is used — Atlassian treats brand as one role." },
    { slug: "neutral-color", diff: "Neutral colors are a family (palette) of colors such as black, white and gray; color roles are the names that say where those grays are used, such as 'background' or 'secondary text'." },
    { slug: "accent-color", diff: "Accent color is a single name that means different things in different sources (in Material 3 a collective term for primary, secondary and tertiary; in Atlassian a decorative color role with no meaning), and color roles are the system that holds such names." },
    { slug: "color-palette", diff: "A color palette is the collection of colors available to choose from (the material); color roles are the rules that decide which of that material goes where. Carbon: themes set the values, tokens set the roles." },
    { slug: "design-tokens", diff: "Design tokens are a way of naming and storing design values such as color, spacing and type; color roles are the system within them that names colors by their use — Material 3 implements color roles as tokens." },
  ],
  wrong: [
    { text: "Use the blue variable --blue-500 on the button", why: "It is the name of a value, so when a non-blue color is put in for dark mode or a brand change, the name becomes a lie. Say the name of the use (--color-primary) (Carbon: roles do not change between themes)." },
    { text: "Just pick a primary color", slug: "primary-color", why: "You get only one primary color, without background, text, border or error colors. If you need the whole system, say 'color roles'." },
  ],
  anatomy: {
    markup: [
      "This dictionary's note: put role-named variables (--color-surface, etc.) on :root, and change only the values of the same names in the dark theme selector. Components use only the variable names.",
      "Material 3: roles starting with 'on' are the text and icon colors on their paired background color, and 'container' is the fill color of foreground elements such as buttons (not used for text or icons).",
    ],
    aria: ["Check contrast for every role pair (a background and the text on it). Atlassian writes that it meets 4.5:1 for text smaller than 24px and 3:1 for larger text and essential UI."],
    keyboard: ["It is a color system, so keyboard behavior does not change. Define the focus indicator by role as well (Atlassian color.border.focused, Carbon $focus) so it stays visible in every theme."],
  },
};

export default term;
