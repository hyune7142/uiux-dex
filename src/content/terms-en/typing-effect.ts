import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "typing-effect",
  tagline: "A typewriter effect where text appears one character at a time",
  summary:
    "An effect where text appears from the left one character at a time, with a blinking text marker (caret) at the end. Like a typewriter or a chat reply, it gives the feeling that 'it is being written right now'. It is common in hero headlines for swapping words, as in 'for designers / for developers'. Screen readers should read the finished sentence at once, not one character at a time.",
  usage: [
    "For a single changing word in a hero headline, or when 'being written' carries meaning, as with an AI reply.",
    "Do not use it for long text — people end up waiting until it is all written. 30–60ms per character, under 2 seconds per sentence.",
    "If words keep being rewritten or the caret blinks for more than 5 seconds, a way to pause it is needed (WCAG 2.2.2). Under a reduced-motion setting, show the finished text right away.",
  ],
  confusables: [
    { slug: "step-easing", diff: "Step easing is a curve that splits time into steps so motion jumps abruptly; a typing effect is the result of text being written one character at a time. In CSS it can be built with steps(number of characters) — this dictionary's note." },
    { slug: "marquee", diff: "A marquee slides a strip of already-written text sideways; a typing effect writes characters one at a time in place." },
    { slug: "count-up", diff: "A count-up raises a number value in the same spot; a typing effect completes a sentence as the number of characters grows." },
    { slug: "scramble-text", diff: "In a scramble, all the characters are there from the start and jumbled characters resolve into the right ones. A typing effect adds characters one at a time into empty space." },
  ],
  wrong: [
    { text: "Make the headline scroll across", slug: "marquee", why: "You get a marquee, where a strip of text keeps sliding sideways. To have it written one character at a time, say 'typing effect'." },
    { text: "Make the headline appear gradually", slug: "fade-in", why: "The whole sentence appears at once through opacity. It is not written character by character." },
  ],
  anatomy: {
    markup: [
      "JavaScript: increase the number of visible characters with a timer or requestAnimationFrame (for Korean, in whole composed syllables rather than uncomposed jamo).",
      "CSS only: a monospace font + animating width in ch units with steps(number of characters). The caret is a blinking border-right.",
    ],
    aria: [
      "The characters being written and the caret are aria-hidden=\"true\", and the finished sentence is given once as screen-reader text (sr-only) — so it is not read one character at a time.",
      "Under prefers-reduced-motion: reduce, show the finished text right away and turn off the caret blinking too (WCAG 2.2.2, 2.3.3).",
    ],
    keyboard: ["No key interaction. If the typing repeats continuously, provide a pause button reachable with Tab."],
  },
};

export default term;
