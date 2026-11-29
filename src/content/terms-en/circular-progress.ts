import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "circular-progress",
  tagline: "A ring that fills up to show what percent is done",
  summary: "A progress indicator whose circular outline (ring) fills clockwise to show how much of a task is done. Material 3 divides progress indicators into linear and circular, each with a determinate form (how much is done is known) and an indeterminate form (the end is unknown). A spinner is the same as the indeterminate circular form — so in this dictionary, a circular progress indicator means 'a circle with a filling proportion'. It is used instead of a bar in tight spots (inside a button, in a card corner, over an upload thumbnail), sometimes with text such as '64%' in the centre.",
  usage: [
    "To show a task whose progress proportion is known — an upload, download or install — in a tight spot.",
    "If the proportion is unknown, start with the indeterminate spinning form (= a spinner) and switch to determinate once it is known.",
    "Put a number with it — a % in the centre or '3 / 5' beside it — so it is not read from the colored ring alone.",
    "PatternFly separates a donut that shows a single utilization metric as a 'donut utilization chart' — distinct from a donut chart that divides shares among several categories.",
  ],
  confusables: [
    { slug: "spinner", diff: "A spinner is a circle that spins when the end is unknown (indeterminate). A circular progress indicator's ring fills from 0 to 100%, telling you how much is left (determinate)." },
    { slug: "progress-bar", diff: "A progress bar shows the same information as a horizontal bar and suits wide spots. The circular form suits narrow square spots (on a button or thumbnail)." },
    { slug: "meter", diff: "A meter shows a current value within a range, not progress. Even if it looks like a round gauge, if it isn't progress it's a meter (APG definition)." },
    { slug: "pie-chart", diff: "A donut chart shows the shares of a whole divided into several categories as slices. A circular progress indicator shows the progress of one task as a single ring." },
  ],
  wrong: [
    { text: "Show loading while uploading", slug: "spinner", why: "You get an endlessly spinning spinner and can't tell how much is left. To show the proportion, say 'circular progress indicator (determinate)'." },
    { text: "Show the upload progress", slug: "progress-bar", why: "You get a horizontal bar that doesn't fit a tight spot like a thumbnail. If you want a circle, say so." },
  ],
  anatomy: {
    markup: [
      "Two circles in an <svg>: a faint background ring + a progress ring (sized to the proportion with stroke-dasharray/dashoffset). A % label in the centre.",
      "The native <progress> is bar-shaped, so build the circular form from an element with role=\"progressbar\".",
    ],
    aria: [
      "role=\"progressbar\" + aria-valuenow, valuemin and valuemax, named with aria-label. If indeterminate, omit aria-valuenow.",
      "When it finishes, announce 'Upload complete' with role=\"status\". Don't have every % read out.",
    ],
    keyboard: ["There is no keyboard interaction (display only). Make the 'Cancel' button beside it reachable with Tab."],
  },
};

export default term;
