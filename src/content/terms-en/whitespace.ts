import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "whitespace",
  tagline: "Empty space between elements lets the eye rest",
  summary:
    "The unmarked empty space between and within elements. IxDF writes that \"Negative space—also, white space or whitespace—is the unmarked areas between and within a design's visual components\", that it may be any color, pattern or background image, and that it creates balance between elements and gives content \"breathing room\". Carbon says \"Empty space — also known as white space — is important in design\", that it separates sections, gives focus to particular elements and helps people process information, and that parts may be dense but the page as a whole must not be crowded — there should be white space to let the eye rest. Fluent also writes \"White space lets the eye rest and lets people process information.\"",
  usage: [
    "Give important elements more space around them — Carbon and Fluent: the more space around an element, the more important it looks, and elements packed together are easily passed over rather than processed one by one.",
    "Separate sections with space instead of lines (Carbon: it creates content sections without lines or other graphics).",
    "NN/g: in forms, placing labels closer to their own input fields and grouping related fields so that space shows the groups reduces response time and effort.",
    "Minimalism uses white space as its 'skeleton' (Smashing Magazine) — see the minimalism entry.",
  ],
  confusables: [
    { slug: "proximity", diff: "The law of proximity is the perceptual principle that close things are seen as one group, and white space is the empty space itself that creates that distance — increasing the space weakens the relationship (Carbon, Fluent)." },
    { slug: "spacing-scale", diff: "A spacing scale is a predefined list of values to use for spacing, and white space is the concept of empty space." },
    { slug: "minimalism", diff: "Minimalism is a whole visual style of taking things away, and white space is one of its core materials — one of the features of minimalism NN/g identifies is 'Maximized Negative Space'." },
    { slug: "density", diff: "Density is the amount of content held in the same space, and white space is the empty space itself that sets that amount — Material 3 raises and lowers density by changing padding and spacing." },
  ],
  wrong: [
    { text: "Fill it up so there's no empty space", why: "Carbon: if the whole page is crowded, the information becomes confusing and overwhelming — there should be white space for the eye to rest." },
  ],
  anatomy: {
    markup: ["Create it with margin, padding and gap (Carbon). Don't create spacing with empty <div>s (this dictionary's note)."],
    aria: ["White space isn't conveyed to screen readers — also group anything grouped by white space with structure such as headings, lists or fieldsets (this dictionary's note)."],
    keyboard: ["It's empty space, so keyboard behavior doesn't change."],
  },
};

export default term;
