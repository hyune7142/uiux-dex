import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "quote",
  tagline: "A chunk of text that sets apart someone else's words and shows the source",
  summary:
    "Sets the words of another person or source apart from the body text, along with who said them. HTML <blockquote> indicates \"that the enclosed text is an extended quotation\", is usually shown indented, and can give the source URL in the cite attribute (MDN). Per the specification, the attribution for a quotation goes outside the <blockquote> (MDN). Short inline quotations use <q>. The Red Hat Design System describes Blockquote as \"a styled blockquote for featuring quotes with an icon and attribution\", and says to use it for customer testimonials, expert opinions and notable statements.",
  usage: [
    "When featuring customer testimonials, expert opinions and notable statements (Red Hat).",
    "Always include the quoted text, and include who said it whenever possible (Red Hat).",
    "Don't put interactive elements such as buttons and links inside a quote (Red Hat).",
    "Center alignment only for short quotes — centering long text makes it hard to read (Red Hat).",
  ],
  confusables: [
    { slug: "callout", diff: "A callout is a note or warning box this document itself emphasizes. A quote brings in the words of another person or source and attaches the source." },
    { slug: "highlight", diff: "A highlight (<mark>) paints a few words in a text with a highlighter. A quote sets apart a whole chunk of words and shows it with the source. A <mark> inside a quote is emphasis that wasn't in the original (MDN)." },
    { slug: "testimonials", diff: "A testimonials section gathers customers' words in quote form, with names and titles, as evidence for trusting the product (Primer)." },
  ],
  wrong: [
    { text: "Put the review in a highlight box", slug: "callout", why: "You get a note or warning callout box with no place for the source. For someone else's words, say 'quote (blockquote)'." },
    { text: "Highlight the review sentence", slug: "highlight", why: "A few words get painted with <mark>. To set apart a chunk of words, say 'quote'." },
  ],
  anatomy: {
    markup: [
      "<figure><blockquote cite=\"URL\">…</blockquote><figcaption>Source</figcaption></figure> — the attribution goes outside the blockquote (MDN; the MDN example puts the figcaption before the blockquote).",
      "Wrap the title of a work in <cite> (MDN: <cite> marks up \"the title of a creative work\"). The cite attribute is the URL of the source document (MDN).",
      "Short inline quotations use <q> (MDN).",
    ],
    aria: [
      "The implicit role of <blockquote> is blockquote (MDN).",
      "Red Hat Blockquote uses <figure>, <blockquote> and <figcaption> so screen readers convey the quote and its source.",
    ],
    keyboard: ["It isn't an interactive element, so Tab doesn't stop on it."],
  },
};

export default term;
