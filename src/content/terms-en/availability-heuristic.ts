import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "availability-heuristic",
  tagline: "What comes to mind easily feels more common",
  summary:
    "The tendency to judge using information that comes to mind quickly and easily (The Decision Lab). NN/g sums it up as \"People make decisions based on the information that is most readily available to them.\" Amos Tversky & Daniel Kahneman's 1973 research laid the groundwork, and it was originally described as applying \"whenever [one] estimates frequency or probability by the ease with which instances or associations could be brought to mind\" (The Decision Lab).",
  usage: [
    "The original experiments (The Decision Lab): after being given a list of names that included famous people and asked whether there were more men's or women's names, people tended to believe there were more women's names overall when the list included more famous women. In the 1973 research, when asked whether there are more words that start with K or words whose third letter is K, about 70% chose the easier-to-recall 'starts with K'.",
    "Why it happens (The Decision Lab): memories of things that seem to happen often, or that left a strong impression, come to mind on their own. So one vivid news scene inflates probability — like overestimating the chance of an accident after reading about a major plane crash, or fearing swimming in the sea after the 1975 film Jaws.",
    "In UX: NN/g writes that understanding how this heuristic works lets you design for the way people think. The Decision Lab's examples: when shopping, people pick a brand that comes to mind easily, or buy the sneakers they saw in an ad a few weeks earlier. Showing the information needed for the judgment (actual rates, price comparisons) where the decision is made helps people not rely only on the examples that come to mind — this dictionary's note.",
  ],
  confusables: [
    { slug: "anchoring", diff: "Anchoring is when the first number you see becomes the reference point for later numeric estimates; the availability heuristic is estimating frequency or probability from examples that come to mind easily. Both came from Tversky and Kahneman's research (anchoring 1974, availability 1973)." },
  ],
  wrong: [
    { text: "Put in a big photo of an accident scene so it feels dangerous", why: "That pushes people to inflate probability with a vivid scene — the same principle as The Decision Lab's news-scene examples." },
    { text: "Show the regular price first, big", slug: "anchoring", why: "That's anchoring, where the first number you see becomes the reference." },
  ],
  anatomy: {
    markup: ["It's a judgment phenomenon, not a UI component. On screen it shows up in how a striking example (a single review, a photo, recently viewed items) is shown together with actual rates and statistics."],
    aria: ["Set rate graphics (such as 3 of 100 icons filled in) to aria-hidden and make the same content readable as text ('3 in 100 people')."],
    keyboard: ["There is no keyboard interaction."],
  },
  sourceTitles: {
    "https://www.nngroup.com/videos/availability-heuristic/": "Nielsen Norman Group — The Availability Heuristic (video)",
  },
};

export default term;
