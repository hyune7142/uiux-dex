import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "category-page",
  tagline: "The first screen of one category, guiding people on to its subcategories",
  summary:
    "A screen that, when you enter one product category (e.g. Kitchen), guides you to its subcategories before laying out products right away. Nielsen Norman Group (Kate Moran, 2022) treats the category page as something like the homepage of a particular product category (\"Category pages act like homepages for a particular product category\"), and says it has a subcategory menu with descriptions or representative photos and can show a few products. It also points out that people have to go through one more step to see products. Baymard Institute separately names the 'intermediary category page' used at the first 1–3 levels of a site's hierarchy, and says to give each subcategory a small thumbnail so the differences are clear, and to make the subcategory tiles the first thing seen on entering the screen. Baymard's distinction: the category page helps people get to products, and the product listing page (PLP) is where they browse and filter products.",
  usage: [
    "The upper levels of a shop with many products and several levels of categories (Kitchen → Tumblers, Pots, Plates).",
    "Put tiles of a small thumbnail + name for each subcategory at the top of the screen (Baymard).",
    "Nielsen Norman Group says that because people have to go through one more step to see products, traditional category pages should be used \"only when they are truly necessary\" — usually for complex products or sites with many subcategories — and people should be able to skip them with links from the main menu straight to subcategories.",
  ],
  confusables: [
    { slug: "list-screen", diff: "A list screen is where products are laid out and filtered. A category page comes before it and lets people choose which list to go to through subcategory tiles (Baymard)." },
    { slug: "landing-page", diff: "A landing page is the first page of the whole site. A category page is the first screen of one category — in Nielsen Norman Group's words, 'the homepage of that category'." },
    { slug: "mega-menu", diff: "A mega menu is a large menu that opens from the header and shows the subcategories all at once. A category page is a single screen holding the subcategories as photo tiles." },
  ],
  wrong: [
    { text: "Lay out all the kitchen products", slug: "list-screen", why: "You get a product list screen. To guide people to subcategories first, say 'category page'." },
    { text: "List the subcategories as text links only", why: "Baymard says to give each subcategory a small thumbnail so the differences are clear. Ask for photo tiles." },
  ],
  anatomy: {
    markup: [
      "<h1> (category name) → subcategory list <ul>, one link per item (small thumbnail + name + product count).",
      "The photo has its name beside it, so if it is decorative use alt=\"\".",
    ],
    aria: [
      "This dictionary's note: if the subcategory list has an aria-label (e.g. 'Kitchen subcategories'), many screen readers read out the list name together with the number of items.",
      "This dictionary's demo: when coming back from the list, focus returns to the chosen tile.",
    ],
    keyboard: ["Tab moves through the tiles in order, and Enter goes in."],
  },
};

export default term;
