import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "search-results",
  tagline: "The screen that shows what was found after you enter a search query",
  summary:
    "The screen that shows results after you enter a query and search. In the Carbon Design System's search pattern, a basic search goes to a separate results screen, the number of results is always shown even when there are none, when there are no results it offers next actions and suggestions that help people find things, and it lets people choose filters that narrow the results. When there is scoped (category) search, only one scope can be chosen at a time, and 'All' is always included. Baymard Institute says the layout of the results screen greatly determines how usable the results are, and that a good layout lets users first gauge the results and their quality — did they get good matches, or do they have to search again. Apple HIG says to make clear what is currently being searched (the search scope).",
  usage: [
    "Results of site-wide or app-wide search, store product search, help search.",
    "Always show the number of results (even 0), and with scoped search, attach the count to each scope (Carbon). Reveal the current scope through the placeholder text, scope bar or title (Apple HIG).",
    "When there are no results, offer next actions and suggestions (Carbon) — buttons like checking the spelling or widening the scope to 'All'.",
  ],
  confusables: [
    { slug: "search-field", diff: "A search field is the single input where you enter a query. A search results page is the whole screen that comes after searching with that field (result count, filters, result list, no-results guidance)." },
    { slug: "empty-state", diff: "An empty state is the guidance screen when there's nothing to show. With 0 search results, the results screen uses an empty state inside it, and Carbon says to offer next actions and suggestions there." },
    { slug: "list-screen", diff: "A product listing page is a fixed list reached through a category or menu. A search results page is a list that changes with the query, so it comes with the query, the result count and no-results guidance." },
    { slug: "filter-panel", diff: "Filters are the area that narrows results further by criteria like color or price. A search results page is the whole screen showing what the query found, and filters sometimes go inside it." },
  ],
  wrong: [
    { text: "Make a search field", slug: "search-field", why: "You get just the input. If you also need the result count, filters and no-results guidance shown after searching, say 'search results page'." },
    { text: "If there are no results, show nothing", slug: "empty-state", why: "Carbon says to show the result count and suggest next actions even when there are no results." },
  ],
  anatomy: {
    markup: [
      "A search <form> inside <search> (or role=\"search\") → a heading with the result count and query → filters and scope → the results <ol>/<ul>.",
      "With no results, the query + suggestions + next-action buttons in the same place.",
    ],
    aria: [
      "This dictionary's demo: announces the result count with role=\"status\" (on every search).",
      "Label the scope selector 'Search scope'.",
    ],
    keyboard: ["Enter in the search field searches. Tab passes through scope → result links in that order."],
  },
};

export default term;
