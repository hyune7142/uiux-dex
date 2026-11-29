import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "parallax",
  tagline: "On scroll, the background moves slower than the text, creating depth",
  summary:
    "An effect where, on scroll, the text and photos in front move at normal speed while the background behind moves more slowly, so it looks far away. The name comes from 'parallax': distant mountains outside a train window pass more slowly than nearby utility poles. It was originally a technique in 2D games that scrolled several background layers at different speeds. Nielsen Norman Group (Katie Sherwin) said it draws attention but often causes problems such as harder-to-read text or slow-loading content, and it can cause dizziness for people sensitive to motion (WCAG 2.3.3).",
  usage: [
    "Only for the background of first screens with little text where mood matters, such as a hero or brand introduction.",
    "Keep the speed difference small (the background at 50–80% of the text's speed). A large difference causes dizziness. The layer with text and buttons does not move.",
    "Turn it off under a reduced-motion setting — parallax is the typical example in WCAG 2.3.3. On phones it is sometimes dropped for performance.",
  ],
  confusables: [
    { slug: "reduced-motion", diff: "Reduced motion means removing or changing motion according to the device setting (prefers-reduced-motion). Parallax is the first thing to turn off, since the WCAG 2.3.3 Understanding document and web.dev cite it as an example that can trigger vestibular disorders." },
    { slug: "scroll-driven-animation", diff: "Scroll-driven animation is the general technique of tying any effect (progress bar, reveal, rotation) to scroll progress. Parallax is one of them: giving each layer a different speed to create depth." },
    { slug: "hero", diff: "A hero is the large area (slot) of the first screen. Parallax is a treatment that moves its background slowly with scrolling; the two are used together, as in a 'parallax hero'." },
  ],
  wrong: [
    { text: "Make it move when I scroll", slug: "scroll-driven-animation", why: "It's unclear what should move and how, so any scroll effect gets added. If you want the depth of a slowly moving background, say 'parallax'." },
    { text: "Fix the background in place", why: "With background-attachment: fixed the background doesn't move at all. It's only parallax if it moves, even slowly." },
  ],
  anatomy: {
    markup: [
      "CSS: on the background layer, animation: name linear both; animation-timeline: scroll(); and change only translateY in @keyframes (push it down so it rises less than the text).",
      "Wrap it in @supports (animation-timeline: scroll()); unsupported browsers get a static background, or a transform synced with a scroll event + requestAnimationFrame.",
      "Move only transform and opacity (moving top or background-position causes jank).",
    ],
    aria: [
      "The background layer is decorative, so make it aria-hidden or a CSS background. Keep information only in the text on the front layer.",
      "In @media (prefers-reduced-motion: reduce), animation: none (WCAG 2.3.3).",
    ],
    keyboard: ["No key interaction. Keyboard scrolling (Space, Page Down, arrows) produces the same effect, and scrolling is not hijacked."],
  },
};

export default term;
