import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "filter-panel",
  tagline: "An area that narrows a list by several criteria like color, size and price",
  summary:
    "An area that lets people narrow many items down by criteria such as color, size and price. Nielsen Norman Group (Kathryn Whitenton, 2014) separates the two: \"Filter means anything that analyzes a set of content and excludes some items. Faceted navigation is composed of multiple filters that comprehensively describe a set of content.\" It says faceted navigation is more flexible but more expensive to create and maintain, and its many options add interaction cost, so a simple filter is often faster. Carbon Design System (Filtering) distinguishes ways of selecting (single, multiple, multiple categories) and between filters that update on every selection and filters applied all at once with an \"Apply filters\" button, and says multiple categories should go in a vertical panel on the left or a horizontal bar above the data, not inside a menu or dropdown. If filters can be hidden in a drawer, dropdown or menu, it says to show, even when closed, how many filters are applied and a way to clear them without reopening, and to provide a way to clear each category at once and to clear all categories at once.",
  usage: [
    "When narrowing down to what you want among many items, such as products, documents or tables (Carbon). A simple filter is often easier to understand and quicker to use (Nielsen Norman Group: \"A simple filter can often be easier to understand and faster to use\").",
    "If only one category is chosen or a choice is made once, update instantly; if people choose across several categories while thinking it over, or results come back slowly, apply them all at once with an 'Apply filters' button (Carbon).",
    "If the filters are collapsed, show the applied count on the button, and let people clear applied filters without reopening them (Carbon).",
  ],
  confusables: [
    { slug: "chip", diff: "A filter chip is a pill component that turns one filtering criterion on and off. A filter panel is the whole area holding criteria across several categories, applying and clearing, and the result count. Applied filters are sometimes laid out as chips." },
    { slug: "search-results", diff: "A search results page shows the results found by a search query. A filter panel is the area that narrows those results (or a list) further by criteria, and sometimes sits inside a search results page." },
    { slug: "list-screen", diff: "A list screen is the whole screen that lays out items. A filter panel is the part attached beside or above it that narrows the list." },
    { slug: "drill-down", diff: "Drill down means pressing a value in a chart itself to go into it (the level below). A filter panel filters a list or chart by chosen conditions." },
  ],
  wrong: [
    { text: "Put a few chips above the list", slug: "chip", why: "You only get a row of chips, without the area for choosing across several categories, applying and clearing. To narrow by several criteria, say 'filter panel (faceted navigation)'." },
    { text: "Make a search results page", slug: "search-results", why: "You get a page of results found by a search query. Name the area that narrows results by conditions separately as a 'filter panel'." },
  ],
  anatomy: {
    markup: [
      "'Filters (applied count)' <button aria-expanded> → inside the panel, a <fieldset>+<legend> per category (checkboxes, radios) → (for the all-at-once mode) an 'Apply filters' <button>.",
      "Above the list: chips for applied filters (each with a '× clear' button) + 'Clear all' → result count → list <ul>.",
    ],
    aria: [
      "The filter button points to the panel with aria-expanded and aria-controls.",
      "This dictionary's demo: when the result count changes, it is read with role=\"status\". When a chip is cleared, focus moves to the next chip (or the filter button if there is none).",
    ],
    keyboard: ["Tab passes through the filter button, checkboxes, apply button and chips, and Space turns them on and off."],
  },
};

export default term;
