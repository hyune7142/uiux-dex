import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "target-size",
  tagline: "Make tap areas big enough for fingers and pointers",
  summary:
    "If a tap (click) area is too small or packed against others, it's easy to hit the one next to it by mistake — especially for people who have difficulty using their hands, such as from tremors or stiffness (W3C). So each source sets a minimum size (table below). Their units differ, so they can't be compared directly: W3C uses CSS pixels, Apple points (pt), Android dp, and NN/g physical size on the actual screen (cm).",
  table: {
    head: ["Source", "Standard", "Conditions and exceptions (as in the original)"],
    rows: [
      ["WCAG 2.2 — 2.5.8 Target Size (Minimum), AA", "Pointer input targets at least 24×24 CSS px", "5 exceptions: spacing (a target smaller than 24px passes if a 24 CSS px diameter circle centered on each target's bounding box doesn't intersect another target or another small target's circle), another control with the same function on the same page, targets constrained by line height like links in a sentence, controls determined by the browser and not modified by the author, and cases where that presentation is essential or legally required"],
      ["WCAG 2.2 — 2.5.5 Target Size (Enhanced), AAA", "Pointer input targets at least 44×44 CSS px", "Exceptions: the same link or control is available on the same page at 44×44 or larger, in a sentence or block of text, browser-determined controls, cases where that presentation is essential (no spacing exception)"],
      ["Apple HIG — Accessibility", "Default control size on iOS and iPadOS 44×44pt, minimum 28×28pt", "Spacing between controls matters as much as size — about 12pt of padding around elements with a bezel, and about 24pt around the visible edges of elements without one"],
      ["Android — Make apps more accessible", "Touch targets at least 48dp×48dp (larger is better)", "Can be smaller for precise input like a mouse or trackpad"],
      ["NN/g — Touch Targets on Touchscreens", "At least 1cm×1cm (0.4in×0.4in) — physical size on the actual screen", "Based on Parhi, Karlson and Bederson (2006). Size first, then spacing. Larger for apps used while walking, primary buttons, children and older adults"],
    ],
  },
  usage: [
    "The 24px of WCAG 2.5.8 was set smaller than touch recommendations because it covers all pointer input — not just touch but also mouse, trackpad and stylus — and was chosen by looking at the average target sizes of widely used sites (W3C). If you can't meet the minimum size you can pass with spacing, but it recommends aiming for the stricter 2.5.5 for important links and controls.",
    "24×24 CSS px means you can draw an axis-aligned 24×24 square inside the target (W3C).",
    "Small targets take longer to hit — Fitts's law (the time to reach a target depends on distance and size). When they're packed too close, mistakes hitting the neighbor go up (NN/g).",
    "Look-tap asymmetry (NN/g): big enough to see but too small to tap — iPhone-style carousel dots are a common example.",
    "These standards are for pointer input. With a keyboard you can Tab to anything and activate it regardless of size — this dictionary's note.",
  ],
  confusables: [
    { slug: "fitts-law", diff: "Fitts's law says smaller, farther targets take longer to hit, and target size is the accessibility requirement setting a lower bound on that size. NN/g cites Fitts's law as the reason small touch targets are slow." },
    { slug: "icon-button", diff: "An icon button is UI whose small icon tends to make its tap area small too. Even if the visible icon is small, keep the tap area (including padding) at or above the standard size — this dictionary's note." },
    { slug: "density", diff: "Density is fitting more in by tightening spacing, and target size is the size floor you still have to keep — Material 3: densities that bring touch targets below 48×48 shouldn't be the default and should be used with care." },
  ],
  wrong: [
    { text: "Make the icons 48px", why: "There's no need to enlarge the graphic. The tap area (including padding) just has to meet the standard — the standard is about the target's size." },
    { text: "WCAG says every button has to be 44×44", why: "44×44 is the AAA criterion (2.5.5). The AA criterion (2.5.8) is 24×24, with exceptions such as spacing." },
  ],
  anatomy: {
    markup: ["To make the tap area larger than the visible graphic, give the button itself min-width and min-height or padding (simpler than enlarging it with pseudo-elements — this dictionary's note)."],
    aria: ["Size has nothing to do with screen readers, but small icon buttons are the ones most likely to be missing a name (aria-label), so check that too."],
    keyboard: ["Keyboard users reach targets with Tab regardless of size — instead, make sure the focus outline is easy to see even on small targets."],
  },
};

export default term;
