import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "neutral-color",
  tagline: "The blacks, whites and grays that form a screen's base",
  summary:
    "The family of blacks, whites and grays, carrying no meaning of their own, that make up a screen's backgrounds, text and lines. Fluent says \"The neutral palette consists of the black, white, and grays that ground an interface. These colors are used on surfaces, text, and layout elements.\", and writes that in components they can also indicate state changes. Atlassian says \"Neutral colors apply to most backgrounds, text, and shapes in our experiences\" and \"They don’t typically have a meaning associated with them, though they can imply things like disabled states.\" Carbon says \"The neutral gray family is dominant in the default themes\" and that subtle shifts in value divide content into zones, and USWDS defines base as \"a project’s neutral color, typically some tint of gray, and usually used as the text color throughout.\"",
  usage: [
    "Use neutrals for backgrounds, cards, body text and dividers, and save chromatic colors (primary, semantic colors) for places that need to stand out (Carbon: additional colors sparingly and purposefully).",
    "Fluent: use lighter neutrals on surfaces to bring forward the main area of focus and create hierarchy.",
    "Atlassian keeps separate neutral ramps (steps) for light and dark.",
    "NN/g: in the 60-30-10 rule, the dominant color (60%) and the secondary color (30%) should usually be relatively neutral colors.",
  ],
  confusables: [
    { slug: "surface-color", diff: "Surface is a place (role) — 'backgrounds and large areas' — while neutral colors are the gray family (material) mostly used in that place. Some systems add a light tint to surfaces." },
    { slug: "color-role", diff: "Color roles are names of uses, like 'background' or 'secondary text', while neutral colors are the gray steps that go into those places." },
  ],
  wrong: [
    { text: "Make the secondary text light gray", why: "Saying only 'light' tends to leave contrast short. Say the step along with 'at least 4.5:1 against the background'." },
    { text: "Make it a gray button", why: "NN/g: a gray button can unintentionally look disabled. Atlassian also says neutral colors can imply a disabled state." },
  ],
  anatomy: {
    markup: ["This dictionary's note: create steps (values) like --gray-50 … --gray-900, and point to them in components through role variables like --color-bg and --color-text-muted."],
    aria: ["Gray text easily falls short on contrast — secondary text at body size also needs 4.5:1 (see the color contrast entry). Disabled indications are an exception to the contrast requirement, but make the state recognizable by more than color too (this dictionary's note)."],
    keyboard: ["It's a color, so keyboard behavior doesn't change."],
  },
};

export default term;
