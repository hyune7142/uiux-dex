import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "above-the-fold",
  tagline: "The part of the screen you see first, before scrolling",
  summary:
    "The part of a page you can see when it opens, without scrolling. The boundary line below it is the 'fold'. NN/g: a term borrowed from newspaper language that refers to what is visible on a web page without scrolling; its position differs by device, but \"The fold still exists and still applies.\" web.dev: all the content you see when you open a page, before scrolling — with so many devices and screen sizes, there is no fixed pixel height.",
  usage: [
    "Put what the page is for and the key action above the fold — NN/g's scrollbars article: put important information above the fold.",
    "The fold isn't a single line: a responsive page has several folds, one per device (NN/g).",
    "Load only the CSS needed for above-the-fold content first so the first render comes sooner (web.dev 'critical CSS').",
    "If content just below the fold looks cut off, it's a cue that there's more below (this dictionary's note).",
  ],
  confusables: [
    { slug: "hero", diff: "A hero is the big title-and-button area at the top of a page (what), while above the fold is the height visible without scrolling (how far). A hero may take up all of the area above the fold or only part of it." },
    { slug: "landing-page", diff: "A landing page is a whole page, while above the fold is the top part of that page you see before scrolling." },
  ],
  wrong: [
    { text: "Make the hero big", slug: "hero", why: "The hero can fill the screen and push the actual button below the fold. Say the height target too: 'with the button visible above the fold'." },
    { text: "Make the first screen 100vh tall", why: "Because of the phone's address bar, 100vh can be taller than the visible height, and the fold differs by device. Say what must be visible at which device size (this dictionary's note)." },
  ],
  anatomy: {
    markup: ["The fold isn't markup; it's the height of the screen you're looking at. Put important things first in document order (this dictionary's note)."],
    aria: ["It has nothing to do with ARIA. Screen reader users read from the start regardless of the fold, so the heading structure becomes the order as is (this dictionary's note)."],
    keyboard: ["There's no keyboard interaction. Make the key action reachable within the first few Tab presses (this dictionary's note)."],
  },
};

export default term;
