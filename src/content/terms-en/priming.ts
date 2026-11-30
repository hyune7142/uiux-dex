import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "priming",
  tagline: "What you see first quietly tilts your next response",
  summary:
    "When exposure to one stimulus influences the response to a later — seemingly unrelated — different stimulus (NN/g). The Decision Lab writes that it \"occurs when an individual’s exposure to a certain stimulus influences their response to a subsequent prompt, without any awareness of the connection.\" NN/g's example: after reading the sentence \"The aroma of warm bread spread tantalizingly out of the bakery.\", people filling in the blanks of B_ _ T_R are more likely to come up with butter than other words — because 'bread' has activated related concepts in advance.",
  usage: [
    "Screen elements prime behavior: a 'coupon code' field on the checkout page makes even people who weren't thinking of coupons stop checking out and leave to look for one — something NN/g has seen again and again in usability testing. The photos and content on the homepage set expectations of the site, and when those expectations are wrong, the site feels hard to use (NN/g's example: a school site mistaken for a kindergarten because it showed only photos of young children).",
    "Be careful in usability testing too: if the task wording uses the words on the screen as they are, participants look only for those words. A facilitator being overly kind or talking too much also primes participants (NN/g).",
    "A caution about effect sizes: many social priming studies have failed to replicate (e.g. the failed replication of the 1996 'elderly walking' study, and a 2009 study claiming people rate others as warmer after holding a warm drink — no effect in a 2024 preregistered replication). Still, the basic idea that an earlier stimulus influences thoughts and judgments has been replicated for a long time; the question is whether it goes as far as changing behavior (The Decision Lab).",
    "Ethics: influencing behavior without people noticing can undermine autonomy, so its use in fields with strong persuasion is controversial (The Decision Lab). NN/g writes to use it where users' needs and the site's goals line up.",
  ],
  confusables: [
    { slug: "permission-priming", diff: "Permission priming is the name of a screen flow that explains the reason before the system permission dialog; priming is the psychological phenomenon where a stimulus seen first tilts the next response. They share the same word (priming). This dictionary's sources don't discuss how the two relate." },
    { slug: "anchoring", diff: "Anchoring is the bias where the first 'number' you see becomes the reference point for later numeric judgments; priming is when a stimulus seen first activates related thoughts and responses in general ahead of time. This dictionary's note." },
    { slug: "framing-effect", diff: "The framing effect is when choices change depending on how 'the same content' is expressed; priming is when 'a different stimulus seen earlier' affects a later response. This dictionary's note." },
  ],
  wrong: [
    { text: "Put a big coupon code field right above the pay button", why: "In NN/g's testing, the coupon field made people leave checkout to go looking for coupons." },
    { text: "Show the original price big next to the price", slug: "anchoring", why: "You get anchoring, where the first number you see becomes the reference point — a different bias from priming." },
  ],
  anatomy: {
    markup: ["It's a memory and perception phenomenon, not a UI component. On screen it shows up in what you show first (photos, words, the very presence of an input)."],
    aria: ["Make the link or button that opens a collapsed field announce its open state with aria-expanded (the disclosure pattern)."],
    keyboard: ["There is no keyboard interaction. A collapsed field opens with Enter or Space."],
  },
};

export default term;
