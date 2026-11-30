import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "recognition-over-recall",
  tagline: "Don't make people remember — let them see and choose",
  summary:
    "A design principle that says not to make users bring something to mind from scratch (recall), but to let them pick it out from what they can see (recognition). It's one of Jakob Nielsen's 10 usability heuristics, and IxDF calls it the sixth. NN/g distinguishes recognition — \"our ability to “recognize” an event or piece of information as being familiar\" — from recall, retrieving relevant information from memory, and writes that the difference between them is the number of cues that help retrieve the memory — recognition has more cues, so it's easier.",
  usage: [
    "You easily know whether someone you meet on the street looks familiar, but recalling their name is hard. \"Did Herman Melville write Moby Dick?\" is recognition, and \"Who wrote Moby Dick?\" is recall — which is why multiple-choice questions are easier than open-ended ones (NN/g).",
    "Recognition UI: menus (seeing commands and choosing — the most typical recognition interface), search suggestions (partly turning query formulation from recall into recognition), recently viewed products, search history, wish lists, familiar icons (NN/g, IxDF). Recall UI: login (username, password), command-line input, gestures (NN/g).",
    "A long tutorial on an app's first launch asks people to memorize things and recall them later, so it doesn't work well — contextual help at the moment it's needed is better (NN/g).",
    "Ways to support recognition: make information and functions visible and easy to reach (NN/g). Let people recognize what they've already seen through visited-link styling and breadcrumbs (Laws of UX — working memory).",
  ],
  confusables: [
    { slug: "working-memory", diff: "Working memory is the limited resource that holds information while you work, and recognition rather than recall is the design principle of 'seeing and choosing' so that resource is used less (Laws of UX)." },
    { slug: "combobox", diff: "A combobox is an input UI where a list of suggestions appears as you type, and recognition rather than recall is the principle of why such suggestions are good — search suggestions partly turn query formulation from recall into recognition (NN/g)." },
    { slug: "search-field", diff: "A search field is an input UI for entering a query, and making people formulate the query from scratch is recall. Showing recent searches and search history turns it into recognition (NN/g, IxDF)." },
    { slug: "usability-heuristics", diff: "Nielsen's 10 usability heuristics are the set of ten that includes this principle as the 6th (NN/g, IxDF)." },
  ],
  wrong: [
    { text: "Let users type filter conditions themselves", why: "That's recall, which requires remembering what can be typed. Show the values that can be chosen." },
    { text: "Explain how to use everything in a 10-page tutorial on first launch", slug: "onboarding", why: "It asks people to memorize things and recall them later. NN/g recommends contextual help at the moment it's needed." },
  ],
  anatomy: {
    markup: ["Not a UI component but a design principle. On screen it appears as menus, suggestion lists, recent items, prefilled values and visible options."],
    aria: [
      "Build suggestion lists with the combobox pattern (role=combobox + listbox, aria-activedescendant) so screen reader users can recognize and choose too.",
      "WCAG 3.3.8 (Accessible Authentication, Minimum): login shouldn't require only a cognitive function test such as remembering or transcribing — don't block pasting or password managers.",
    ],
    keyboard: ["In the suggestion list, choose with ↑↓, enter with Enter, close with Esc (combobox pattern)."],
  },
};

export default term;
