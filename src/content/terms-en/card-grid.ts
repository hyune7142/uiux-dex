import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "card-grid",
  tagline: "A list of same-size cards repeated in a grid",
  summary:
    "A list of cards of the same shape and size repeated in rows and columns. Each card is one item (a product, article or place), and the number of cards per row changes automatically with the screen width. This dictionary's home page is a card grid too.",
  usage: [
    "For browsing and choosing among products, places or works where the image matters. For quickly comparing mostly text, a list or a table works better (Nielsen Norman Group).",
    "Keep the inside of every card (image, title, summary, price) in the same order so the eye can scan quickly.",
    "To make the whole card clickable, stretch the single title link over the whole card, and do not stack several other buttons inside the card.",
  ],
  confusables: [
    { slug: "bento-grid", diff: "A bento grid uses tiles of different sizes to show importance; a card grid repeats cards of the same size." },
    { slug: "carousel", diff: "A carousel lets you flip through a few cards at a time in one spot; a card grid lays them all out at once." },
    { slug: "masonry-layout", diff: "A masonry layout gives up rows and fills cards of different heights into the shortest column to remove vertical gaps. A card grid keeps every row straight." },
    { slug: "grid-system", diff: "A grid system is an invisible alignment framework of columns, gutters and margins. A card grid is the result of repeating same-size cards on top of that framework." },
    { slug: "horizontal-scroll", diff: "A horizontal scroll list keeps cards in a single row and has you swipe sideways for the rest. A card grid wraps rows with the width and lays everything out downward." },
    { slug: "data-table", diff: "A data table lines the same attributes up in the same columns so you can compare numbers. A card grid puts one item on one card for scanning." },
    { slug: "card", diff: "A card is a single panel holding one subject. A card grid is the layout of many such cards at the same size in a grid." },
    { slug: "image-gallery", diff: "An image gallery collects photos of one subject and lets you pick a thumbnail to view it large. A card grid uses cards with an image, title and price so you can choose one of many subjects." },
    { slug: "list-screen", diff: "A resource index is the whole screen with a title, filters, count, items and pagination. A card grid is one of the ways to lay out the items on that screen." },
    { slug: "pricing-table", diff: "A pricing table is a section that places a few plans side by side and lines up prices and features so you can compare and pick one (ui-patterns.com). A card grid repeats same-size cards for scanning." },
    { slug: "proximity", diff: "The law of proximity is the perceptual principle that things close together look like one group. In a card grid, the space between cards making each card look separate is an example (The Decision Lab)." },
    { slug: "feed", diff: "A feed is a stream that keeps adding new posts; a card grid is a layout that places cards in a grid. Android sometimes lays out feeds as a grid." },
    { slug: "small-multiples", diff: "Small multiples repeat the same chart with the same axes for each group so you can compare. A card grid is a layout that places cards with different content in a grid." },
  ],
  wrong: [
    { text: "Lay out the products as a bento", slug: "bento-grid", why: "Each card ends up a different size, making it hard to compare products of equal weight." },
    { text: "Show the product cards as a slider", slug: "carousel", why: "You get a carousel that shows only a few cards and has to be flipped through." },
  ],
  anatomy: {
    markup: ["<ul> + display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)).", "Each card is an <article> inside an <li>, with the title as a link inside a heading tag (h2, h3)."],
    aria: ["Use <ul>/<li> so that it is read as a list along with its count.", "Even when the whole card is the clickable area, keep the accessible name short — just the title."],
    keyboard: ["One Tab per card (the title link). Many buttons inside a card make the Tab sequence long — keep only what is essential."],
  },
  libraryNotes: {
    "swiftui:LazyVGrid": "A grid container; the cards are separate",
    "compose:LazyVerticalGrid": "A grid container; the cards are separate",
  },
};

export default term;
