import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "illustration",
  tagline: "Shows complex ideas as simple pictures",
  summary:
    "A picture that shows something complex in a simple way. Atlassian says \"Illustrations help convey complex ideas in a simple way\", and says to use them to capture the user's context and emotional state, guide tasks, explain complex flows, and give context to empty and error states — Spot illustrations, which represent a single concept, are for empty states, errors and celebrating big achievements. GOV.UK says to \"Use illustrations to show a simplified image of something complex\", with examples like a physical action such as scanning a passport or finding a reference number on a document; it says to use flat blocks of color, to avoid shadows and gradients unless they show an object's features or overlap, and, when drawing people, to take care not to show only one kind of person.",
  kinds: {
    parent: "Atlassian illustration types",
    children: [
      { name: "Spot", note: "A single concept — empty states, error states, celebrating big achievements" },
      { name: "Low-fidelity UI", note: "Onboarding, feature tours, explaining complex flows" },
      { name: "Ambient pattern", note: "A pattern that adds texture and brand personality to backgrounds — messaging and promotional areas that don't need a picture of a specific concept" },
    ],
  },
  usage: [
    "On empty and error screens, convey what's happening, down to the emotion (Atlassian Spot).",
    "Show things that are hard to explain in words, like a physical action or a location in a document (GOV.UK).",
    "GOV.UK: keep color, line thickness and corner radius consistent across illustrations. Use as few elements as possible.",
  ],
  confusables: [
    { slug: "empty-state", diff: "An empty state is the screen shown when there's no content to display, and an illustration is a picture used on that kind of screen — Atlassian says to use spot illustrations in empty states." },
    { slug: "outlined-filled-icons", diff: "An icon is a small symbol for an action or object, and an illustration is a larger picture that explains an idea or situation (this dictionary's note)." },
    { slug: "icon", diff: "An icon is a small, simple symbol that conveys one meaning, and an illustration is a large picture that conveys a mood or a story." },
  ],
  wrong: [
    { text: "Put a big illustration on every screen to make it pretty", why: "Atlassian: use them meaningfully, with context — pictures that only decorate make the screen heavy (this dictionary's note)." },
  ],
  anatomy: {
    markup: ["<img src=\"…\" alt=\"\"> — an empty alt if it's decorative; if it carries information, put that information in the alt or the surrounding text (this dictionary's note)."],
    aria: ["GOV.UK: avoid drawing people in illustrations. If you must, don't show only a particular age, gender or ethnicity — it can exclude users."],
    keyboard: ["It's a picture, so keyboard behavior doesn't change."],
  },
};

export default term;
