import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "reduced-motion",
  tagline: "Removing or replacing motion for people who don't want it",
  summary:
    "Removing, reducing or replacing non-essential motion for people who have turned on 'Reduce motion' on their device. The CSS media feature prefers-reduced-motion detects whether the user has enabled a device setting to minimize non-essential motion (MDN). Animations that scale or move large objects can cause discomfort for people with vestibular disorders (MDN). web.dev explains that some people experience motion sickness from effects such as parallax scrolling and zooming, and that you can build a reduced-motion version. Three criteria of the Web Content Accessibility Guidelines (WCAG 2.2) are the basis.",
  table: {
    head: ["WCAG 2.2 criterion", "Level", "Original text (success criterion)"],
    rows: [
      ["2.3.3 Animation from Interactions", "AAA", "Motion animation triggered by interaction can be disabled, unless the animation is essential to the functionality or the information being conveyed."],
      ["2.2.2 Pause, Stop, Hide", "A", "For any moving, blinking or scrolling information that (1) starts automatically, (2) lasts more than five seconds, and (3) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it unless the movement, blinking, or scrolling is part of an activity where it is essential"],
      ["2.3.1 Three Flashes or Below Threshold", "A", "Web pages do not contain anything that flashes more than three times in any one second period, or the flash is below the general flash and red flash thresholds."],
    ],
  },
  usage: [
    "2.3.3 applies to motion started by the user's interaction, 2.2.2 to motion the page starts on its own, and one animation can violate both (Understanding WCAG 2.3.3).",
    "MDN's example: under the reduced-motion setting, replace a large zooming animation with a subtle dissolve (opacity) animation that doesn't trigger vestibular discomfort. Removing everything is not the only answer.",
    "WCAG technique C39: turn motion off in @media (prefers-reduced-motion: reduce), or conversely make the static style the default and add motion only under no-preference.",
    "Fluent 2 says, as WCAG recommends, to provide a 'no motion' setting in apps and websites and to avoid flashing and sudden motion. Nielsen Norman Group notes that parallax, auto-advancing carousels and scroll-jacking can make users with vestibular disorders dizzy.",
  ],
  confusables: [
    { slug: "parallax", diff: "Parallax is an effect where the background and foreground move at different speeds. Understanding WCAG 2.3.3 and web.dev cite it as an example that can trigger vestibular disorders, so it is the first thing to turn off under the reduced-motion setting." },
    { slug: "marquee", diff: "A marquee is a band that keeps scrolling on its own. Independently of the reduced-motion setting, if it starts on its own and moves for more than five seconds, WCAG 2.2.2 requires a way to pause, stop or hide it." },
    { slug: "carousel", diff: "When a carousel advances on its own (autoplay), Nielsen Norman Group says it can make users with vestibular disorders dizzy, and the pause mechanism of WCAG 2.2.2 becomes necessary too. This dictionary's note: under the reduced-motion setting, change slide animations to instant switches." },
    { slug: "pour", diff: "POUR is the full set of four accessibility principles; reduced motion is one technique on the 'don't cause seizures and physical reactions' side of the Operable principle (W3C)." },
  ],
  wrong: [
    { text: "Turn off all the animations", why: "Even feedback that a state changed can disappear. As in MDN's example, ask to 'replace' necessary changes with something subtle like opacity." },
    { text: "Make an accessibility mode button", why: "You may get only a separate switch that ignores the device setting (prefers-reduced-motion). Follow the device setting first; an in-site setting is an addition (this dictionary's note)." },
  ],
  anatomy: {
    markup: [
      "@media (prefers-reduced-motion: reduce) { … } — the values are no-preference and reduce; @media (prefers-reduced-motion) is the same as reduce (MDN).",
      "JavaScript: matchMedia('(prefers-reduced-motion: reduce)').matches and the change event.",
      "Tailwind CSS: motion-safe: and motion-reduce: variants.",
    ],
    aria: [
      "It is not an ARIA attribute but following a device setting. Users change this setting in the operating system's accessibility settings (MDN lists where it is for each OS).",
      "Information previously conveyed only by motion (such as new content arriving) is also conveyed through text or an ARIA live region (Fluent 2).",
    ],
    keyboard: ["No key interaction. This dictionary's demo doesn't change the device setting; it only shows how the same scene changes with a 'Reduce motion in this demo' switch."],
  },
};

export default term;
