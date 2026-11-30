import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "exaggeration",
  tagline: "True to reality but bigger — used sparingly in UI",
  summary:
    "An animation principle (number 10 of Disney's 12 principles) that shows motion a little bigger or stronger than reality to make its meaning clear. Smashing Magazine (Rachel Hinman): Disney's classic definition is to remain true to reality but present it in a wilder form. Animation without exaggeration may look accurate but tends to feel stiff and mechanical, and exaggeration doesn't necessarily mean extreme distortion. In mobile experiences, exercise a certain level of restraint, and when there are several elements, balance them against each other so as not to confuse or annoy the viewer. IxDF: in UI you can exaggerate certain elements to make clear how users are supposed to interact with them, but too much may annoy users.",
  usage: [
    "Smashing Magazine's example: the transition when opening an app from the iPad home screen is exaggerated, so it feels bouncy and playful, like a trampoline.",
    "Morningstar (timing section): exaggerate only as much as enhances intent (\"Exaggerate sparingly\"). A List Apart (Val Head): the more exaggerated the movement, the more energy is implied.",
    "In UI, set 'how much' as a number — for example, a like heart that grows to 1.15× and comes back is about right; 1.6× is too much. The more often a motion is seen in a day, the more you tone it down — this dictionary's note.",
  ],
  confusables: [
    { slug: "spring", diff: "A spring's overshoot (how far it passes the target) is one handle for exaggeration. A spring is a way to define a curve; exaggeration is the principle that decides 'how big' — this dictionary's note." },
    { slug: "productive-expressive-motion", diff: "Expressive motion (Carbon) is the character of noticeable motion used at important moments; exaggeration is the principle of increasing size and strength within it. Productive motion hardly uses exaggeration — this dictionary's note." },
    { slug: "squash-and-stretch", diff: "Squash and stretch is the principle of squashing and stretching a shape; exaggeration is the principle of making any motion bigger. Making the squash bigger is exaggeration — this dictionary's note." },
  ],
  wrong: [
    { text: "Make the heart pop big", why: "You may get motion that grows past 1.5× and wobbles for a long time — too much may annoy users (IxDF). Say the scale and time as numbers." },
    { text: "Make the heart bounce", slug: "bounce", why: "It may be understood as a bounce curve (bouncing up several times). If it grows once and comes back, say 'scale 1.15, 200ms'." },
  ],
  anatomy: {
    markup: ["The maximum scale in transform: scale(), how far an overshoot curve overshoots, and the travel distance set the size of the exaggeration — this dictionary's note."],
    aria: ["Exaggerated motion can cause dizziness. Under the reduced-motion setting, turn off size changes and bounce, and communicate state (pressed and so on) with aria-pressed or text — this dictionary's note."],
    keyboard: ["No keyboard interaction. Pressing it with the keyboard moves it only by the same amount — this dictionary's note."],
  },
};

export default term;
