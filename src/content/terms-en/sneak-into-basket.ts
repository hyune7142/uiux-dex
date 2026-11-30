import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "sneak-into-basket",
  tagline: "Items you didn't choose are sitting in your cart",
  summary:
    "A dark pattern that puts products the user didn't choose into their cart without permission, getting them to buy more than they meant to. FTC Appendix A defines 'Sneak-into-Basket' as automatically adding items to the cart without permission, or getting people to buy unwanted products through pre-checked boxes, and IxDF calls it \"a dark pattern that tricks people into purchasing more than they intended to do\". deceptive.design places it under the broader type 'Sneaking' (drawing people into a transaction by hiding or delaying relevant information), with 'Sneak into basket' (Brignull, 2010) as a reference name.",
  usage: [
    "deceptive.design's example: in 2015 the UK sports retailer sportsdirect.com added a £1 magazine subscription to shoppers' carts during checkout, without consent or notice. Shoppers had to notice it and remove it themselves.",
    "IxDF: Brignull likens it to a supermarket worker secretly putting things into your cart that you only see at the checkout — if you notice them at all. Even for a good cause (such as a carbon offset donation), adding it secretly counts as a dark pattern. IxDF writes that these days this pattern is often replaced by 'suggestions' of products that may be of interest.",
    "NN/g groups the two together as 'Sneaking or preselection', writing that automatically adding products during the purchase process or preselecting unnecessary options means users have to find them and remove or uncheck them.",
    "The honest alternative: keep only what the user added in the cart, and show items that go well with it separately in a suggestions area with 'Add' buttons — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark pattern is the name for deceptive design as a whole, and sneak into basket is one type of it that adds products you didn't choose." },
    { slug: "shopping-cart", diff: "A shopping cart screen gathers the products you've added so you can change quantities and see the total. Sneak into basket mixes in products the user didn't add there." },
    { slug: "preselection", diff: "Preselection chooses options in advance; sneak into basket puts products in the cart in advance. The FTC also gives getting people to buy unwanted products through pre-checked boxes as one form of Sneak-into-Basket." },
    { slug: "hidden-costs", diff: "Hidden costs shows unavoidable fees and charges late; sneak into basket adds 'products' that can be removed but that you didn't choose. deceptive.design lists both as reference names under 'Sneaking'." },
  ],
  wrong: [
    { text: "Put a sock set in the cart automatically. They'll remove it if they want", why: "That's FTC Appendix A's definition of Sneak-into-Basket exactly — adding it to the cart automatically without permission." },
    { text: "Leave the insurance box checked on the checkout screen", slug: "preselection", why: "That's preselection, choosing an option in advance. The FTC gives this too, when it gets people to buy unwanted products, as one form of Sneak-into-Basket." },
  ],
  anatomy: {
    markup: ["The cart list (<ul>) holds only what the user added. Put suggestions in a separate section (<section>) with a heading, and give each product an 'Add' <button> — this dictionary's note."],
    aria: ["When a product is added or removed, announce it with role=\"status\", like 'Added the sock set · Total $X' — this dictionary's note."],
    keyboard: ["Both 'Add' on suggested products and 'Remove' on cart items are reachable with Tab and pressable with Enter or Space."],
  },
  sourceTitles: {
    "https://www.ftc.gov/reports/bringing-dark-patterns-light": "FTC — Bringing Dark Patterns to Light (report page, September 2022)",
  },
};

export default term;
