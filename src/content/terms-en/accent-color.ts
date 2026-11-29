import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "accent-color",
  tagline: "A color used sparingly to draw the eye — its meaning varies by source",
  summary:
    "A color used sparingly where something should stand out. However, the scope it refers to differs by source, so the name alone does not fix its meaning. NN/g calls the 10% of the 60-30-10 rule the accent color and says \"Reserve the accent color for what you want to stand out the most on your page — for example, the primary call to action\", and IxDF also writes that \"accent colors highlight essential elements such as call-to-actions\". In Apple's HIG, the app accent color, from macOS 11, is an app-specific color that paints the app's buttons, selection highlights and sidebar icons (replaced by the system accent color if the user changes it). Material 3 groups the primary, secondary and tertiary roles as \"accent color roles\", while Atlassian's accent role, by contrast, is for \"colors that don't have any specific meaning tied to them\", used to distinguish elements such as sticky notes, color pickers and project icons. The CSS accent-color property is different again: it changes only the color of form controls such as checkboxes and radio buttons (MDN).",
  table: {
    head: ["Source", "What 'accent color' refers to", "Where"],
    rows: [
      ["NN/g · IxDF", "The 10% of 60-30-10 — a color reserved for what should stand out the most", "Primary CTA, important links"],
      ["Apple HIG", "App accent color — an app-specific color; the user's setting takes precedence", "Buttons, selection highlights, sidebar icons, prominent button backgrounds"],
      ["Material 3", "Accent color roles = the primary · secondary · tertiary group", "Assigned by importance and degree of emphasis"],
      ["Atlassian", "Accent role — colors with no meaning; swapping them should give the same experience", "10 colors such as gray, red and green; not used where meaning matters"],
      ["USWDS", "accent-warm · accent-cool families — the 10% of 60/30/10", "Proportion excluding the neutral base colors"],
      ["CSS accent-color (MDN)", "The color painted on browser form controls", "Checkboxes, radio buttons, range inputs, progress bars"],
    ],
  },
  usage: [
    "When talking to an AI or a colleague, say 'accent color' together with where to paint it (primary button, selection indicator, badge) — the meaning varies by source, so the name alone leads to mismatches (this dictionary's note).",
    "NN/g: if you used a bright blue for the CTA on one screen, use the same color for the CTA on every screen. Apple News uses its pink accent color only for 'Play', 'Try 1 Month Free' and 'Read Story'.",
    "Apple's HIG: for prominent buttons, color the background rather than the text or icon, and do not color the backgrounds of many controls. On colorful backgrounds, choose an accent color that is sufficiently distinct.",
    "Atlassian: do not use accent when the color carries meaning (success, danger and so on).",
  ],
  confusables: [
    { slug: "brand-color", diff: "A brand color is a specific color that makes a product recognizable. Apple's HIG says choosing the brand color as the app accent color is effective in apps that are mostly monochromatic — the accent color is the 'slot', and the brand color is a candidate to put in that slot." },
    { slug: "60-30-10-rule", diff: "The 60-30-10 rule is an area ratio, and for NN/g and IxDF the accent color is the color that fills its 10% slot." },
    { slug: "color-role", diff: "Color roles are a system that names every color by its use, and within it the accent color points to a different slot in each source (Material 3's primary, secondary and tertiary group; Atlassian's meaningless accent role)." },
    { slug: "semantic-color", diff: "Semantic colors are colors used only when they carry meaning, such as success, warning and error. Atlassian says not to use accent where there is meaning, drawing a clear line between the two." },
  ],
  wrong: [
    { text: "Change the accent color", why: "What changes depends on whether you mean the app accent color (buttons, selection), the 10% of 60-30-10, or CSS accent-color (form controls only). Also say where to paint it." },
    { text: "Change the button color with accent-color", why: "CSS accent-color applies only to browser form controls such as checkboxes, radio buttons, range inputs and progress bars (MDN). Paint ordinary buttons with background." },
    { text: "Show errors with the accent color", slug: "semantic-color", why: "Atlassian says not to use accent where there is meaning. For errors, ask for a semantic color (the error color)." },
  ],
  anatomy: {
    markup: [
      "Design concept: define a variable such as --color-accent and decide where it is used (this dictionary's note).",
      "CSS property: input[type=checkbox] { accent-color: #ea580c } — the browser may choose the checkmark color for contrast (this dictionary's note). MDN: it \"sets the accent color for user-interface controls generated by some elements\".",
    ],
    aria: ["Check the contrast of text on the accent color and of accent-colored elements (buttons, badges) on the background. Do not convey meaning with the accent color alone (Apple HIG 'Inclusive color')."],
    keyboard: ["If the accent color is the same as the focus indicator color, selection and focus can be confused — use a separate ring for focus (this dictionary's note)."],
  },
};

export default term;
