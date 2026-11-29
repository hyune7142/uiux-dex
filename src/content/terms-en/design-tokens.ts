import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "design-tokens",
  tagline: "Design values given names and stored in one place",
  summary:
    "Design values such as color, spacing and font size, stored under names that tell you how they're used. Material 3 says \"Design tokens are small, reusable design decisions that make up a design system's visual style. Tokens replace static values with self-explanatory names.\" and writes that a token consists of a code-like name (md.ref.palette.secondary90) and a value (#E8DEF8). Atlassian calls them \"name and value pairings that represent small, repeatable design decisions\", and Fluent calls them \"stored values used to assign Fluent styles like color, typography, spacing, or elevation, without hardcoding pixels and hex codes.\" The Design Tokens Community Group (a W3C community group) format document (2025.10, Final Community Group Report) defines a token as \"information associated with a human readable name, at minimum a name/value pair\" — while stating that it is not a W3C Standard.",
  usage: [
    "Use the same name for the same decision in design tools and in code — Material 3: it lets designers and developers speak the same language.",
    "Even when a value changes, the name and usage stay the same (Material 3) — dark mode, high contrast and brand themes are made by changing only token values (Atlassian, Fluent).",
    "USWDS analogy: tokens are a limited set of choices, like car radio presets that hold only a few chosen stations rather than every frequency.",
  ],
  confusables: [
    { slug: "token-tiers", diff: "Design tokens are the individual named values; token tiers are the layered structure that sorts them into raw values (Fluent global, Material 3 reference), usage (alias, system) and components (Material 3 component)." },
    { slug: "theme", diff: "A theme is one set of token values (light, dark, etc.); design tokens are the names given to those values — the same token name holds a different value in each theme (Atlassian)." },
    { slug: "color-role", diff: "Color roles are a system of naming colors by usage; design tokens are a way of naming and storing not only colors but also spacing, type and elevation — Material 3 implements color roles as tokens." },
  ],
  wrong: [
    { text: "Organize them into variables like --blue: #0066cc", slug: "color-role", why: "It's a value name (blue), so if dark mode puts in a value that isn't blue, the name lies. Use a usage name (color.link) — Material 3: tokens are named for how and where they're used." },
  ],
  anatomy: {
    markup: ["DTCG format example: { \"color-text-primary\": { \"$type\": \"color\", \"$value\": \"#000000\" } } — with aliases (values that point to another token) and composite tokens (a bundle of font + size + line height) (DTCG draft)."],
    aria: ["Managing contrast in one place through tokens makes it easier to check contrast for each theme (this dictionary's note — Fluent: tokens were built to ensure sufficient color contrast)."],
    keyboard: ["It is a way of storing values, so keyboard behavior doesn't change."],
  },
};

export default term;
