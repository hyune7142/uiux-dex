import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "shopping-cart",
  tagline: "A screen gathering chosen products to change quantities and move on to the order",
  summary:
    "A screen that holds the products you've chosen, lets you change quantities or remove items, check the total, and move on to the order. ui-patterns.com sees the shopping cart as \"a collection of selected products that the user can use to manage their online shopping experience\": products are added, updated and removed, and each item's price is shown together with costs such as shipping and tax. Use it when people can buy more than one item or come back later to keep shopping or pay, and don't use it when there is only one product to sell. Nielsen Norman Group (Amy Schade, 2014) says the cart should clearly summarize the items in it, let people remove products quickly and easily (including removing them by changing the quantity to 0), and keep the cart as it was when people come back. It also says a separate cart screen helps users focus during the purchase process.",
  usage: [
    "Shops where people buy several products at once or come back later to keep shopping. Don't use it for selling a single product (ui-patterns.com).",
    "For each item, a photo, name, options, quantity, price and remove; below, the item subtotal, shipping and total, then a primary Check out button.",
    "Treat a quantity of 0 as removing the item (Nielsen Norman Group), and keep the cart's contents for the next visit.",
  ],
  confusables: [
    { slug: "detail-screen", diff: "A details page is where you look at one product and add it. A shopping cart screen is where you gather the several products you've added and check quantities and the total." },
    { slug: "review-screen", diff: "A review screen is the step of checking everything one last time and sending, after shipping and payment details have all been entered. The cart comes before it — the step of deciding what to buy and how many." },
    { slug: "stepper", diff: "A stepper (−/+) is one part that changes a quantity. A shopping cart screen is the whole screen holding that part and a remove button for each item, plus the totals." },
    { slug: "checkout-flow", diff: "A checkout flow is the whole set of shipping, payment and review steps after the cart. A shopping cart screen comes before that flow starts — the screen where you change what to buy and how many." },
    { slug: "added-to-cart", diff: "An added-to-cart confirmation is a short step on the product page that confirms the one product just added and lets people choose whether to go to the cart. A shopping cart screen gathers all the added products to change them." },
    { slug: "sneak-into-basket", diff: "Sneak into basket is a dark pattern that slips products the user didn't add into the cart (FTC Sneak-into-Basket). A shopping cart screen is where the added products are gathered and changed." },
  ],
  wrong: [
    { text: "Put a number on the cart icon", slug: "badge", why: "You get a count badge on the header icon. For a screen where the added products are changed, say 'shopping cart screen'." },
    { text: "Make a screen for checking the details before ordering", slug: "review-screen", why: "You get a review screen that checks shipping and payment too. For the place where quantities and totals are changed, say 'shopping cart'." },
  ],
  anatomy: {
    markup: [
      "<h1>Cart (count) → item <ul> (photo, name, quantity control, remove <button>, price) → totals <dl> → Check out button.",
      "Give the quantity −/+ buttons names saying whose quantity they change (e.g. 'Decrease tumbler quantity').",
    ],
    aria: [
      "This dictionary's demo: when a quantity changes or an item is removed, the new total is read out with role=\"status\".",
      "This dictionary's demo: when an item is removed, focus moves to the next item, or the previous one if there is none, or to the cart heading when everything is removed, so focus is never lost.",
    ],
    keyboard: ["Tab moves through each item's −, + and remove buttons, pressed with Enter or Space."],
  },
};

export default term;
