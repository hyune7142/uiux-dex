import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "hicks-law",
  tagline: "As options increase, choice time grows logarithmically",
  summary:
    "A law stating that as the number of available options grows, the time it takes to decide grows too — not in proportion to the number of options, but logarithmically (double the options → one more step of time). Hick (W. E. Hick, 1952) and Hyman (R. Hyman, 1953) formulated it from experiments of pressing the button matching a light signal. The formula is reaction time = a + b·log2(n + 1).",
  usage: [
    "Original conditions: the law holds for 'choice reaction' tasks where you already know what the options are and each is about equally likely to come up. Scanning an unfamiliar long list to find something is visual search, reading one item at a time, so the time grows almost in proportion to the count (Nielsen Norman Group).",
    "On screen, reduce the decisions presented at once — split signup into steps, show only frequent actions first and fold the rest under 'More', and make one recommendation stand out (Laws of UX).",
    "It does not mean 'fewer options are always better'. Splitting a menu too finely into more levels actually makes it slower — a long, well-grouped and labeled list can be faster than several levels.",
  ],
  confusables: [
    { slug: "choice-overload", diff: "Hick's law says the 'time' to choose grows logarithmically with the number of options; choice overload is about the 'outcome' when there are too many options — not choosing at all, or being less satisfied after choosing." },
    { slug: "fitts-law", diff: "Fitts's law is the time to move the hand (pointer) to a chosen target; Hick's law is the time before that to decide what to press." },
    { slug: "millers-law", diff: "Miller's law is the amount you can hold in mind at once; Hick's law is the time to pick one of the options in front of you. Neither is the basis for rules like 'menus should have at most 7 items'." },
    { slug: "cognitive-load", diff: "Cognitive load is the entire mental effort of reading, remembering and deciding; Hick's law is just one part of it, the relationship between the number of options and the time to choose — this dictionary's note." },
    { slug: "occams-razor", diff: "Occam's razor is a principle of cutting away assumptions and elements; Hick's law is the relationship between the number of options and choice time. IxDF writes that the two come from different fields but both recommend simplicity and reducing unnecessary elements." },
  ],
  wrong: [
    { text: "Cut the menu down to 7 items, per Miller's law", slug: "millers-law", why: "Miller's 7±2 comes from a short-term memory experiment, not a rule for the number of menu items. Menus you can see don't need to be remembered." },
    { text: "Make the buttons bigger so people can choose faster", slug: "fitts-law", why: "Button size and distance concern the movement time to press (Fitts). The time to decide what to choose is governed by the number of options (Hick)." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a design principle. On screen it shows up as the number of options per screen, groups (<fieldset>, <section> with headings) and 'More' (<details>, menu button).",
      "Highlighting one recommended option speeds up the decision — highlight only one.",
    ],
    aria: [
      "Give groups headings (<legend>, <h2>) so screen reader users can also jump by heading to choose.",
      "Announce the collapsed state of folded options with aria-expanded.",
    ],
    keyboard: ["No key interaction. With many options you have to press Tab many times, so using structures that move between items with arrow keys (radio group, listbox) makes keyboard users faster too."],
  },
};

export default term;
