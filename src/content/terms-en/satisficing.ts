import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "satisficing",
  tagline: "Stopping at 'good enough' instead of the best",
  summary:
    "A way of deciding that stops at a 'good-enough' answer meeting the essential requirements, even knowing it may not be the best (NN/g). The word combines satisfy and suffice, and was first used by social scientist Herbert A. Simon in his 1956 paper \"Rational Choice and the Structure of the Environment\". Its opposite is optimizing or maximizing — gathering all the information and choosing the very best (The Decision Lab).",
  usage: [
    "It's common on the web (NN/g): most visitors don't read all the content and move on once they find a 'good-enough' answer — page visits average under a minute, and many are 10 seconds or less. Unless your site deals with life-and-death decisions, most of your users will be satisficing.",
    "Design (NN/g): there are two routes — reduce the effort each step takes (interaction cost), or let people get reasonably good information quickly. Put informative headings, the inverted pyramid and summaries up front, and use sorting (most popular, lowest price, rating, newest) to bring 'good-enough' options to the top. Make the default sort the order most people want.",
    "Differing views (The Decision Lab): Simon saw satisficing as evidence of cognitive limits, but Gigerenzer and others see it as a useful tool that saves time and effort. There's also the criticism that it's hard to define what counts as a 'satisfactory' choice.",
    "Caution (The Decision Lab): companies sometimes use satisficing to steer decisions — e.g. food marketing that leads people to see food as healthy just because it's labeled 'sugar-free'.",
  ],
  confusables: [
    { slug: "choice-overload", diff: "Choice overload is putting off a decision or being less satisfied because there are too many options; satisficing is a way of deciding that, when there are many options, picks the first 'good-enough' one meeting the requirements without comparing them all. Sorting and filtering help with both — this dictionary's note." },
  ],
  wrong: [
    { text: "Cut the options down to 6", slug: "choice-overload", why: "Reducing the number of options is a choice-overload fix. For users who satisfice, show decent options first with sorting and summaries." },
    { text: "Write long detailed descriptions so people compare every product carefully", why: "NN/g writes that most people don't read everything and stop at a 'good-enough' answer — put the summary up front." },
  ],
  anatomy: {
    markup: ["It's a way of deciding, not a UI component. On screen it shows up as writing with the summary up front, sorting and filtering, and the first few rows of a results list."],
    aria: ["When the sort changes, announce it above the results with role=\"status\", like 'Sorted by rating'."],
    keyboard: ["Make sorting a native <select> or a radio group so it can be changed with the keyboard alone."],
  },
};

export default term;
