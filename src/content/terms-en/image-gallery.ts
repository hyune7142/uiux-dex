import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "image-gallery",
  tagline: "A photo collection laid out small at a glance, to pick one and view it large",
  summary: "A photo collection that lays out several photos at once as small images (thumbnails) and shows one large when you pick it. The 'large photo + row of small photos below' on a shopping product page and the grid of small photos in a photo album are this. It differs from a carousel, which flips through one at a time in one spot, in that all the photos are visible at once; the window that shows a chosen photo covering the whole screen is a separate component called a lightbox (galleries often open a lightbox). Each photo needs alt text saying what is pictured (WCAG 1.1.1), and off-screen photos are loaded later with loading=\"lazy\".",
  usage: [
    "To view photos from several angles and compare them, as for products, lodging or artworks.",
    "Make the small photos pressable buttons — put the photo's content in the name, and set aria-current on the photo currently shown large.",
    "If there are very many photos, use a grid + pagination or 'Load more'; if heights vary, use a masonry layout.",
  ],
  confusables: [
    { slug: "lightbox", diff: "A lightbox is a window that shows one photo large, covering the whole screen. An image gallery is a collection of photos laid out on the page, and pressing a photo often opens a lightbox." },
    { slug: "carousel", diff: "A carousel flips through one at a time in one spot and hides the rest. An image gallery shows all the small photos at once to pick from." },
    { slug: "masonry-layout", diff: "Masonry is a 'layout method' that stacks cards of different heights in a staggered way. An image gallery is a photo-collection 'component', which sometimes uses masonry as its layout." },
    { slug: "card-grid", diff: "A card grid lays out cards with a photo, title and price so you choose among the products themselves. An image gallery gathers only the photos of one subject to view them large." },
    { slug: "aspect-ratio", diff: "Aspect ratio is the rule that gives photo slots the same shape; an image gallery is the component that gathers and shows the photos." },
  ],
  wrong: [
    { text: "Make the product photos a carousel", slug: "carousel", why: "You get a slider you have to flip one at a time, so people don't know there are photos from other angles. If all the small photos are visible, it's an 'image gallery'." },
    { text: "Make a photo lightbox", slug: "lightbox", why: "Only the window that appears on press gets built, and the collection of small photos laid out on the page is left out." },
  ],
  anatomy: {
    markup: ["Large photo <figure> (<img alt> + <figcaption>) + <button>s (with <img alt=\"\"> and a name) inside a <ul> of small photos.", "Off-screen photos get loading=\"lazy\"; set width and height so the layout doesn't shift."],
    aria: ["Put the photo's content in each small photo button's name ('Photo 3: side view'), and aria-current=\"true\" on the one currently shown.", "When the large photo changes, change the figcaption with it so screen readers can read the new description."],
    keyboard: ["Tab moves through the small photo buttons; Enter or Space shows one large. (If there are many small photos, it's fine to stop once and move with the arrow keys.)"],
  },
};

export default term;
