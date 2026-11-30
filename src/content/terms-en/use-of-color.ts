import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "use-of-color",
  tagline: "Signal it with shape and text too, not just color",
  summary:
    "Don't use color as the only visual means of conveying information, indicating an action, prompting a response or distinguishing an element — WCAG 2.2 success criterion 1.4.1 Use of Color (A). The aim is for people who have trouble seeing color (partial sight, color vision deficiency, many older adults) and people using monochrome or limited-color displays to get the same information (W3C). Example: don't mark required form fields with red alone — also use something like an asterisk with a 'required' label (MDN).",
  usage: [
    "Examples W3C gives of conveying information by color alone: \"required fields are red\", \"error is shown in red\", \"Mary's sales are in red, Tom's are in blue\", marking links that open in a new window by color only, and signaling an empty required field with highlight color only.",
    "It doesn't mean don't use color — distinguishing by color is fine when another visual indicator is also present (W3C).",
    "A difference in lightness also counts as another visual distinction: if two colors differ not just in hue but also substantially in lightness, so the contrast ratio is 3:1 or more, it passes — e.g. a light green and a dark red. Distinguishing by reversing text and background colors also passes if the contrast is enough (W3C). However, when the meaning depends on recognizing a particular color (a green = correct / red = incorrect border), another indicator is needed regardless of contrast (W3C).",
    "Links in body text: there's a technique (G183) requiring a contrast of at least 3:1 between a link and the surrounding text when they differ only by color; adding an underline or similar also works. Distinguishing visited links by color alone isn't considered a failure, because it's outside the author's control (W3C).",
    "Apple's HIG also says \"Avoid relying solely on color to differentiate between objects, indicate interactivity, or communicate essential information\", and says to provide the same information with text labels or glyph shapes as well.",
    "In charts, give each line a different dash style and data-point shape so they can be told apart without color (USWDS). Carbon: you can use texture (patterns) instead of or along with color. Apple HIG: don't rely on color alone to tell data apart.",
  ],
  confusables: [
    { slug: "color-contrast", diff: "Color contrast is about whether the luminance difference between text or elements and the background is enough, and use of color is the criterion not to convey information through a color difference alone. W3C writes that when the meaning depends on accurately recognizing a particular color (e.g. green border = correct, red border = incorrect), an additional visual indicator is needed regardless of the contrast between the two colors." },
    { slug: "status-dot", diff: "A status dot is UI that easily ends up showing status by color. Don't leave just a colored dot — add a shape or text (Operational, Outage) — 1.4.1 is the basis for that." },
    { slug: "semantic-color", diff: "Semantic colors (success, warning, error colors) are colors that carry meaning, and use of color is the criterion not to convey that meaning by color alone — Fluent also says to pair semantic colors with other indicators." },
    { slug: "chart-text-alternative", diff: "A chart text alternative conveys a chart's content in text or a table to people who can't see the chart. Use of color is the principle of telling things apart by shape and text as well, not by color alone, even within the visible chart itself." },
  ],
  wrong: [
    { text: "For color-blind users, just switch red and green to blue and orange", why: "For users on a monochrome display or who can't see color at all, that's still conveying it by color alone. W3C says to use another visual means besides color (a lightness difference of 3:1 or more also counts — but when the meaning depends on recognizing a particular color (a green = correct / red = incorrect border), another indicator is needed regardless of contrast)." },
    { text: "Mark error fields with just a red border", slug: "inline-error", why: "That's \"error is shown in red\", one of W3C's examples of conveying information by color alone. Add an error message and an icon." },
  ],
  anatomy: {
    markup: ["Put text (a label or status name) or a shape (icon, pattern, underline) next to the color indicator. For charts, use legend text, patterns and direct labels."],
    aria: ["A status dot that differs only by color conveys nothing to screen readers either — keep the text visible or add the status name as hidden text (together with 1.3.1; W3C's note points to 1.3)."],
    keyboard: ["It isn't directly related to the keyboard, but show selected and focus states with an outline or weight too, not just a color change."],
  },
};

export default term;
