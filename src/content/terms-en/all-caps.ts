import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "all-caps",
  tagline: "Every letter in capitals — only for less than one line",
  summary:
    "Writing Latin-script text such as English entirely in capital letters. Butterick's Practical Typography says it's \"Fine for less than one line\", and explains that at normal body size capitals are harder to read than lowercase — we read more lowercase, so it's more familiar, and lowercase letters, with their tall, short and descending shapes, form word outlines, while capitals form rectangular outlines. It suits headings, headers, footers, captions and labels of less than one line, and it says to always add letter spacing and turn on kerning. Atlassian says to avoid all caps unless the text is an acronym, for readability, accessibility and localization, and Fluent also says \"Don't use all caps to get a user's attention because it's difficult to read\". Hangul has no upper and lower case, so it doesn't apply (this dictionary's note).",
  kinds: {
    parent: "Using capitals",
    children: [
      { name: "All caps (text-transform: uppercase)", note: "Makes every letter look capitalized — the text stays the same, only the look changes (Butterick, MDN)" },
      { name: "Small caps (font-variant-caps: small-caps)", note: "Butterick: short capitals made to go with lowercase — use real small caps and avoid fake ones" },
    ],
  },
  usage: [
    "Use it only for headings, headers, footers, captions and labels of less than one line (Butterick) and for English acronyms (Atlassian: fine for acronyms like ID, not for full words). Button copy isn't covered separately by either source — that call is this dictionary's note.",
    "Butterick: always add 5–12% letter spacing to capitals — see the letter-spacing entry.",
    "Don't set whole paragraphs in capitals — Butterick: for emphasis, a rule or border, an 'Important' heading, or a larger size works better.",
  ],
  confusables: [
    { slug: "letter-spacing", diff: "Letter spacing is a value that widens the space between all letters, and all caps turns letters into capitals. Butterick says to always add letter spacing to capitals, so the two are used together." },
  ],
  wrong: [
    { text: "Put the whole notice paragraph in capitals to make it stand out", why: "Butterick: paragraphs in capitals are very hard to read, so people end up skipping them. MDN: long text in capitals is hard to read for people with dyslexia." },
    { text: "Type it in capitals directly in the HTML", why: "Butterick says not to type with caps lock but to apply capital formatting — with CSS text-transform the original text stays as is, so it's easy to change." },
  ],
  anatomy: {
    markup: ["text-transform: uppercase; (MDN) / font-variant-caps: small-caps; — the letters themselves stay the same; only the look changes."],
    aria: ["MDN: large blocks of text made uppercase can be hard to read for people with cognitive difficulties such as dyslexia. Atlassian also gives accessibility as a reason."],
    keyboard: ["It's letter shape, so keyboard behavior doesn't change."],
  },
};

export default term;
