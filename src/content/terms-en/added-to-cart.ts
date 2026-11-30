import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "added-to-cart",
  tagline: "A confirmation after adding a product that shows what was added and where to go next",
  summary:
    "A flow that, after 'Add to cart' is pressed, confirms what was added and lets people choose where to go next: keep shopping, view the cart or check out. Nielsen Norman Group (Page Laubheimer, 2018) says to use a second, more noticeable indicator in addition to the count badge on the cart icon (and the subtotal if possible), and to avoid overlays that disappear on their own after a moment, since they make it impossible to look at what was added again. The recommended approaches are an overlay or popover that doesn't cover the product information and doesn't disappear on its own, a banner at the top of the product page, or an interstitial page with 'View cart', 'Check out' and 'Continue shopping' buttons, and whichever is used should show the product photo (in the chosen options), name, price, quantity added and chosen options. It says many test participants accidentally added the same product again and again, so it recommends putting a note that the item is already in the cart next to the add button and changing the button's label to something like 'Add Another'. Baymard Institute says that after adding, users want one of three things — keep shopping, check the cart, or check out right away — and that when the paths on the confirmation are unclear or their names vague, people get lost about where to go.",
  usage: [
    "After 'Add' on a shop's product page. The icon badge alone isn't enough; pair it with a more noticeable confirmation (Nielsen Norman Group).",
    "A confirmation panel that doesn't disappear on its own, with the photo, name, price, quantity and options plus 'View cart', 'Check out' and 'Continue shopping' (Nielsen Norman Group, Baymard).",
    "After adding, change the add button to 'Add another' and put 'You have 1 in your cart' beside it (Nielsen Norman Group).",
  ],
  confusables: [
    { slug: "toast", diff: "A toast shows one line of text and disappears on its own — Nielsen Norman Group says to avoid overlays that quickly disappear for add-to-cart confirmation. An added-to-cart confirmation shows the added product's details and the next paths until the user closes it." },
    { slug: "badge", diff: "A badge is the single count indicator on the cart icon. Nielsen Norman Group says a badge alone isn't enough and to use a more noticeable added-to-cart confirmation alongside it." },
    { slug: "shopping-cart", diff: "A shopping cart screen gathers all the added products to change quantities and totals. An added-to-cart confirmation is a short step that confirms the one product just added and lets people choose whether to go to the cart." },
  ],
  wrong: [
    { text: "Show a toast when something is added", slug: "toast", why: "You get a one-line message that appears briefly and disappears, so what was added can't be seen again. Say 'an added-to-cart confirmation panel that doesn't disappear on its own'." },
    { text: "Put a number on the cart icon", slug: "badge", why: "You only get a count badge. To show the added product and the next paths, say 'added-to-cart confirmation'." },
  ],
  anatomy: {
    markup: [
      "Header cart link (badge count, subtotal) → product information → 'Add to cart' <button> → confirmation area (<h3> 'Added to your cart', photo, name, options, quantity, price, three buttons, close button).",
    ],
    aria: [
      "Put both the count and the subtotal in the cart link's name (e.g. 'Cart, 1 item, $18.00').",
      "This dictionary's demo: when an item is added, the added product is read out with role=\"status\" and focus moves to the confirmation area's heading. Closing it returns focus to the add button.",
    ],
    keyboard: ["Tab moves through the add button and the buttons in the confirmation area, and Esc or the close button closes it (this dictionary's demo)."],
  },
};

export default term;
