import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "peak-end-rule",
  tagline: "Experiences are remembered by their most intense moment and their end",
  summary:
    "The tendency to judge a past experience not by the average of all its moments but by its most intense moment (the peak) and its last moment (the end), while almost ignoring how long it lasted. Kahneman and colleagues (Kahneman, Fredrickson, Schreiber & Redelmeier, 1993) showed it with a cold-water experiment.",
  usage: [
    "The original experiment: participants went through both an experience of holding a hand in 14°C cold water for 60 seconds and an experience of the same 60 seconds followed by 30 more seconds while the water was warmed slightly to 15°C, and 22 of 32 (69%) chose to repeat the second one, which was longer and involved more pain. In colonoscopies too, the moment of greatest pain and the pain at the end drove later ratings (Redelmeier & Kahneman, 1996).",
    "On screen, take care of the end of the experience (order complete, upload complete, the last step of canceling) and the hardest moment (an error, a long wait) — make the next thing to do clear on the completion screen, and show errors kindly along with how to fix them (Nielsen Norman Group).",
    "Even the same wait feels shorter when the end comes into view quickly — don't let the progress bar stall at the end; make it speed up at the end. But don't try to cover a bad experience with a good ending; reduce the pain of the peak first.",
  ],
  confusables: [
    { slug: "zeigarnik-effect", diff: "The Zeigarnik effect is about 'unfinished' tasks staying on the mind, while the peak–end rule is about judging a 'finished' experience by its peak and end." },
    { slug: "von-restorff-effect", diff: "The von Restorff effect is about the one 'item' that differs in a list being remembered, while the peak–end rule is about the peak and end among the 'moments' of one experience driving its rating." },
    { slug: "aesthetic-usability-effect", diff: "The aesthetic–usability effect is feeling that something is easy to use when it looks good, while the peak–end rule is judging the whole experience by its peak and end after it's over. Both are ratings based on a 'feeling' that differs from reality." },
    { slug: "serial-position-effect", diff: "The serial position effect is about the first and last of a set of listed items being remembered well, while the peak–end rule is about judging one experience by its most intense moment and its last moment. One is memory of a list, the other is the rating of an experience." },
    { slug: "negativity-bias", diff: "Negativity bias is giving more weight to bad things, while the peak–end rule is remembering an experience by its peak and end. When a bad moment becomes the peak, the two overlap — this dictionary's note." },
  ],
  wrong: [
    { text: "Keep reminding people midway that they have tasks left", slug: "zeigarnik-effect", why: "That's the side that holds on to unfinished tasks (Zeigarnik). Peak–end takes care of the peak and end of a finished experience." },
    { text: "Make just the completion screen flashy to cover up the memory of errors", why: "The pain of the peak (the error) stays in memory as it is. Reduce the errors first." },
  ],
  anatomy: {
    markup: [
      "It's a judgment principle, not a UI component. On screen it shows up as the completion screen (confirmation message, next action), error guidance (explanation next to the field) and the end of a wait (the last stretch of a progress bar).",
      "Make the completion screen's heading an <h1> that states the result first, like 'Your order is complete'.",
    ],
    aria: [
      "Announce completion and errors to screen readers right away too — link errors to their fields with aria-describedby, and announce completion by moving focus to the heading or with role=\"status\".",
      "Celebration effects (confetti etc.) follow the reduce-motion setting, and don't signal the final moment with sound or flashing alone.",
    ],
    keyboard: ["There is no keyboard interaction. On the completion screen, have Tab reach the next-step button first, and when an error occurs, move focus to the first field with an error."],
  },
};

export default term;
