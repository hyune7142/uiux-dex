import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "goal-gradient-effect",
  tagline: "The closer the goal, the more people hurry",
  summary:
    "The phenomenon in which people move faster and work harder the closer they get to a goal. Clark Hull (1932) first described it from rats running faster near food, and Kivetz, Urminsky & Zheng (2006) confirmed it in people with a coffee stamp card experiment. Even without real progress, people speed up if it looks like they've 'already started' (illusory progress).",
  usage: [
    "The original experiment: both groups had to buy 10 coffees, but customers given a blank 10-stamp card took 15.6 days on average to fill it, while those given a 12-stamp card with 2 stamps already filled took 12.7 days (about 20% faster). The closer they got to the free coffee, the shorter the intervals between purchases became, by 20% on average (Kivetz et al., 2006).",
    "On screen, show the degree of progress — 'Step 2 of 3' in sign-up, profile 80% complete, '2 cups to go' in rewards. Starting with the first slot already filled (e.g. step 1 complete just by signing up) increases the number of people who reach the end (Laws of UX).",
    "Don't use it as a trick: show work that is actually done as progress. If you hide the remaining steps with 'Almost done' or keep adding more without end, you lose trust.",
  ],
  confusables: [
    { slug: "progress-bar", diff: "A progress bar is the UI that shows how far a task has gone; the goal-gradient effect is the principle that such a progress display makes people hurry more when the end looks close." },
    { slug: "zeigarnik-effect", diff: "The Zeigarnik effect is unfinished tasks staying on your mind so you want to continue them; the goal-gradient effect is speeding up as you near the end." },
    { slug: "commitment-consistency", diff: "The consistency principle is wanting to keep going in line with promises and actions already made; the goal-gradient effect is putting in more effort the closer you are to the end. As in NN/g's 23andMe example, a progress bar touches both." },
  ],
  wrong: [
    { text: "Show a progress bar while loading", slug: "progress-bar", why: "That's a request for progress bar UI that shows a task's progress. The goal-gradient effect deals with people's motivation." },
    { text: "Hide how many steps are left", why: "If you hide how much remains, people can't tell whether the end is near, so the effect disappears and you lose trust too." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a principle about motivation. On screen it shows up as progress indicators (<progress>, a step indicator '2/4', stamp slots) and a pre-filled first slot.",
      "Show the degree of progress with both a number and a bar.",
    ],
    aria: [
      "Give <progress value max> or role=\"progressbar\" a meaningful value such as aria-valuetext=\"Step 2 of 4\".",
      "When the step changes, announce 'Step 2: Profile' with a heading or role=\"status\". Don't distinguish completed steps by color alone.",
    ],
    keyboard: ["There is no keyboard interaction of its own. If the step indicator is made of links, allow going back only to completed steps, and give the current step aria-current=\"step\"."],
  },
  sourceTitles: {
    "https://www.chicagobooth.edu/review/going-goal": "Chicago Booth Review — Going for the goal (summary of Kivetz, Urminsky & Zheng 2006)",
  },
};

export default term;
