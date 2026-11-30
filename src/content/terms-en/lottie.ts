import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "lottie",
  tagline: "Plays vector animations made in After Effects as JSON",
  summary:
    "A vector graphics animation file format and the library that plays it. Lottie Animation Community (Linux Foundation): \"Lottie is an open-source vector graphics animation file format\" — it was first created in 2015 as a format for exporting and playing After Effects animations, and is usually made with After Effects. Airbnb's lottie-web: reads After Effects animations exported as JSON with Bodymovin and renders them natively on mobile.",
  usage: [
    "When you want to use complex motion (illustrations, icons) a designer made in After Effects as is, without rewriting it in code.",
    "It's vector, not video, so it doesn't break when scaled up (LAC: a vector graphics animation format).",
    "Under the reduced motion setting it appears as a still image (the first or last frame), and if it's decorative, hide it without alt (this dictionary's note).",
  ],
  confusables: [
    { slug: "video-player", diff: "A video player plays pixel-based video (mp4 and so on). Lottie draws a vector animation file (JSON) on the spot." },
  ],
  wrong: [
    { text: "Add a GIF of a moving check mark", why: "GIFs break when scaled up and have limited colors. If there's a file the designer made in After Effects, say 'play it with Lottie (JSON)'." },
  ],
  anatomy: {
    markup: ["lottie-web's loadAnimation({ container, path: \"success.json\", loop: false }) on a single <div> (a library usage example — this dictionary's note)."],
    aria: ["If it's decorative, aria-hidden=\"true\"; if it carries meaning, put that meaning alongside it in text (this dictionary's note)."],
    keyboard: ["If it loops, provide a pause button (this dictionary's note)."],
  },
};

export default term;
