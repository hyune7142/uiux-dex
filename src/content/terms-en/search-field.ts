import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "search-field",
  tagline: "An input with a magnifier where you type words to find things",
  summary:
    "An input where you type the words you're looking for and get results with Enter (or a search button). It usually comes with a magnifier icon and a clear (×) button. In HTML it's an <input type=\"search\">, and the whole search area is wrapped in a <search> element (or role=\"search\") so screen readers can jump straight to it as a 'search' region. Nielsen Norman Group recommends that sites with a lot of content not hide search behind a single icon, but show it as a visible input, wide enough that common queries aren't cut off.",
  usage: [
    "When there is so much content or so many products that menus can't find it all. As an always-visible field at the right of the header or above a list.",
    "If you open a suggestion list while the user types and let them pick from it, you're also using the combobox (search suggestions) pattern.",
    "When there are no results, don't just show 'No results' — guide people to check spelling, try similar words or remove filters. Read out the result count with a status message.",
  ],
  confusables: [
    { slug: "input-group", diff: "An input group is a general frame for attaching a unit, prefix text or button to any field. A search field is a search-only field from that family, with a magnifier and a clear button attached." },
    { slug: "combobox", diff: "A combobox is an input where a suggestion list opens as you type and you 'pick' one of them. A search field 'submits' the words exactly as typed and gets a results page or list. Attach a suggestion list to a search field and it becomes the combobox pattern." },
    { slug: "text-field", diff: "A text field is a field for writing a value like a name or address and submitting it with a form. A search field is a search-only field (type=\"search\") with magnifier and clear buttons, where Enter means search." },
    { slug: "command-palette", diff: "A command palette is a window opened with a shortcut where you pick a 'command' and run it right away. A search field finds content and shows results." },
    { slug: "highlight", diff: "A highlight (<mark>) colors the words in the result text that matched the query. A search field is the input where you enter the query." },
    { slug: "search-results", diff: "The search results screen is the whole screen that appears after searching with a search field (result count, filters, result list, no-results guidance). A search field is just the one field where you enter the query." },
    { slug: "recognition-over-recall", diff: "Recognition over recall is the principle of letting people see and pick. Making up a query from scratch is recall, and showing recent searches or search history turns it into recognition (NN/g, IxDF)." },
  ],
  wrong: [
    { text: "Make an autocomplete input", slug: "combobox", why: "You get a combobox where you pick one item from a suggestion list. If you submit words and get results, say 'search field'." },
    { text: "Add a search icon", why: "You get just a magnifier button, and the field only opens when you press it. To keep the field always visible, say 'a visible search field'." },
  ],
  anatomy: {
    markup: [
      "<search><form action=\"/search\" (no role)><label for=\"q\">Search products</label><input id=\"q\" type=\"search\" name=\"q\" enterkeyhint=\"search\"><button>Search</button></form></search>",
      "To also support old browsers that don't know <search>, use <form role=\"search\">. If a page has more than one search, tell them apart with aria-label (e.g. 'Search site', 'Search products').",
    ],
    aria: [
      "It must have a label (even a visually hidden one). Placeholder text can't stand in for a label.",
      "Announce the result count and no results with role=\"status\" (WCAG 4.1.3). Give the clear button a name like 'Clear search'.",
    ],
    keyboard: ["Enter: search", "Esc: clear the query (default behavior of type=\"search\")", "Tab: to the clear and search buttons"],
  },
  libraryNotes: {
    "shadcn:Input + Button": "Inline example",
    "compose:SearchBar, DockedSearchBar": "Experimental API (opt-in required)",
  },
};

export default term;
