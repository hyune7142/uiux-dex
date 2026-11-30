import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "aspect-ratio",
  tagline: "Keeping width and height at the same ratio even when the width changes",
  summary:
    "Setting a ratio of a box's width to height (16:9, 4:3, 1:1, etc.) and keeping that ratio even when the width changes. MDN: the aspect-ratio property sets a preferred width-to-height ratio for the element's box. web.dev: keeping width to height constant is called aspect ratio, and it matters for responsive web design and for preventing cumulative layout shift (CLS). 4:3 and 3:2 are common for photos, 16:9 for video.",
  table: {
    head: ["Value", "Meaning"],
    rows: [
      ["aspect-ratio: 16 / 9", "Width to height 16:9 (web.dev: common for video)"],
      ["aspect-ratio: 1", "Square (1 / 1)"],
      ["aspect-ratio: auto", "Elements with a natural ratio, like images, use that ratio (MDN)"],
      ["aspect-ratio: auto 3 / 4", "The natural ratio if there is one, otherwise 3:4 (MDN)"],
    ],
  },
  usage: [
    "Reserve card photo, video and map slots in the same shape before the image arrives so content doesn't get pushed (web.dev: preventing CLS).",
    "Match photo heights across cards in the same row. Crop originals with a different ratio to fill with object-fit: cover (this dictionary's note).",
    "Apple HIG: when background art gets cropped, letterboxed or pillarboxed on a different aspect ratio, don't change the art's ratio — scale it to fill the screen.",
    "It matters in charts too: GSS says a line chart's aspect ratio changes the slope of the line and can mislead.",
  ],
  confusables: [
    { slug: "video-player", diff: "A video player is a component with play and pause controls, while aspect ratio is the rule that reserves that player's slot in a shape like 16:9." },
    { slug: "image-gallery", diff: "An image gallery is a component that shows a collection of photos, while aspect ratio is the rule that makes those photo slots the same shape." },
  ],
  wrong: [
    { text: "Fix the photo height at 200px", why: "When the width changes, how much the photo gets squashed or cropped differs from screen to screen. To make the height follow the width, say 'aspect ratio (aspect-ratio)'." },
    { text: "Make a ratio box with padding-top: 56.25%", why: "This is what web.dev calls \"The old hack\" (the \"Padding-Top Hack\"), and the value math isn't intuitive. Today it's one line: the aspect-ratio property." },
  ],
  anatomy: {
    markup: ["aspect-ratio: <width> / <height> on the box. Also give the <img> width and height attributes so the browser knows the ratio in advance (this dictionary's note)."],
    aria: ["It's a shape rule, so no ARIA is needed. Even if a photo appears cropped, its alt describes the whole content (this dictionary's note)."],
    keyboard: ["There's no keyboard interaction."],
  },
};

export default term;
