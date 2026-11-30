import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "zeigarnik-effect",
  tagline: "The claim that unfinished tasks stay on your mind (evidence is mixed)",
  summary:
    "The claim that interrupted tasks are remembered better than finished ones. Bluma Zeigarnik (1927) reported it from an experiment in which participants did several small tasks and some were stopped midway. However, a 2025 meta-analysis (Ghibellini & Meier) concluded that the 'remembered better' part is hard to replicate, and that the tendency to 'resume' interrupted tasks (the Ovsiankina effect, 1928) appears more consistently.",
  usage: [
    "Say it precisely: the popular explanation that 'people remember unfinished tasks better' has weak evidence. The part useful in design is the tendency to 'resume and finish' interrupted tasks when they're shown (Ghibellini & Meier, 2025).",
    "On screen, make unfinished tasks easy to find again — '1 draft in progress', a profile completion list, items left in the cart, a course's 'Continue watching' (Laws of UX, Nielsen Norman Group).",
    "Don't create anxiety by pushing remaining tasks endlessly with notifications and red dots. Let users easily delete or hide tasks they've decided to drop.",
  ],
  confusables: [
    { slug: "goal-gradient-effect", diff: "The goal-gradient effect is hurrying more the closer you are to a goal; the Zeigarnik effect is unfinished tasks staying on your mind so you want to resume them. An 'Almost done' progress indicator uses both." },
    { slug: "peak-end-rule", diff: "The peak–end rule is judging a finished experience by its peak and its end; the Zeigarnik effect is about the tension left by unfinished tasks." },
    { slug: "millers-law", diff: "Miller's law is about how much memory you can hold at once; the Zeigarnik effect is about how whether something was finished affects memory and behavior." },
  ],
  wrong: [
    { text: "Give a bonus near the goal so they hurry", slug: "goal-gradient-effect", why: "This is a request that uses the goal-gradient effect, where people speed up as the goal gets closer." },
    { text: "Send a notification every day until they finish", why: "This is nagging that creates anxiety from remaining tasks. It's different from making tasks easy to resume." },
  ],
  anatomy: {
    markup: [
      "It is not a UI component but a claim about memory and motivation. On screen it shows up as a list of unfinished tasks, a completion indicator (3/5, <progress>), a 'Continue' button and saved drafts.",
      "For interrupted tasks such as saved drafts and carts, save them so people start from the same place when they come back.",
    ],
    aria: [
      "Announce completion in text, like '3 of 5 complete'. Give <progress> or role=\"progressbar\" an aria-valuetext.",
      "Don't signal remaining tasks with color (red) alone, and don't use flashing nag indicators.",
    ],
    keyboard: ["There is no keyboard interaction. Make both 'Continue' and 'Hide' reachable by Tab, and decide where focus goes after hiding."],
  },
};

export default term;
