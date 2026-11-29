import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "marquee",
  tagline: "A strip of text or logos that scrolls sideways endlessly",
  summary:
    "An effect in which a single line of text or a strip of logos keeps scrolling sideways without a break. The expression comes from electronic signboards and breaking-news tickers, and it is common for client logo strips and highlighted phrases on landing pages. The old <marquee> tag has been dropped from the standard, so it is built with CSS animation. Because it moves on its own for more than 5 seconds, a way to pause it is required (WCAG 2.2.2).",
  usage: [
    "Decorative content that only needs to convey a sense of 'lots of them, alive', such as client logo strips and campaign phrases.",
    "Do not use it for information that must be read (announcements, prices) — moving text is hard to read and easy to miss.",
    "Provide a pause button (or pause on hover and focus), and show it stopped when the reduced motion setting is on.",
  ],
  confusables: [
    { slug: "reduced-motion", diff: "Reduced motion removes or changes motion based on the device setting. Independently of that setting, a marquee that starts on its own and moves for more than 5 seconds must have a way to pause, stop or hide it (WCAG 2.2.2)." },
    { slug: "linear", diff: "Linear easing is a curve that moves at a constant speed, and a marquee is the effect of a text strip flowing continuously along that curve — this dictionary's marquee demo also uses linear." },
    { slug: "carousel", diff: "A carousel turns one slide at a time, tells you which one you are on, and can be advanced by hand. A marquee is a single strip that just keeps flowing without rest." },
    { slug: "typing-effect", diff: "In a typing effect, text is written one character at a time in place; in a marquee, a fully written strip of text flows sideways." },
    { slug: "logo-wall", diff: "A logo wall is a section that gathers client logos (what), and a marquee is the motion that sends such a strip flowing sideways endlessly (how). A logo wall's default is a still row." },
  ],
  wrong: [
    { text: "Rotate the logos in a carousel", slug: "carousel", why: "You get slides that turn one at a time with previous and next buttons. For a strip that keeps flowing, say 'marquee'." },
    { text: "Use the <marquee> tag", why: "It is an old tag dropped from the standard, so pausing, speed control and reduced motion are not supported. Build it with CSS animation." },
  ],
  anatomy: {
    markup: [
      "Two copies of the same list inside a strip (overflow: hidden) → move the inner row with translateX(0 → -50%) linear infinite and there is no seam.",
      "Animate only transform, not left or margin (no layout recalculation).",
    ],
    aria: [
      "The second copy gets aria-hidden=\"true\" — screen readers read the list only once. It is read like a still list, not as flowing text.",
      "It moves for more than 5 seconds, so a way to pause it is required (WCAG 2.2.2). Under prefers-reduced-motion: reduce, animation: none.",
      "The ARIA role=\"marquee\" is for continuously changing information such as stock tickers — do not use it on decorative strips.",
    ],
    keyboard: ["The pause button is reachable with Tab, and Enter or Space pauses and resumes the flow. When focus reaches a link inside the strip, stop the flow."],
  },
};

export default term;
