import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "affordance",
  tagline: "The actions possible between an object and its user",
  summary:
    "An action possibility that arises from the relationship between an object and a user. It's defined by the relationship, not as a property attached to the object — a door affords \"opening\" if you can reach the handle, but not for a toddler who can't reach it (IxDF). The same mug lets an adult drink from it but not a baby (The Decision Lab). The term was coined by psychologist James Gibson, and Don Norman brought it into design with The Design of Everyday Things in 1988, slightly shifting its meaning to actions the user perceives as possible (IxDF, The Decision Lab).",
  table: {
    head: ["Source", "When it says Gibson coined the term"],
    rows: [
      ["IxDF", "1977 — all the action possibilities with an object, depending on the user's physical capabilities"],
      ["The Decision Lab", "Mid-20th century — the reference cited is Gibson (1979), The Ecological Approach to Visual Perception. Its roots go back to Kurt Lewin's 'Aufforderungscharakter' (valence) in the 1930s"],
    ],
  },
  usage: [
    "Affordance vs. signifier (IxDF, NN/g): an affordance is a possible interaction, and a signifier is a perceivable cue that announces it — a button can be pressed (affordance), and a shape that looks raised by an outer shadow announces that it can be pressed (signifier). When the word affordance came to be misused, Norman put signifiers forward separately in the 2013 edition (IxDF).",
    "Categories summarized by IxDF: William Gaver's (1991) perceptible, hidden and false affordances — an example of a false affordance is underlined text that isn't a link. Rex Hartson added physical, cognitive, sensory and functional affordances (IxDF says 2001; The Decision Lab's reference is 2003).",
    "Just having an affordance isn't enough — it has to be communicated (The Decision Lab); a dropdown menu is something you only know how to use after trying it. Without cues that communicate it, users don't know how to use the control and make mistakes (NN/g).",
    "Because Norman's and Gibson's definitions differ, debates continue, such as whether an affordance has to be perceived to exist (The Decision Lab).",
  ],
  confusables: [
    { slug: "signifier", diff: "An affordance is the action possible between an object and its user, and a signifier is a perceivable cue that announces that action is possible. They can exist separately — zebra stripes painted on a road are only a signifier and don't stop you from walking elsewhere (IxDF)." },
    { slug: "skeuomorphism", diff: "Skeuomorphism is a design approach that imitates real objects to reveal affordances on screen (IxDF: it provides perceived affordances)." },
    { slug: "anticipation", diff: "Anticipation is an animation principle that shows a coming movement in advance, and Smashing Magazine says it can be used to give affordance in gesture UIs (which direction and how fast something can move)." },
  ],
  wrong: [
    { text: "Add affordance to the button (shadow, color)", slug: "signifier", why: "Shadow and color are cues that announce it can be pressed — that is, signifiers. Being pressable is the affordance itself (NN/g, IxDF)." },
    { text: "Underline the emphasized text that isn't a link", why: "That's exactly the case IxDF gives as an example of a false affordance. Use other ways to emphasize, like bold." },
  ],
  anatomy: {
    markup: ["It's a concept, not a UI component. Build pressable things with elements that actually perform the action, like <button> and <a href> — a <div> that only looks like a button has no affordance for keyboard and screen reader users (this dictionary's note)."],
    aria: ["Also provide hidden actions like swipe or long-press through a named button or menu that does the same thing."],
    keyboard: ["Anything you can do with a mouse should also be possible with a keyboard (W3C accessibility principles — operable)."],
  },
};

export default term;
