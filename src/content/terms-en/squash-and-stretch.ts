import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "squash-and-stretch",
  tagline: "Squashing and stretching shapes to show weight and softness",
  summary:
    "An animation principle (number 1 of Disney's 12 principles) in which a moving object squashes and stretches — in IxDF's example, a bouncing ball stretches as it rises and falls and squashes when it hits the ground — to show weight and elasticity. IxDF: it is essential to creating the illusion of gravity, weight, mass and flexibility, and in digital interfaces it makes elements feel tactile and gives visual cues or feedback that they can be pressed. The object gets thinner when stretched and wider when squashed — keeping the volume the same is the key. Smashing Magazine (Rachel Hinman) explains that the principle accurately expresses how rigid an object is.",
  usage: [
    "IxDF's example: give a payment button squash and stretch to catch the eye and make people 'want to press it'.",
    "Smashing Magazine: think about this principle when deciding whether your app is a world of rigid panels and precise movement or a soft, flexible one. Flipboard's screen transitions move rigidly like panels, while page turns in Apple's iBooks move flexibly like paper.",
    "Morningstar: accentuate with squashing and stretching motion, but avoid cartoonish deformations and stay precise. A List Apart (Val Head) warns that it suits playful brands, but done with too heavy a hand it can look childish or sloppy.",
    "In UI, change the size ratio by just a few percent (e.g. scaleX 1.04 and scaleY 0.94 when pressed). When you shrink one axis, stretch the other to keep the volume — this dictionary's note.",
  ],
  confusables: [
    { slug: "bounce", diff: "Bounce is a speed curve over time (hitting the floor and bouncing up, again and again); squash and stretch is the principle of changing shape (width-to-height ratio). Using both on a bouncing ball makes it flatten when it lands — this dictionary's note." },
    { slug: "pressed-state", diff: "The pressed state is the state of 'being pressed' itself; squash and stretch is one way to make that moment look soft, and the pressed state can also be shown with color or a ripple — this dictionary's note." },
    { slug: "exaggeration", diff: "Exaggeration is the principle of making motion bigger than reality; squash and stretch is the principle of squashing and stretching shapes. Making the squash bigger is exaggeration — this dictionary's note. Morningstar says \"Accentuate motion with squashing and stretching but avoid cartoonish deformations\"." },
  ],
  wrong: [
    { text: "Make the button bounce", slug: "bounce", why: "It may be understood as a bounce curve (bouncing up several times). If the shape squashes and springs back, say 'squash and stretch (scaleX, scaleY)'." },
    { text: "Make it shrink when pressed (scale 0.9)", why: "Width and height shrink together, so the volume shrinks — it may feel like moving away rather than being pressed. Say to stretch the other axis when one shrinks — this dictionary's note." },
  ],
  anatomy: {
    markup: ["Change the two axes in opposite directions with transform: scale(x, y) (e.g. scale(1.04, 0.94)). Put transform-origin at the bottom so it looks squashed against the floor — this dictionary's note."],
    aria: ["The shape change is decoration, so no ARIA is needed. If it's a button, use <button> as it is, and turn off the size change under the reduced-motion setting — this dictionary's note."],
    keyboard: ["While Space is held down, :active matches, giving the same pressed shape as with a mouse (Enter activates immediately) — this dictionary's note."],
  },
};

export default term;
