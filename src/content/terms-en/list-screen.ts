import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "list-screen",
  tagline: "A screen that lays out many items of one kind for picking one to open",
  summary:
    "A screen that lays out many items of the same kind (products, orders, posts), lets you filter them, and lets you pick one to go into its details. Shopify's app template (Resource index) is a screen for managing multiple resources and acting on them; it shows an empty state only when there are none yet, shows a table once there is at least one, and uses pagination in the table past 100 rows. Baymard Institute defines the product listing page (PLP) as the page that \"displays a grid or list of products\", and says to show price and key attributes right in the list and to give every item a thumbnail. Nielsen Norman Group (Aurora Harley, 2018) says each list item should have at least a meaningful name, an image, an indication of other colors or options, and a price. A card grid or a data table is a way of laying out the items on this screen.",
  usage: [
    "When scanning items of the same kind and picking one to open, as in product lists or managing orders, customers or posts.",
    "Put the information needed for comparison (name, image, price, rating, stock) in the list items so people don't have to open each detail page (Nielsen Norman Group).",
    "Show the result count next to each filter, and show the chosen filters as removable chips (Baymard). When nothing has been created yet, show an empty state (Shopify: \"has not created any … yet\"). When a filter leaves zero results, also switch to an empty state with 'Clear filters' (this dictionary's note).",
  ],
  confusables: [
    { slug: "card-grid", diff: "A card grid is a way of laying out items as cards in a grid. A list screen is the whole screen holding the heading, filters, count, items and pagination, and its items can be laid out as a card grid or as a table." },
    { slug: "data-table", diff: "A data table is a component for comparing and sorting by rows and columns. Shopify's list screen template shows a table once there is at least one resource — the table is one part inside the screen." },
    { slug: "detail-screen", diff: "A details page is the next screen, showing one item chosen from the list in detail. A list screen is the step before it, where you scan many." },
    { slug: "category-page", diff: "A category page guides the way with subcategory tiles, while a list screen lays out and filters products — Baymard: the category page helps people get to products, and the PLP is where they browse and filter products." },
    { slug: "search-results", diff: "A search results page is a list found by a search query, so it comes with the query, the result count and a no-results message. A list screen is a fixed list reached through a category or menu." },
    { slug: "filter-panel", diff: "A filter panel is the part that narrows a list by several criteria. A list screen is the whole screen holding that panel, the list and pagination." },
  ],
  wrong: [
    { text: "Lay out the products as cards", slug: "card-grid", why: "You only get a card layout. For a screen with a heading, filters, a count and an empty state, say 'list screen'." },
    { text: "Just list the product names", why: "Nielsen Norman Group says to include images, prices and options in the list so people can compare. Ask for the information each item should show as well." },
  ],
  anatomy: {
    markup: [
      "<h1> (resource name + count) → filter, sort, view switch → item list (<ul> or <table>) → pagination or load more.",
      "Wrap each whole item in a single link to its details, and keep buttons inside it (add to cart, favorite) outside the link.",
    ],
    aria: [
      "This dictionary's demo: when filtering changes the count, it is announced with role=\"status\", like 'In stock: 3 items'.",
      "Indicate the currently selected view of the view switch with aria-pressed or radios.",
    ],
    keyboard: ["Tab passes through filters → view switch → items in that order. Enter on an item opens its details."],
  },
};

export default term;
