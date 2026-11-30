import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "detail-screen",
  tagline: "A screen showing one item chosen from a list in detail, with what you can do with it",
  summary:
    "A screen that shows one item chosen from a list in detail and lets you act on that item (buy, edit). Nielsen Norman Group (Katie Sherwin, 2019) lists what a product page should have at minimum: a descriptive product name, recognizable photos and a way to enlarge them, a price including extra charges, options like color and size and how to choose them, stock availability, a clear way to add to the cart with clear feedback that it was added, and a short, substantive description. ui-patterns.com's product page groups related information into chunks and usually has four things: product name, main photo, price and an 'Add to cart' button. Shopify's app template (Details) puts the information that defines the resource in a wide main column and supporting information like status, metadata and summaries in a side column, and has a breadcrumb so people can return to the previous screen without the browser's back button.",
  usage: [
    "A single item reached from a list, like a store product, or one order or customer in an admin screen.",
    "Keep what's needed for a purchase decision (photos, price, options, stock, add button) visible on one screen, and when the add button is pressed, give clear feedback that it was added (Nielsen Norman Group).",
    "In an admin screen, the main column holds the content to edit and the side column holds status and summary (Shopify). Include a breadcrumb back to the list.",
  ],
  confusables: [
    { slug: "list-detail", diff: "A list-detail (master-detail) layout places the list and the detail side by side on one screen. A detail screen is a single screen, separate from the list, filled with just one item." },
    { slug: "list-screen", diff: "A product listing page is the earlier step of scanning many and choosing. A detail screen is the next step of looking at one of them in detail." },
    { slug: "shopping-cart", diff: "A shopping cart screen gathers several added products, lets you change quantities and moves on to ordering. A detail screen is where you look at one product and add it." },
  ],
  wrong: [
    { text: "Attach the details next to the list", slug: "list-detail", why: "You get a master-detail layout with the list and detail side by side. If it's a screen for viewing just one item, say 'detail screen'." },
    { text: "Just an add button is enough", why: "Nielsen Norman Group says to include clear feedback when something is added. Ask for the message shown after adding as well." },
  ],
  anatomy: {
    markup: [
      "<nav aria-label=\"Breadcrumb\"> → <h1> (item name) → photo + info (price, options <fieldset>, stock) → primary action <button> → description <section>.",
      "In an admin screen, a two-column layout of main and side columns (on narrow screens, stack the main column then the side column).",
    ],
    aria: [
      "This dictionary's demo: announces the add result with role=\"status\" and leaves focus on the add button.",
      "Make option choices a radio group with a <legend> to announce what is being chosen.",
    ],
    keyboard: ["Tab passes through breadcrumb → options → add button in that order. Radios change with the arrow keys."],
  },
};

export default term;
