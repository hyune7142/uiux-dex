import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "empty-state",
  tagline: "A screen that explains why there is nothing to show and what to do next",
  summary:
    "When a list, dashboard or search result has nothing to show, a screen that does not leave the space blank but tells users why it is empty and what they can do to fill it. It occurs on first use, when a search returns no results, and when the user has cleared everything (such as finishing all to-dos). Nielsen Norman Group (Kate Kaplan, 2021) gives three guidelines: (1) communicate system status (a completely blank area does not tell users whether it is loading, has failed or is truly empty), (2) teach in place what the feature is and how to fill it, and (3) offer a button that leads straight to the first action that fills it. Briefly showing 'nothing here' before loading finishes and then replacing it costs trust.",
  usage: [
    "First-use screens (to-dos, cart, favorites), no results from a search or filter, and an inbox where everything has been handled.",
    "A short title (what is missing) + a one-line description (how to fill it) + one primary button. For no search results, show the search term and suggest checking the spelling or clearing filters.",
    "Show a skeleton or spinner while loading and an error message on failure — show the empty state only when it is certain to be empty.",
    "Empty states in charts: separate no data (Empty) from no data matching the filter (No match — with a button that returns to the default view) (Cloudscape). Material: an empty graph or chart can tell users what they will see once there is data.",
  ],
  confusables: [
    { slug: "skeleton", diff: "A skeleton signals 'loading' — the content is coming soon. An empty state is a result screen saying loading has finished and there really is no content." },
    { slug: "spinner", diff: "A spinner signals that you are still waiting. An empty state appears when the wait is over and there are zero results." },
    { slug: "onboarding", diff: "Onboarding is a separate guided flow shown when the app is first opened. An empty state uses the empty spot within the real screen for guidance — Nielsen Norman Group says teaching in place like this is remembered better than a separate tutorial." },
    { slug: "file-upload", diff: "A dashed-border drop zone may look empty, but it is an input spot that accepts files. An upload button is sometimes placed inside a 'no files yet' empty state." },
    { slug: "error-page", diff: "An error page is for when the page itself does not exist (404) or the service has stopped and cannot be opened. An empty state is for when the screen opened but has zero items." },
    { slug: "search-results", diff: "A search results page holds the result count, filters and the list of results. When there are zero results, an empty state is used within it, and Carbon advises offering next steps and suggestions." },
    { slug: "illustration", diff: "An illustration is an explanatory picture used in places such as empty states — Atlassian says to use spot illustrations that capture a single concept in empty states and error states." },
  ],
  wrong: [
    { text: "Show a loading indicator when the list is empty", slug: "spinner", why: "Even with zero results it looks like it is still waiting. What shows the empty result and how to fill it is an 'empty state'." },
    { text: "If it's empty, just say 'No data'", why: "Why it is empty and what to do are missing, so users get stuck. Ask for a title + description + next-action button together." },
  ],
  anatomy: {
    markup: [
      "A region in place of the list holding a title (h2/h3), a description <p> and a primary <button> or link. If the illustration is decorative, alt=\"\".",
      "Design four distinct states: loading / error / empty / has content.",
    ],
    aria: [
      "When search or filter results drop to zero, announce 'No results' with role=\"status\" (WCAG 4.1.3).",
      "Do not leave the list element empty; replace it with the empty state region (an empty <ul> is read as 'list, 0 items').",
    ],
    keyboard: ["The empty state's primary button must be reachable directly with Tab. Pressing it moves focus to where content is added (an input or a create dialog)."],
  },
};

export default term;
