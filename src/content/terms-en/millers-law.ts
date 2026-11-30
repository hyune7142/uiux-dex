import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "millers-law",
  tagline: "We can hold only a few chunks in mind at once",
  summary:
    "The principle that the amount a person can hold in mind for a short time is limited to a few chunks. George A. Miller (1956) set it out in his paper \"The Magical Number Seven, Plus or Minus Two\". Later research holds that when rehearsal is prevented, the actual capacity is around 4 (Cowan, 2001). The key point isn't the number 7 but that 'grouping into chunks lets you remember more'.",
  usage: [
    "Break long information into meaningful chunks, like the phone number 010-1234-5678 or a card number in groups of 4 (chunking). The same goes for entering verification codes and account numbers.",
    "Correcting a common misconception: 'up to 7 menu items or tabs' is not Miller's law. Menus visible on screen don't need to be remembered, so they have nothing to do with the limits of short-term memory (Nielsen Norman Group). Decide the number of menu items by how easy they are to scan and by screen width.",
    "Don't ask users to remember what was on a previous screen — put information to compare side by side on one screen, and show values chosen in an earlier step in the next step too.",
  ],
  confusables: [
    { slug: "hicks-law", diff: "Hick's law is about the time to choose one of the options in front of you, while Miller's law is about how much you can hold in mind of what you can't see." },
    { slug: "choice-overload", diff: "Choice overload is when many options lead people to put off deciding or feel less satisfied, while Miller's law is a limit on memory capacity. The '7 options or fewer' rule doesn't come from either." },
    { slug: "zeigarnik-effect", diff: "The Zeigarnik effect is the claim that unfinished tasks are remembered better, while Miller's law is the limit on how much can be held at once." },
    { slug: "cognitive-load", diff: "Cognitive load is the whole burden a screen places on the mind, while Miller's law is the limit on how many chunks that mind holds briefly. Laws of UX groups the two as related concepts." },
    { slug: "working-memory", diff: "Working memory is the system that holds and manipulates information while you work, and Miller's 7±2 is the capacity of short-term memory (NN/g's distinction). The figures also differ by source: Laws of UX gives working memory as 4–7 chunks for 20–30 seconds, and The Decision Lab says 4." },
  ],
  wrong: [
    { text: "Cut the menu down to 7 items or fewer", slug: "hicks-law", why: "A visible menu doesn't need to be remembered, so it has nothing to do with Miller's law. If the problem is time to choose, Hick's law and grouping design are the right fit." },
    { text: "Show the numbers run together on one line", why: "A long number run together without chunks is hard to read and copy — the opposite of chunking." },
  ],
  anatomy: {
    markup: [
      "It's a design principle, not a UI component. On screen it shows up as breaking long values into chunks (input formatting, spacing), group headings and summaries of previous steps.",
      "Create the chunked display with CSS spacing (letter-spacing, gap) or a formatting function, and clean up on the server so the actual value doesn't need to contain hyphens.",
    ],
    aria: [
      "Multiple inputs split into chunks (a 6-box verification code) should either be read by screen readers as one input or each box should get a name like 'Digit 1 of 6'. Accept pasting too.",
      "WCAG 3.3.7 (Redundant Entry): don't make people recall and re-enter information they entered earlier.",
    ],
    keyboard: ["There is no keyboard interaction. If you split boxes per chunk, move naturally to the next box when one is full and back to the previous box with Backspace."],
  },
};

export default term;
