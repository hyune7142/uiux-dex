import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "scarcity-effect",
  tagline: "We value what is rare or about to run out more highly",
  summary:
    "The tendency to feel that goods or opportunities that are few or seem about to disappear are more valuable. The cookie jar experiment by Worchel, Lee & Adewole (1975) is the classic example, and Robert Cialdini (1984) set it out in Influence as one of six principles of persuasion.",
  usage: [
    "The original experiment: people tasted identical cookies from a jar holding 10 and a jar holding 2, and rated the cookies from the 2-cookie jar as more desirable and more valuable. Cookies were rated highest when the jar went from 10 to 2 before their eyes (Worchel et al., 1975).",
    "On screen, show only true stock and deadline information — 'Only 3 left in this option', 'Applications close today at 6 p.m.'. Missing it would cost the user something real, so telling them is helping.",
    "Ethical caution: fake stock counts, countdowns that restart on refresh and invented scarcity like '12 people are viewing this now' are deceptive design. A study of around 11,000 shopping sites found such fake scarcity and urgency commonly (Mathur et al., 2019).",
  ],
  confusables: [
    { slug: "loss-aversion", diff: "Loss aversion is feeling the pain of losing more strongly; the scarcity effect is seeing rare things as more valuable. 'Disappearing soon' touches both." },
    { slug: "social-proof", diff: "Social proof is following the signal that 'many others choose this'; the scarcity effect is wanting something more because of the signal that 'only a few are left'. 'Popular — almost sold out' mixes the two." },
    { slug: "dark-pattern", diff: "A deceptive pattern is a design that tricks or pushes users; the scarcity effect is a judgment tendency such designs often exploit. NN/g draws the line this way: a real count of remaining rooms is persuasion, a fabricated one is deception." },
    { slug: "fake-urgency", diff: "Fake urgency is a deceptive pattern that exploits this tendency with deadlines that don't exist, like timers that restart (deceptive.design, FTC Urgency)." },
    { slug: "fake-scarcity", diff: "Fake scarcity is a deceptive pattern that targets this tendency by faking low stock or high demand — deceptive.design writes that it taps into the \"scarcity cognitive bias\"." },
  ],
  wrong: [
    { text: "Show how many people bought it so people trust it", slug: "social-proof", why: "That is social proof, showing others' choices. Scarcity tells how much or how much time is left." },
    { text: "Keep resetting the timer to 10 minutes", why: "This is fake urgency, a deceptive design. It can also run afoul of consumer protection law." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a judgment phenomenon. On screen it appears as remaining-quantity text, deadline dates (<time datetime>) and stock badges.",
      "If you use a countdown, calculate it from the real end time and make it point to the same time even after a refresh.",
    ],
    aria: [
      "Don't make a countdown that changes every second readable through aria-live — the screen reader will talk endlessly. Announce the end time once as text.",
      "Keep time pressure in line with WCAG 2.2.1 (Timing Adjustable) — users must not lose what they are entering because time runs out.",
    ],
    keyboard: ["No key interaction. Don't let deadline notices make focus jump or windows interrupt the checkout flow."],
  },
  sourceTitles: {
    "https://webtransparency.cs.princeton.edu/dark-patterns/": "Mathur et al. (2019) — Dark Patterns at Scale: Findings from a Crawl of 11K Shopping Websites (Princeton)",
  },
};

export default term;
