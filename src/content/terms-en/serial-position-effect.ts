import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "serial-position-effect",
  tagline: "People remember the first and last items in a list best and forget the middle",
  summary:
    "The tendency to remember the first and last items in a list best and to forget the middle ones (Laws of UX, The Decision Lab). Remembering the first items well is called the primacy effect and remembering the last items well the recency effect, and together they make up the serial position effect (IxDF, The Decision Lab). The name was coined by the German psychologist Hermann Ebbinghaus — The Decision Lab writes that it came from memory experiments he did on himself in 1885.",
  usage: [
    "Why it happens (the explanation the sources give): the first items have time to be rehearsed, so they enter long-term memory more easily, and the last items are still in working memory (short-term memory). The middle stays less in either (IxDF, The Decision Lab).",
    "The recency effect disappears if another task is put in between: Glanzer & Cunitz (1966) showed that after a 30-second distractor task the primacy effect remained and the recency effect disappeared (IxDF).",
    "Applying it on screen (Laws of UX): put the least important things in the middle of a list, and key actions at the far left and far right of elements like navigation, so they're remembered better. Reducing the amount users have to remember is also a way (The Decision Lab — reducing how many are shown with filters).",
  ],
  confusables: [
    { slug: "peak-end-rule", diff: "The peak–end rule says an experience is judged by its most intense moment and its final moment; the serial position effect says the first and last of a set of items are remembered well. Both make the 'end' important, but one is about judging an experience and the other about remembering a list (Laws of UX groups them as related concepts)." },
    { slug: "bottom-tab-bar", diff: "A bottom tab bar is a few always-visible navigation buttons at the bottom of an app; the serial position effect is the principle that the items at both ends of such a row are remembered better. Laws of UX writes to put key actions at the far left and right of navigation." },
  ],
  wrong: [
    { text: "Put the important notice in the middle of the list", why: "Middle items are forgotten most — put important things first or last (Laws of UX)." },
    { text: "End the last moment of the experience on a good note", slug: "peak-end-rule", why: "You get the peak–end rule, which is about judging an experience. If it's about remembering list items, it's the serial position effect." },
  ],
  anatomy: {
    markup: ["Not a UI component but a principle of memory. On screen it shows up as an order that puts important items first and last in lists, navigation and summaries."],
    aria: ["Keep the visual order and the reading order (DOM) the same — so screen reader users get the same first and last items too (WCAG 1.3.2)."],
    keyboard: ["No key interaction."],
  },
};

export default term;
