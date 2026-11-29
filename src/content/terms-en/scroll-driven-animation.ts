import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "scroll-driven-animation",
  tagline: "An animation that progresses by how far you scroll, not by time",
  summary:
    "An approach that ties an animation's progress to the scroll position instead of time. Scroll halfway and it plays halfway; scroll back up and it runs in reverse. In CSS you give animation-timeline either scroll() (progress through a whole scroll container — reading progress bars) or view() (the range in which an element enters and leaves the viewport — appearing and disappearing). Per MDN's compatibility table it is supported from Chrome and Edge 115, Safari 26 and Firefox 159 (October 2026), so it can now be used in all major browsers; for earlier versions, check with @supports and fall back to a static state or JavaScript.",
  table: {
    head: ["Type", "What it's tied to", "Common uses"],
    rows: [
      ["scroll()", "The start to end of a scroll container", "Reading progress bar, shrinking header, parallax"],
      ["view()", "The range in which an element enters and leaves the viewport", "Cards rising in, photo zoom, text reveal"],
      ["For comparison: scroll-triggered animation", "Starts the moment a point is crossed — time-based afterward (separate entry)", "Playing a fade up when first visible"],
    ],
  },
  usage: [
    "Article reading progress bars, headers that shrink as you scroll, explanations whose steps change as you scroll down (scrollytelling).",
    "For something that only needs to play once when it becomes visible (a card fade up), a scroll trigger is simpler — use scroll-driven when you need 'rewind when scrolling back up'.",
    "Don't hijack or slow down scrolling itself (no scroll locking or forced snapping). With the reduce-motion setting on, turn the effect off and show the end state.",
  ],
  confusables: [
    { slug: "parallax", diff: "Parallax is one of the effects made with scroll-driven animation (moving the background slowly for a sense of depth). Scroll-driven animation means any motion tied to scrolling, including progress bars and appearing elements." },
    { slug: "fade-up", diff: "Fade up is the name of an effect. It usually plays once, on time, when the element becomes visible; made scroll-driven, it rises only as far as you scroll and sinks back when you scroll up." },
    { slug: "progress-bar", diff: "A progress bar is UI that shows how far along a task is. A reading progress bar attached above an article to show 'how much you've read' is made with scroll-driven animation (closer to decoration than task progress)." },
    { slug: "scroll-triggered-animation", diff: "A scroll-triggered animation starts when a point is crossed and plays on time from then on. Scroll-driven animation progresses as far as you scroll and rewinds when you scroll back (Chrome for Developers blog)." },
  ],
  wrong: [
    { text: "Make it appear when scrolled", slug: "fade-up", why: "You get a fade up that plays once when visible (scroll-triggered). If you want it to progress and rewind with the scroll, say 'scroll-driven (animation-timeline: view())'." },
    { text: "Progress bar for how much has been read", slug: "progress-bar", why: "You may get a <progress> element meant for task progress. Say 'a reading progress bar tied to the scroll position'." },
  ],
  anatomy: {
    markup: [
      "CSS: animation: name linear both; animation-timeline: scroll() or view(); set the range with something like animation-range: entry 0% entry 100%. animation-duration is auto (not a time).",
      "JavaScript: el.animate(keyframes, { timeline: new ScrollTimeline({ source }) }) or new ViewTimeline({ subject }).",
      "Fallback for unsupported browsers: a static state inside @supports not (animation-timeline: scroll()) {…}, or compute progress from scroll events and set animation.currentTime.",
    ],
    aria: [
      "Moving decoration (progress bars, backgrounds) gets aria-hidden. If real progress information is needed, convey it separately in text.",
      "In @media (prefers-reduced-motion: reduce), use animation: none — and show the content in its end state (WCAG 2.3.3).",
    ],
    keyboard: ["There is no keyboard interaction. Keyboard scrolling progresses it the same way; make sure an element that receives focus via Tab isn't left still transparent."],
  },
};

export default term;
