import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "social-proof",
  tagline: "We see what others chose and choose the same",
  summary: "The tendency, when unsure what is right, to look at other people's choices and actions and follow them. Robert Cialdini named it in 1984 in Influence. The hotel towel experiment by Goldstein, Cialdini and Griskevicius (2008) is the classic example.",
  usage: [
    "The original experiment: when a hotel room card was changed from an appeal to help protect the environment to a message that most guests at the hotel reuse their towels, towel reuse rose from 35.1% to 44.1%. The closer the group was to the guest's own situation — such as guests who had stayed in the same room — the better it worked (Goldstein et al., 2008).",
    "On screen, show real reviews, star ratings with review counts, 'Most popular' tags, customer logos and user counts. Show how many people rated alongside the average — many participants didn't trust an average when they didn't know how many people had rated (Baymard, product list research).",
    "Ethical caution: fabricated reviews, bought ratings and fake 'someone just bought this' notifications are deceptive design, and in 2024 the US FTC issued a rule banning fake reviews. Hiding only the bad reviews is the same problem.",
  ],
  confusables: [
    { slug: "scarcity-effect", diff: "The scarcity effect is the signal 'there are only a few left'; social proof is the signal 'many people chose this'." },
    { slug: "badge", diff: "A badge is UI that attaches a short tag such as 'Best' or 'Popular'; social proof is the principle by which that tag reports others' choices and makes people follow." },
    { slug: "testimonials", diff: "A testimonials section is one screen section that uses social proof (ui-patterns.com, Primer). Social proof is the principle behind it." },
    { slug: "authority-principle", diff: "The authority principle is following the signal 'an expert or authority recommended it'; social proof is following the signal 'many people chose it'. Both are among Cialdini's six principles of persuasion (NN/g)." },
    { slug: "dark-pattern", diff: "A dark pattern is design that deceives or pushes users; social proof is a tendency such designs often exploit. NN/g draws the line: showing that people you know use it, or real reviews, is persuasion; fabricating them or hiding bad reviews so they are hard to find is deception." },
    { slug: "fake-social-proof", diff: "Fake social proof is a dark pattern that targets this tendency with fabricated activity messages and reviews (deceptive.design, FTC 'Endorsements (aka Social Proof)')." },
    { slug: "logo-wall", diff: "A logo wall is a screen section that gathers customer logos to provide social proof (Primer); social proof is the psychological principle underneath." },
  ],
  wrong: [
    { text: "Rush them with 'Only 2 left'", slug: "scarcity-effect", why: "That's the scarcity effect, reporting the remaining quantity. Social proof shows other people's choices." },
    { text: "Randomly show 'Someone in Seoul just bought this' notifications", why: "Fabricated social proof is deceptive design and may be subject to fake-review regulation." },
  ],
  anatomy: {
    markup: [
      "It's a judgment phenomenon, not a UI component. On screen it appears as star ratings and review counts, review lists, 'Most popular' tags (badges), user counts and customer logos.",
      "Pair a star rating, whether a <meter> or star images, with a text value — '4.6 out of 5 stars, 1,248 reviews'.",
    ],
    aria: [
      "Don't convey the score with star images alone — make the stars aria-hidden and let the score be read as text.",
      "Give each logo in a logo collection the company name as alt, or put a 'Customers' heading on the group.",
    ],
    keyboard: ["There is no keyboard interaction. If the review list is long, provide a 'Skip to reviews' link or headings to jump by."],
  },
  sourceTitles: {
    "https://webtransparency.cs.princeton.edu/dark-patterns/": "Mathur et al. (2019) — Dark Patterns at Scale (Princeton)",
  },
};

export default term;
