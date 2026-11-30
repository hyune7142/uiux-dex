import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "ease-out",
  tagline: "A speed curve that starts fast and comes to a slow stop",
  summary:
    "A speed curve (easing) in which motion starts fast, gradually slows, and stops gently. The CSS keyword ease-out is cubic-bezier(0, 0, 0.58, 1). The 'out' in the name doesn't mean 'leaving' but 'easing the end (out) gently', so it's used most for entrances that come onto the screen and settle into place, and for press feedback.",
  usage: [
    "Entrances — when a menu, window or toast opens, when cards appear on scroll (fade up and so on).",
    "Motion that must respond immediately, like press feedback — the first moment is fast, so it doesn't feel sluggish.",
    "Nielsen Norman Group recommends deceleration (ease-out) for elements coming in and acceleration (ease-in) for elements going out.",
    "Carbon calls the curve for things coming in entrance easing — productive cubic-bezier(0, 0, 0.38, 0.9), expressive cubic-bezier(0, 0, 0.3, 1). The first control point is (0, 0), so like ease-out it starts fast and stops slowly (this dictionary's note, read from the values).",
  ],
  confusables: [
    { slug: "ease-in", diff: "An ease in starts slowly and ends speeding up (for exits). An ease out starts fast and stops slowly (for entrances)." },
    { slug: "ease-in-out", diff: "An ease in out also starts slowly, so the first response can look late. With an ease out, the first moment is the fastest." },
    { slug: "standard-easing", diff: "Standard easing is a named curve whose values differ by design system (e.g. Material 2 cubic-bezier(0.4, 0, 0.2, 1) — Material 2 describes it as speeding up quickly and slowing down gradually). Ease out is the CSS keyword cubic-bezier(0, 0, 0.58, 1), with its first control point at (0, 0). This dictionary's note (read from the control point values): the standard easing values have a first control point x greater than 0, so the moment of departure isn't as steep as ease-out." },
    { slug: "fade-up", diff: "Fade up is an effect name that says 'what' moves (opacity + slightly upward), and ease out is that motion's 'speed curve'. Ease out is used together with fade up." },
    { slug: "spring", diff: "A spring moves by physical values and can overshoot the target and come back. An ease out stops slowly within a set time without overshooting." },
    { slug: "bounce", diff: "A bounce hits the floor and springs back up a few times before stopping. An ease out stops gently in one go." },
  ],
  wrong: [
    { text: "Close the menu with ease-out, since it's going out", slug: "ease-in", why: "That's a misreading of 'out' as 'leaving'. Use ease-in for exits that close, and ease-out for entrances that open." },
    { text: "Make it rise up smoothly", slug: "fade-up", why: "The effect is decided, but the speed curve isn't. Say the curve and the time too, like 'ease-out, 200ms'." },
  ],
  anatomy: {
    markup: [
      "CSS: transition-timing-function: ease-out or cubic-bezier(0, 0, 0.58, 1). For a more pronounced deceleration, a value like cubic-bezier(0.22, 1, 0.36, 1).",
      "JavaScript: element.animate(frames, { easing: \"ease-out\" }).",
    ],
    aria: ["The curve itself has no ARIA. Under a reduced-motion setting, remove or reduce the distance traveled (WCAG 2.3.3)."],
    keyboard: ["There is no keyboard interaction. Move focus right away even while it's opening, so people don't wait."],
  },
};

export default term;
