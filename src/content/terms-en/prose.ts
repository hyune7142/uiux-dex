import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "prose",
  tagline: "A reading style applied at once to the headings, paragraphs and lists of long text",
  summary:
    "A region that applies a readable style all at once to the basic HTML (headings, paragraphs, lists, quotes, code, figures) inside a long text body, like a blog post, help article or terms. USWDS Prose: formats a block of running text — a maximum width for a 75-character (68ex) line length, and spacing between headings and sections. Primer Prose: renders basic HTML elements (h1–h6, p, strong, em, a, ul, ol, li, img, blockquote, code, figure, etc.) with Primer styles (there's a default maximum width, which can be turned off).",
  usage: [
    "Text bodies where you can't put a class on each element, like text from markdown or a CMS.",
    "Limit the line length of the body — USWDS: 75 characters (68ex).",
    "Primer: Prose doesn't sanitize the HTML you put in, so sanitize it before inserting.",
  ],
  confusables: [
    { slug: "line-length", diff: "Line length is the number of characters in one line of text (a single rule), while prose is a style bundle applied all at once to a whole body, from line length to heading spacing and list shapes." },
    { slug: "text-style", diff: "A text style is a bundle for each individual text role, like heading or body, while prose is a region that applies those roles automatically to the basic HTML elements in long text." },
  ],
  wrong: [
    { text: "Make the text bigger", why: "The whole body just gets bigger, while line length and heading spacing stay the same. For a full reading style for long text, say 'prose'." },
    { text: "Add a rich text editor", slug: "rich-text-editor", why: "You get an editor for writing. For a style that shows written text in a readable way, say 'prose'." },
  ],
  anatomy: {
    markup: ["Class-less h2, p, ul, blockquote and pre inside <article class=\"prose\">. Style them with descendant selectors like .prose h2 (this dictionary's note)."],
    aria: ["It's a style bundle, so no ARIA is needed. Don't skip heading levels (h1→h2→h3) (this dictionary's note)."],
    keyboard: ["There's no keyboard interaction."],
  },
};

export default term;
