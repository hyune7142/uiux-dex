import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "framing-effect",
  tagline: "The same fact can change choices depending on how it's told",
  summary:
    "A cognitive bias where people's choices change depending on whether the same content is told as a gain or a loss (will be saved / will die, 75% lean / 25% fat). It was set out by Tversky & Kahneman (1981, Science).",
  usage: [
    "The original experiment (the Asian disease problem): choosing between programs for a disease threatening 600 lives, 72% picked the certain option when it was described as '200 people will be saved', but only 22% picked it when the same outcome was described as '400 people will die' (Tversky & Kahneman, 1981).",
    "Attribute framing: the same meat was rated better when described as '75% lean' than as '25% fat' (Levin & Gaeth, 1988). On screen, wording like '95% satisfied' versus '5% dissatisfied', or 'billed when the free trial ends' versus 'free for 7 days', does the same thing.",
    "For guidance, error and pricing copy, choose a frame that doesn't scare or deceive users. Overusing loss wording to hold on to people, like 'If you cancel your subscription, you'll lose your benefits', becomes a dark pattern.",
  ],
  confusables: [
    { slug: "anchoring", diff: "Anchoring is when the first number you see pulls later estimates toward it; framing is when the way the same fact is told (gain or loss) changes choices." },
    { slug: "loss-aversion", diff: "Loss aversion is the feeling itself that a loss weighs more than a gain of the same size; the framing effect is when choices change depending on whether the same fact is told in a gain frame or a loss frame. Loss aversion is why loss frames work more strongly." },
    { slug: "priming", diff: "Priming is when a different stimulus seen earlier affects a later response; the framing effect is when the way the same content is expressed changes choices. This dictionary's note." },
    { slug: "trick-wording", diff: "Trick wording is a dark pattern that uses double negatives and ambiguous language to mislead people about the facts themselves. The framing effect is about which frame the same fact is told in — this dictionary's note." },
  ],
  wrong: [
    { text: "Show the regular price first so it looks cheap", slug: "anchoring", why: "That's anchoring, showing a reference number first. Framing changes how the same fact is expressed." },
    { text: "Make the decline button 'No, I don't want the benefits'", why: "Wording that shames declining (confirmshaming) makes it deceptive design." },
  ],
  anatomy: {
    markup: [
      "It's a judgment principle, not a UI component. On screen it shows up in wording and how numbers are expressed (%, counts, gain/loss) and in button names.",
      "For numbers that need comparing, show both frames together (e.g. '90% success · 10% failure').",
    ],
    aria: [
      "Don't frame good and bad with color (green, red) alone; say it in text too (WCAG 1.4.1).",
      "Button names say exactly what they do — names that play on emotions put the same pressure on screen reader users.",
    ],
    keyboard: ["There is no keyboard interaction. Give accept and decline buttons the same size and equal weight in the Tab order."],
  },
};

export default term;
