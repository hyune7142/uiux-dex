import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "star-rating",
  tagline: "An input that gives a score by filling in some of five stars",
  summary:
    "An input that gives a score of 1–5 by how many of five stars you fill in, or a display that shows an average score as stars. Giving a star rating means choosing one of five options, so underneath it's a group of radio buttons — WAI-ARIA APG also builds the star rating as a radio group example. A display-only average star rating (★4.3) can't be pressed, so it's treated as a single image named '4.3 out of 5'.",
  usage: [
    "When collecting a quick, approximate rating, such as for reviews or satisfaction. Writing the meaning next to the number, like 'Good', reduces how differently people interpret it.",
    "Show the number of ratings next to the average star rating (4.3 · 128 people). Without how many people rated it, it's hard to trust.",
    "Distinguish empty and filled stars by shape too (☆/★) — they must not differ by color alone (WCAG 1.4.1), and outline contrast should be 3:1 or more (WCAG 1.4.11).",
  ],
  confusables: [
    { slug: "radio-button", diff: "Both choose one of several options. A star rating is a radio group whose options run in order from 1 to 5 and appear as 'filled up to here', while radio buttons list option names as text." },
    { slug: "slider", diff: "A slider picks a value from a wide range (0–100) by dragging a handle. A star rating is a whole-number score you pick by pressing one of five slots." },
    { slug: "fake-social-proof", diff: "Fake social proof is a dark pattern that makes something look popular with made-up reviews or activity messages. NN/g also considers hiding low ratings so they're hard to find to be deception (the Booking.com example)." },
  ],
  wrong: [
    { text: "Radio buttons for picking a score", slug: "radio-button", why: "You get five lines of text options. To have them fill in as stars, say 'star rating' (it can be radios underneath)." },
    { text: "Add a rating slider", slug: "slider", why: "You get a draggable track, and fine-grained values like 0.5 creep in. To pick one of five slots, say 'star rating'." },
  ],
  anatomy: {
    markup: [
      "Rating: <fieldset><legend>Satisfaction</legend> + five <input type=\"radio\" name=\"rating\" value=\"1\"> through 5, with a star image and text like '1 star' inside each label.",
      "Display: <span role=\"img\" aria-label=\"4.3 out of 5\">★★★★☆</span> — so screen readers don't read the star characters one by one.",
    ],
    aria: [
      "Group the radios under a single name and give the question with the legend. The star images are aria-hidden, with the score text as the label.",
      "When nothing has been chosen yet, leave nothing selected (no default of 5 stars — it skews the results).",
    ],
    keyboard: ["Tab: enter the group (the chosen star or the first star)", "←→ and ↑↓: move the score and select it immediately", "Space: select the focused star"],
  },
};

export default term;
