import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "token-tiers",
  tagline: "Tokens in layers: raw values → purpose → components",
  summary:
    "A structure that splits design tokens into a layer that holds raw values and a layer that attaches a purpose (meaning), with upper layers pointing to lower ones. Material 3 has three classes: reference tokens (all available values), system tokens (decisions that systematize the design language for a theme or context — \"This is where theming occurs\", and they point to different reference tokens for light and dark), and component tokens (attributes assigned to elements of a component, such as a button's icon color). Fluent uses two layers: global tokens store raw values such as hex regardless of context, and alias tokens add meaning to those values. The number and names of layers differ by source — see the table below.",
  table: {
    head: ["Layer", "Material 3", "Fluent"],
    rows: [
      ["Raw values", "reference (md.ref…) — all values", "global — context-agnostic raw values (hex, etc.)"],
      ["Purpose and meaning", "system (md.sys…) — where theming occurs", "alias — adds meaning to values"],
      ["Components", "component (md.comp…) — per component element (marked in Material 3: in development)", "(no layer)"],
    ],
  },
  usage: [
    "Material 3: system tokens should point to reference tokens rather than fixed values where possible, and component tokens point to system or reference tokens instead of fixed values such as hex.",
    "Dark mode is made by changing only the raw values that the purpose layer points to (Material 3: system tokens point to different references depending on the theme).",
    "Material 3: with three layers, you can change a decision across the whole system or for just one component.",
  ],
  confusables: [
    { slug: "design-tokens", diff: "Design tokens are the individual named values; token tiers are the structure that splits those tokens into layers that point to each other." },
    { slug: "color-palette", diff: "A color palette is a collection of raw color values and corresponds to the bottom of the token tiers (reference, global); the purpose layer picks and points to those colors (this dictionary's note)." },
  ],
  wrong: [
    { text: "Use --ref-blue-600 directly for the button background", why: "If you use raw values directly, you have to fix every component when the theme changes — Material 3: theming happens in the system layer." },
  ],
  anatomy: {
    markup: ["CSS variable chain: --button-bg → --sys-color-primary → --ref-blue-600 (this dictionary's note). The alias and curly-brace reference syntax of the DTCG draft is this kind of reference."],
    aria: ["Even with layers, check for each theme that the final values pass contrast requirements (this dictionary's note)."],
    keyboard: ["It is a value structure, so keyboard behavior does not change."],
  },
};

export default term;
