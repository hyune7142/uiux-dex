import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "mental-model",
  tagline: "The user's picture in their head of how a system will behave",
  summary:
    "What users believe they know (or think they know) about a system. NN/g describes it as \"what the user believes about the system … at hand,\" and writes that users use it to predict how the system will behave and to plan their actions. Laws of UX defines it as \"A compressed model based on what we think we know about a system and how it works,\" and writes that the psychologist Kenneth Craik first proposed, in his 1943 book The Nature of Explanation, that people carry a small-scale model of the world in their heads.",
  usage: [
    "Mental models are mostly built from experience with other sites and apps and from knowledge of the world — users spend most of their time on other sites, so they expect sites to work alike (NN/g, Jakob's law). Since people have different backgrounds, they can hold different mental models of the same system, and these change as experience builds up (NN/g).",
    "Examples of mismatch (NN/g): the model that a cart holds only what I put in it — automatically adding shipping insurance breaks it (the sneak-into-basket dark pattern); and the model that Back goes to the previous screen — pressing Back on a full-screen overlay, you expect only the overlay to close, but you end up on the page two steps back. If a page has two search fields, people search in the wrong one and conclude 'it isn't there'.",
    "Mental models are hard to change (inertia). Introduce a new way only when it's clearly better than the old one, and when you do, clearly explain what's different (NN/g). Reducing the gap between designers' and users' mental models is the biggest challenge, which is why user research such as interviews, personas and journey maps is done (Laws of UX).",
    "Distinguish it from a conceptual model: a conceptual model is a representation the designer creates to convey a system's functions and behavior, and a mental model is what users believe about that system. Aligning the two makes it easier to use (IxDF — conceptual models).",
  ],
  confusables: [
    { slug: "jakobs-law", diff: "Jakob's law says users expect your site to work the way they learned on other sites, and a mental model is the picture in their head that makes up that expectation. Laws of UX calls mental models a concept close to Jakob's law." },
    { slug: "cognitive-load", diff: "Cognitive load is the mental effort it takes to use a screen, and a mental model is the user's belief about the system. Matching the mental models people already have means less to learn, so cognitive load drops (NN/g)." },
    { slug: "slips-and-mistakes", diff: "A mistake is an error that happens when a wrong mental model leads to a goal that doesn't fit the situation (NN/g)." },
  ],
  wrong: [
    { text: "For convenience, automatically add shipping insurance to the cart", why: "It's the sneak-into-basket dark pattern, breaking the mental model that a cart holds only what I put in it (NN/g)." },
    { text: "Make our own new navigation that's different from other sites", slug: "jakobs-law", why: "Users expect the ways they learned on other sites. A new way only when it's clearly better, and with an explanation (NN/g)." },
  ],
  anatomy: {
    markup: ["Not a UI component but the user's picture in their head. On screen it shows up as labels, layout and behavior that follow convention (Back, the cart, a single search field)."],
    aria: ["This dictionary's note: screen reader users rely on the same conventions, so use roles and names as standard — button for buttons, a for links."],
    keyboard: ["There is no keyboard interaction. This dictionary's note: keyboard interaction has conventions too — dialogs close with Esc (the dialog pattern in the WAI-ARIA Authoring Practices Guide)."],
  },
};

export default term;
