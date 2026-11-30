import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "highlight",
  tagline: "Painting a few words in a text with a highlighter so they stand out",
  summary:
    "Paints a background color on a few words in a text, like a highlighter. HTML <mark> represents \"text which is marked or highlighted for reference or notation purposes due to the marked passage's relevance in the enclosing context\", and MDN says it can be used to show words that matched a search. Chakra UI Highlight is a component \"Used to highlight substrings of a text.\" MDN says not to use <mark> for code syntax coloring, and not to confuse it with <strong>, which means importance — <mark> is relevance, <strong> is importance.",
  usage: [
    "Words in search results that matched the query (MDN's example).",
    "Inside a quotation, to mark a part worth noticing that wasn't marked in the original — like running a highlighter over a book (MDN).",
    "To make something bold because it's important, use <strong>, not <mark> (MDN).",
  ],
  confusables: [
    { slug: "code-block", diff: "Syntax coloring in a code block is done with <span> and CSS, not <mark> (MDN). A highlight paints words relevant to the task at hand." },
    { slug: "quote", diff: "A quote sets apart a chunk of someone else's words and shows it with the source. A highlight can paint a few words inside that quote (MDN)." },
    { slug: "search-field", diff: "A search field is the input where you type the query. A highlight paints the matched words in the resulting text." },
  ],
  wrong: [
    { text: "Make the search terms bold", why: "You get <strong> (importance). For the parts that matched a search, say 'highlight (<mark>)' (MDN)." },
    { text: "Add highlighting to the code", slug: "code-block", why: "It's taken as code syntax coloring. For emphasizing words, say '<mark> highlight'." },
  ],
  anatomy: {
    markup: [
      "<p>… <mark>button</mark> …</p>. Change the look with CSS mark { background }.",
      "Chakra Highlight takes query (the words to find, can be several) and the text, with ignoreCase (ignore case), matchAll (every occurrence) and exactMatch (whole words) settings.",
    ],
    aria: [
      "There's no ARIA role corresponding to <mark> (MDN).",
      "The MDN <mark> page has no screen reader guidance. This dictionary's demo separately announces the number of matches with role=\"status\".",
    ],
    keyboard: ["<mark> isn't an interactive element. In this dictionary's demo, typing in the search field paints matches right away."],
  },
};

export default term;
