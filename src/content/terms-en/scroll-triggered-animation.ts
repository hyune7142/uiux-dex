import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "scroll-triggered-animation",
  tagline: "Plays on time once scrolling passes a certain point",
  summary:
    "An animation that starts the moment you scroll past a set point and then plays over time. Chrome for Developers blog (Bramus, 2025-12-12): scroll-driven animations progress from 0% to 100% as you scroll, but scroll-triggered animations are \"time-based animations that trigger when crossing a specific scroll offset\" (blog: Chrome 145; MDN compatibility table: Chrome and Edge 146). MDN animation-trigger: it specifies whether an element's CSS animations are triggered animations and is used to create scroll-triggered animations — still \"Experimental\" and \"Limited availability\" (checked 2026-11-27).",
  usage: [
    "When you want cards to appear once with a fade up as they enter the screen — when there's no need to rewind along with the scroll position.",
    "Chrome for Developers blog: the IntersectionObserver used for this kind of effect can be replaced with CSS (timeline-trigger, animation-trigger) (\"Say goodbye to IntersectionObserver for this type of effect\").",
    "In browsers without support, do the same thing with IntersectionObserver (this dictionary's note). The Motion library also splits scroll-triggered and scroll-linked into two branches.",
    "Under the reduce-motion setting, drop the movement and show it right away (this dictionary's note).",
  ],
  confusables: [
    { slug: "scroll-driven-animation", diff: "Scroll-driven progresses as far as you scroll and rewinds when you scroll back. Scroll-triggered starts when you cross a point and plays over time after that (Chrome for Developers blog)." },
    { slug: "fade-up", diff: "Fade up is the shape of the motion (appearing while rising from below), and scroll-triggered is a way of deciding 'when to start' that motion. Use the two together to make 'fade up when visible'." },
  ],
  wrong: [
    { text: "Add a scroll animation", slug: "scroll-driven-animation", why: "You might get a scroll-driven animation that follows as far as you scroll, or a play-once one. If it's 'play once when visible', say scroll-triggered." },
  ],
  anatomy: {
    markup: ["CSS: connect them with timeline-trigger (trigger name, source view timeline) and animation-trigger (Chrome for Developers blog). Alternatively, you can add a class when it becomes visible with IntersectionObserver."],
    aria: ["Motion is not content — keep the content readable even if the animation doesn't finish (this dictionary's note)."],
    keyboard: ["Scrolling with the keyboard (Space, PageDown) starts it at the same point too. Make sure a focused element isn't hidden (this dictionary's note)."],
  },
};

export default term;
