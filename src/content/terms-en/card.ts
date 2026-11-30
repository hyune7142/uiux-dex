import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "card",
  tagline: "A single rounded panel holding one subject's photo, title and summary",
  summary: "A container that groups a photo, title, short description and actions about one subject — a product, article or place — in a single panel. One card should make sense on its own and acts as an entry point you press to get to more detail (Nielsen Norman Group). Carbon Design System has a simpler container called a 'tile' instead of a card, and explains that cards are built from tiles. A layout of many cards laid out in a grid is a 'card grid'; this entry is one card within it.",
  usage: [
    "To preview products, destinations or articles where the photo matters, and lead to the detail page.",
    "One card = one subject. Don't mix different content in one card.",
    "To make the whole card pressable, extend a single title link, and add other buttons such as save or share separately only when truly needed.",
  ],
  confusables: [
    { slug: "card-grid", diff: "A card grid is a layout of many same-sized cards in a grid. A card is one of them, holding the content of one subject." },
    { slug: "hover-card", diff: "A hover card is a preview panel that floats up briefly when you hover over a link. A card is always placed in the page." },
    { slug: "stat-card", diff: "A stat card is a kind of card that shows one number and its change in large type, like 'Revenue $12,400 ▲12%'. A general card holds a photo, title and summary." },
    { slug: "list", diff: "A list lays out one item per row, tightly stacked, so text can be scanned quickly. Cards have photos and white space, so each one catches the eye on its own." },
    { slug: "kanban-board", diff: "A kanban board is a board that tracks status by moving cards with tasks between columns such as 'To do, In progress, Done'. A card is one item placed on it." },
    { slug: "media-object", diff: "A media object is a layout of an image column + a text column (MDN). It's used inside cards, and also in list rows without a card — this dictionary's note." },
    { slug: "common-region", diff: "Common region is the perceptual principle of seeing things inside the same boundary as one group. It's why a card's border and background make the photo, title and info read as one subject (NN/g)." },
  ],
  wrong: [
    { text: "Show the destinations as cards", slug: "card-grid", why: "You get a layout of many cards (a card grid), not the makeup of one card. To decide what one card looks like, say 'a single card'." },
    { text: "Show a card when hovering over the place name", slug: "hover-card", why: "You get a hover card that floats up on hover. If it's a panel always placed in the page, just say 'card'." },
  ],
  anatomy: {
    markup: ["Inside an <article>: a photo (<img alt>), a title (<a> inside an h2 or h3), a description and action buttons.", "Making the whole card pressable: extend the title link's ::after with position:absolute; inset:0. Don't wrap the link around the whole card."],
    aria: ["Keep the link name short, just the title — wrapping the whole card in an <a> makes it read out at length, including the photo description and price.", "If the photo is decorative, alt=\"\"."],
    keyboard: ["Tab stops at the title link, then the buttons inside the card. Enter goes to the detail page."],
  },
};

export default term;
