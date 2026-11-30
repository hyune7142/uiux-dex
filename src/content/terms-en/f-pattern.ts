import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "f-pattern",
  tagline: "Scanning a text-heavy screen along two top lines plus the left edge",
  summary:
    "On a screen with lots of unformatted text, people read a long horizontal line across the top, then a shorter horizontal line a little lower, and then scan down only the left edge for the rest, so their gaze traces an F. Nielsen Norman Group first identified it in a 2006 eyetracking study, and re-examined it in 2017 (Kara Pernice), confirming it still holds on both desktop and mobile (mirrored for right-to-left languages). Nielsen Norman Group considers the F-pattern an outcome that is \"bad for users and businesses\" — because people skip important content on the right and further down.",
  usage: [
    "The F-pattern isn't a layout to copy but a reading habit to prevent. To prevent it, put the important content in the first two paragraphs, and write so that subheadings, bullets and bold first words convey the meaning even when only the left edge is scanned.",
    "Start headings and list items with the key words (since only the first two or three words on the left get read). The same research also reported the 'layer-cake' pattern, scanning only the subheadings, and the 'spotted' pattern, looking only for specific words.",
    "The placement order of a first screen with little text and large images and buttons is handled by a practitioners' rule of thumb called the Z-pattern.",
  ],
  confusables: [
    { slug: "z-pattern", diff: "The Z-pattern is a layout method that places the logo, menu, headline and button at four points on a single screen with little text. The F-pattern is a reading habit, actually measured on text-heavy screens, that clusters on the left." },
    { slug: "visual-hierarchy", diff: "Visual hierarchy is the designer setting the reading order with size, contrast and grouping, while the F-pattern is the gaze path people take when scanning a text-heavy screen with weak hierarchy. IxDF writes to place the key content along the F and Z paths." },
  ],
  wrong: [
    { text: "Lay out the text in a Z-pattern", slug: "z-pattern", why: "You get a four-point layout meant for a first screen with little text. For the problem of skimming long text, ask for F-pattern countermeasures (key content up front, subheadings, bullets)." },
    { text: "Make it an F-pattern layout", why: "The F-pattern isn't a layout you build but a reading outcome to avoid. Say the result you want, like 'Break it up with subheadings and bullets so it reads even if only the left side is scanned'." },
  ],
  anatomy: {
    markup: [
      "It's a writing and layout guideline, not an element to implement: <h2>/<h3> subheadings, <ul> bullets, <strong> first words, short paragraphs.",
      "Don't skip heading levels (h3 after h2).",
    ],
    aria: [
      "If subheadings are real heading elements, screen reader users can also scan them as a list of headings (the same effect as scanning by eye).",
      "Don't signal the key point with weight or color alone — start the text itself with the key word.",
    ],
    keyboard: ["There is no keyboard interaction. Use heading elements so the content can be scanned with the screen reader's jump-to-heading shortcuts."],
  },
  sourceTitles: {
    "https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/": "Nielsen Norman Group — F-Shaped Pattern For Reading Web Content (2006 original study)",
  },
};

export default term;
