import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "pull-to-refresh",
  tagline: "A gesture of pulling down from the top of a list and releasing to load fresh content",
  summary:
    "A gesture where you pull the screen down with your finger from the top of a list and release it to load the content again. ui-patterns.com says that while pulling, a refresh indicator appears above the list to show progress, and that releasing before the threshold cancels the refresh and the indicator disappears. It is used for lists with the newest items on top, such as feeds and inboxes, and on touch screens; it says to keep the refresh indicator until the new content is visible, to show it only when the user pulls, and not to use the same indicator for automatic syncing. Because the gesture is a hidden control, it is not as easy to discover as a visible 'Refresh' button, and it says to consider a button for screens that move in every direction like maps, for lists with the oldest items on top, and for unordered lists. The Android developer documentation (Add swipe-to-refresh to your app) calls the same action swipe-to-refresh, and says to also put a refresh action in the app bar's overflow menu so that users who can't use the gesture can refresh with external devices such as a keyboard or D-pad. The Compose documentation (Pull to refresh) describes it as a component that lets users \"drag downwards at the beginning of an app's content to refresh the data\".",
  usage: [
    "Feeds and inboxes with the newest items on top (ui-patterns.com).",
    "Give people who can't use the gesture another way to refresh. The Android developer documentation says to put it as an item in the app bar's overflow menu — saying that if it looks like a button, people may take it for an action different from pulling.",
    "For maps, oldest-first lists and unordered lists, a visible refresh button (ui-patterns.com).",
  ],
  confusables: [
    { slug: "spinner", diff: "A spinner is a single spinning circle that says something is in progress. Pull to refresh is the whole thing — the gesture of pulling the list and the reload that follows — and shows an indicator like a spinner at the top while loading." },
    { slug: "infinite-scroll", diff: "Infinite scroll appends older items when you reach the bottom end of a list. Pull to refresh loads new items at the top when you pull from the top." },
    { slug: "overscroll-bounce", diff: "Overscroll bounce is the reaction of pulling at the end and springing back. MDN covers, in the same paragraph, that mobile browsers show a bounce or a refresh at the ends." },
  ],
  wrong: [
    { text: "Load more when the end of the list is reached", slug: "infinite-scroll", why: "You get infinite scroll, which appends older items at the bottom end. To pull from the top and get new content, say 'pull to refresh'." },
    { text: "Show a loading indicator when reloading", slug: "spinner", why: "You only get a spinning indicator, and the pulling gesture is left out. If you want the gesture too, say 'pull to refresh'." },
  ],
  anatomy: {
    markup: [
      "Header 'Refresh' <button> → pull strip (where the gesture is received) → refresh indicator (shown as far as it is pulled) → list <ul>.",
      "On the web, receive the drag with pointer events, and apply touch-action: none only to the small area that receives the gesture (in this dictionary's demo, the pull strip above the list) so the list's vertical scrolling and the browser's built-in pull to refresh aren't blocked (this dictionary's note).",
    ],
    aria: [
      "This dictionary's demo: while refreshing, the list has aria-busy=\"true\", and when done the number of new messages is read out with role=\"status\".",
    ],
    keyboard: ["This dictionary's demo: instead of the gesture, Tab to the header's 'Refresh' button and press Enter or Space. The Android documentation recommends this alternative as an overflow menu item, but the demo keeps it as a button so it's easy to find."],
  },
};

export default term;
