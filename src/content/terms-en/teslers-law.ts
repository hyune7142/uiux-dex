import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "teslers-law",
  tagline: "Every system has complexity that can't be reduced — the question is who carries it",
  summary:
    "The law that every system has complexity that can't be reduced any further. It is also called the Law of Conservation of Complexity (Laws of UX). Larry Tesler, who worked at Xerox PARC in the mid-1980s, formulated it, and it became known through an interview with Tesler in Dan Saffer's book *Designing for Interaction*. The original formulation (ca. 1984) reproduced on Tesler's own site: \"Every application has an inherent amount of irreducible complexity. The only question is: Who will have to deal with it—the user, the application developer, or the platform developer?\" (Larry Tesler). That complexity doesn't go away, so it becomes a question of who takes it on.",
  usage: [
    "Tesler's argument: in most cases it is better for an engineer to spend an extra week reducing an application's complexity than for millions of users to spend an extra minute because of that complexity (Laws of UX).",
    "In design (Laws of UX): have the system handle as much unavoidable complexity as possible during design and development to lighten the user's load, don't assume people always behave rationally, and make help (e.g. tooltips) available right where it's used. The title of the NN/g video is also 'Shift Complexity to Simplify UX'.",
    "Counterargument: Bruce Tognazzini holds that people resist a reduction in the complexity of their lives, and that when an app becomes simpler they start doing more complex tasks (Laws of UX).",
    "Examples (this dictionary's note): filling in an address with a postal code lookup, or inserting the hyphens in a phone number automatically, are ways for the system to take on, in the user's place, complexity that doesn't go away (an accurate address, the format).",
  ],
  confusables: [
    { slug: "progressive-disclosure", diff: "Progressive disclosure is a screen pattern that reduces what's visible 'now' by deferring less-used features; Tesler's law is the principle that the complexity that still remains has to be taken on by someone. Complexity that's been folded away hasn't gone away — this dictionary's note." },
    { slug: "default-effect", diff: "The default effect is people's tendency to leave defaults as they are; Tesler's law is the principle of who takes on complexity. A suitable default is a way for the system to take on one decision in the user's place — this dictionary's note." },
    { slug: "occams-razor", diff: "Occam's razor is the principle of removing unnecessary assumptions and elements; Tesler's law is the principle that complexity that can't be removed remains. Remove what can be removed, and let the system take on what remains — this dictionary's note." },
    { slug: "postels-law", diff: "Postel's law is the principle of being liberal in what you accept and strict in what you send. Accepting input in many formats is one way for the system to take on the complexity of matching formats — this dictionary's note." },
  ],
  wrong: [
    { text: "Fold the advanced options behind 'More'", slug: "progressive-disclosure", why: "That's progressive disclosure, which splits up what's visible. The complexity itself stays with the user." },
    { text: "Remove all the fields and ask only for the name", why: "If you remove even the information that's truly needed, the complexity just moves to the next step or to customer inquiries — this dictionary's note." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a design principle. On screen it shows up as autofill, automatic input formatting, suitable defaults and help next to where it's used.",
      "Give fields that collect user information autocomplete values (postal-code, street-address, tel, etc.) so the browser can fill them in.",
    ],
    aria: [
      "Declaring a field's purpose with autocomplete is also a technique for WCAG 1.3.5 (Identify Input Purpose).",
      "Put values the system fills in into fields with visible labels too, so users can check and correct them.",
    ],
    keyboard: ["Put the 'Find address' results in a list of buttons so they can be chosen with Tab and Enter, and after choosing, move focus to the next field to type in (the detail line)."],
  },
  sourceTitles: {
    "https://www.nngroup.com/videos/teslers-law/": "Nielsen Norman Group — Tesler's Law: Shift Complexity to Simplify UX (video)",
    "https://en.wikipedia.org/wiki/Law_of_conservation_of_complexity": "Wikipedia — Law of conservation of complexity (supplementary reading)",
  },
};

export default term;
