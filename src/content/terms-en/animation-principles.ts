import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "animation-principles",
  tagline: "Twelve principles of motion set down by Disney animators",
  summary:
    "Twelve principles of motion set down by Disney animators Ollie Johnston and Frank Thomas in their 1981 book The Illusion of Life: Disney Animation (IxDF). They were originally for animated film and television, but Smashing Magazine (Rachel Hinman) says \"these principles are entirely applicable to screened-based experiences, too\", gives a mobile UX example for each principle, and writes that they provide a vocabulary for talking about motion. The Morningstar Design System states that it has amended these principles for character animation for motion graphics. The last column of the table below is the name of this dictionary's entry that covers that principle — search by name to find it.",
  table: {
    head: ["Principle", "Meaning in UI (summary of source)", "Entry in this dictionary"],
    rows: [
      ["1 Squash and stretch", "Shows weight and elasticity through shapes that squash and stretch. Volume stays the same (IxDF)", "Squash and stretch"],
      ["2 Anticipation", "Signals what is about to happen before the move — hover is the main example (IxDF)", "Anticipation"],
      ["3 Staging", "Draws the eye to what matters and keeps other motion to a minimum (IxDF)", "Staging"],
      ["4 Straight ahead and pose to pose", "Most animations and transitions in mobile experiences are pose to pose — set keyframes and fill in between (Smashing)", "Keyframes"],
      ["5 Follow-through and overlapping action", "Parts move at different rates and keep moving a little after stopping (Smashing)", "Follow-through and overlapping action"],
      ["6 Slow in and slow out", "Starts slowly and stops slowly — without it, motion looks robotic (IxDF)", "Ease in out"],
      ["7 Arcs", "Moves along a slightly curved path instead of a straight line (IxDF)", "Motion path"],
      ["8 Secondary action", "Added motion that supports the main action without stealing the eye (Smashing)", "Secondary action"],
      ["9 Timing", "Speed conveys weight, size and character (Smashing)", "Duration"],
      ["10 Exaggeration", "True to reality but in a wilder form — on mobile, with some restraint (Smashing)", "Exaggeration"],
      ["11 Solid drawing", "In UI, the principles of visual design — a shadow with the wrong perspective looks off (IxDF)", "No separate entry"],
      ["12 Appeal", "Catches the eye and shows the product's personality (IxDF)", "No separate entry"],
    ],
  },
  usage: [
    "Smashing Magazine: 11 solid drawing and 12 appeal are the most specific to character animation and have slightly less relevance to mobile UX. That is why this dictionary doesn't give them entries of their own.",
    "Morningstar has videos of recommended and avoided examples for each of its six principles (squash and stretch, anticipation, layered animation, easing, timing, materiality) — for example, for squash and stretch, \"Accentuate motion with squashing and stretching but avoid cartoonish deformations\", and in the timing section, \"Exaggerate sparingly to enhance intent\".",
    "When talking to AI, say 'on which element, and how much' rather than just naming the principle. For example: 'the card image comes in first and the title and description trail by 80ms each (overlapping action)' — this dictionary's note.",
  ],
  confusables: [
    { slug: "productive-expressive-motion", diff: "Productive and expressive motion is a design system's scheme for choosing between two characters of motion; the 12 principles are a vocabulary of motion that comes from cartoon animation. Principles like exaggeration and squash and stretch are mostly used on the expressive side — this dictionary's note." },
    { slug: "ease-in-out", diff: "Ease in out is the CSS curve for the same idea as principle 6, 'slow in and slow out' (start slowly and stop slowly). The 12 principles also cover shape, order and attention beyond that — this dictionary's note." },
  ],
  wrong: [
    { text: "Animate it like Disney", why: "Without knowing which of the 12 principles to use where, you may get cartoonish motion full of exaggeration and bounce. Say the principle's name together with the target and the amount — this dictionary's note." },
    { text: "Make it start and stop smoothly and slowly", slug: "ease-in-out", why: "That is one principle (slow in and slow out). Saying the curve name 'ease-in-out' is precise." },
  ],
  anatomy: {
    markup: ["It is a set of principles for designing motion, not a UI component. In code they show up as combinations of keyframes (@keyframes), easing, delay and transform (scale, translate) — this dictionary's note."],
    aria: ["Motion that applies the principles is still decoration. For users who turn on reduced motion (prefers-reduced-motion), turn it off or replace it with a fade, and don't convey meaning through motion alone — this dictionary's note."],
    keyboard: ["No keyboard interaction. This dictionary's demo lets you turn principles on and off one at a time and compare the same ball's motion with 'Replay'."],
  },
};

export default term;
