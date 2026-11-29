import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "brand-color",
  tagline: "The signature color that makes a product recognizable at a glance",
  summary:
    "The signature color that makes a product or company instantly recognizable. Fluent says \"Color is key to the immediate brand recognition of our suite of products\", gives each M365 app a dedicated brand color, and says to apply brand colors \"to create visual prominence, but also to anchor people in a specific product experience\" (buttons and CTAs, selected states). Atlassian says of the brand role: \"Use for primary actions or elements that communicate the Atlassian brand.\" GOV.UK has brand (#1d70b8) as one of its functional colors but says to use a function rather than copying the hex. Apple's HIG writes that in apps with primarily monochromatic content, \"choosing your brand color as the app accent color can be an effective way to … reflect your company’s identity\".",
  usage: [
    "Use it in small places that need to stand out, such as primary buttons, CTAs and selected states (Fluent).",
    "Do not overuse it on large surfaces — Fluent: \"Avoid overusing brand colors or using them on large surfaces as they can dilute a hierarchy and make an experience difficult to navigate.\"",
    "Apple's HIG: if you use your brand color to show that a borderless button is interactive, do not use the same or a similar color for noninteractive text.",
    "NN/g: following existing brand color guidelines when creating a color palette leaves fewer colors to choose from and creates a consistent brand experience.",
  ],
  confusables: [
    { slug: "primary-color", diff: "Primary is 'a role used for the most emphasized elements'; a brand color is 'a specific color that makes a product recognizable'. The brand color often goes in the primary slot (Atlassian brand = primary actions), but they are not the same — if the brand is red, you may set a separate primary color so it does not clash with the error color (this dictionary's note)." },
    { slug: "accent-color", diff: "In Apple's HIG, the accent color is the app color the system paints on buttons and selection highlights, and the brand color is one candidate that 'can go' in that slot (effective in apps with monochromatic content)." },
    { slug: "color-role", diff: "Color roles are a labeling system for where each color is used; a brand color is the actual color that fills the brand role (Atlassian) or the primary action slot within that system." },
  ],
  wrong: [
    { text: "Paint the whole screen in the brand color", why: "Fluent says using it on large surfaces dilutes the hierarchy. The buttons that really need to stand out get buried." },
    { text: "Make the brand color the accent color", slug: "accent-color", why: "Accent color means different things in different sources (app accent color, the 10% of 60-30-10, Atlassian's meaningless colors). Also say where to paint it (buttons, selection indicators)." },
  ],
  anatomy: {
    markup: ["This dictionary's note: define a single --color-brand and have role variables such as --color-primary point to it, so the role names stay the same even if the brand changes (GOV.UK uses the govuk-functional-colour(\"brand\") function instead of a hex)."],
    aria: ["Check the contrast of both text on the brand color and brand-colored text (links) on a white background — being the brand color does not exempt it from the standard (this dictionary's note)."],
    keyboard: ["It is a color, so keyboard behavior does not change."],
  },
};

export default term;
