import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "semantic-color",
  tagline: "Colors that carry meaning, such as success, warning and error",
  summary:
    "Colors used only to convey the meaning of a message, such as success, warning, error and information. Fluent says \"Select colors in the shared palette are specifically used to communicate feedback, status, or urgency. These are known as semantic colors and they should always convey important information.\" and writes that they build on real-world associations, \"like red for danger, yellow for caution, and green for positive feedback\". USWDS describes its state color tokens as providing \"flexible, accessible, customizable colors for warning, error, and other states\" and divides them into the families info, error, warning, success, emergency and disabled. GOV.UK says to use its \"functional colours\", such as error and success, only for their defined purposes, and Material 3 treats error as a \"static color\" (it does not change even in dynamic color schemes).",
  kinds: {
    parent: "Semantic colors",
    children: [
      { name: "Success (success)", note: "A good outcome — USWDS success; Atlassian \"Use to communicate a favorable outcome\"" },
      { name: "Warning (warning)", note: "Caution to prevent a mistake or error — Atlassian" },
      { name: "Error / danger (error, danger)", note: "Danger or serious error states — Atlassian danger, Material 3 error" },
      { name: "Information (info)", note: "An information icon or UI that communicates something is in progress — Atlassian information, USWDS info" },
    ],
  },
  usage: [
    "Use them only where you report 'what happened', such as alerts, banners, inline errors and status dots. Fluent: \"Use semantic colors for important messages\", \"Don’t use them for decoration\".",
    "If red means warning on one screen, do not use it for a different meaning elsewhere (NN/g; Apple HIG: \"Avoid using the same color to mean different things.\").",
    "Pair color with an icon and text — Fluent says \"Using them consistently and pairing them with other indicators\" reinforces context and decreases cognitive load, and Apple HIG gives the example that red is positive in some cultures (the Stocks app in Chinese).",
    "Atlassian: on bold warning backgrounds (yellow), use the warning.inverse tokens made specifically to pass WCAG AA.",
    "Cloudscape provides a separate color palette for charts for data that represents status and severity (Status and severity palette).",
  ],
  confusables: [
    { slug: "color-role", diff: "Color roles are the system that names every color by its use, down to background, text and border; semantic colors refer only to the roles among them that carry 'the meaning of information' (success, warning, error, information)." },
    { slug: "interaction-state-color", diff: "Interaction state colors change with interaction, such as hover, press and selection. Semantic colors (status colors) convey the meaning of a result or situation, such as 'Saved' or 'Error' — both get called 'state', which causes confusion." },
    { slug: "use-of-color", diff: "Semantic colors are the meaning-carrying colors themselves; use of color is the accessibility criterion that says not to convey that meaning by color alone. Signaling an error with only a red border fails the criterion." },
    { slug: "accent-color", diff: "Atlassian describes accent as \"colors that don't have any specific meaning tied to them\" and says not to use accent when the color carries meaning. Semantic colors, by contrast, are used only when there is a meaning." },
    { slug: "chart-color-palette", diff: "A data visualization color palette is a set of colors that distinguishes data series and values. Semantic colors signal states such as success, warning and error with the same color across the whole interface (Cloudscape's status and severity palette is where the two overlap)." },
  ],
  wrong: [
    { text: "Show errors with just a red border", slug: "use-of-color", why: "It conveys meaning with color alone. People who have trouble telling colors apart cannot see it — ask for an error message and an icon together." },
    { text: "Paint the card I want to highlight warning yellow", why: "Using semantic colors for decoration makes real warnings stand out less and blurs their meaning (Fluent: \"Don’t use them for decoration\"). For emphasis, ask for the primary color or an accent color." },
  ],
  anatomy: {
    markup: [
      "This dictionary's note: keep --color-success / --color-warning / --color-error / --color-info and their background and text pairs as tokens, and have components use only the variables.",
      "GOV.UK: do not copy hex values; use the functional function (govuk-functional-colour(\"error\")), and if you need red outside that use, use the palette color (govuk-colour(\"red\")).",
    ],
    aria: [
      "Do not convey meaning by color alone — pair it with an icon and text (Fluent, Apple HIG).",
      "When error or success messages appear dynamically, announce them to screen readers too with role=\"alert\" or role=\"status\" (this dictionary's note — see the alert and toast entries).",
    ],
    keyboard: ["It is a color system, so keyboard behavior does not change."],
  },
};

export default term;
