import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "follow-through",
  tagline: "Parts move at different rates, and keep going a little after stopping",
  summary:
    "An animation principle (number 5 of Disney's 12 principles) in which the parts of one body don't move all at once but at different rates (overlapping action), and the attached parts keep moving a little after the main part stops before coming to rest (follow-through). Smashing Magazine (Rachel Hinman): if anticipation is the preparation for an action, follow-through is the end of the action, and actions rarely come to a sudden, complete stop. It can be used to define and communicate how UI elements relate to each other. IxDF: in UI, make related elements move at different rates — with an image, a title and a description, the most important element, the image, leads the movement and the title and description follow. This builds hierarchy on the screen.",
  usage: [
    "Smashing Magazine's example: Windows Phone tiles don't move as one block — each tile moves at a different rate (overlapping action).",
    "Morningstar (a recommended example in its anticipation section): direct the viewer's attention with follow-through and overlapping motion (\"Do direct the viewer attention with follow through and overlapping motion\").",
    "A List Apart (Val Head): if a brand is energetic, friendly or bold, motion that uses a lot of overshoot or follow-through and anticipation helps convey energy.",
    "On the web, give the image, title and body in the same card delays that differ by 50–100ms each, and use a curve that slightly overshoots and comes back at the end — this dictionary's note.",
  ],
  confusables: [
    { slug: "stagger", diff: "Stagger is a technique that applies the same effect to several elements of a list with time offsets, while overlapping action is the principle that the parts of one body (a single card) move at different rates. In web code both are built with delay, but Smashing Magazine's example is parts of one body, like a dog's head, tail and legs — this dictionary's note." },
    { slug: "spring", diff: "A spring is a curve (physical values) that overshoots the target and comes back, while follow-through is the principle that attached parts keep moving a little after the main motion stops. A List Apart names overshoot and follow-through side by side. A spring is sometimes used to build follow-through — this dictionary's note." },
    { slug: "anticipation", diff: "Smashing Magazine: anticipation deals with the preparation (start) of an action, follow-through with the end of an action." },
  ],
  wrong: [
    { text: "Make the cards come in one after another", slug: "stagger", why: "It may be understood as a time offset between the cards in a list (stagger). To make the parts 'inside' a card follow separately, say 'overlapping action — image first, title and price later'." },
    { text: "Make it springy when it stops", slug: "spring", why: "You may only get a spring curve on the whole card. To make attached parts keep moving a little before stopping, say 'follow-through' and which part." },
  ],
  anatomy: {
    markup: ["Give each child element in the same card a different animation-delay (e.g. 0, 60, 120ms), with an ending curve that slightly overshoots, such as cubic-bezier(0.34, 1.56, 0.64, 1), or a spring — this dictionary's note."],
    aria: ["Keep the reading order (DOM order) unchanged while things move. The delay should make content 'appear' later, not come into existence later — this dictionary's note."],
    keyboard: ["No keyboard interaction. Let the card's links and buttons receive focus even before the motion ends — this dictionary's note."],
  },
};

export default term;
