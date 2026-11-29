import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "fake-urgency",
  tagline: "Rushes you with a deadline that never ends",
  summary:
    "A dark pattern in which \"The user is pressured into completing an action because they are presented with a fake time limitation\" (deceptive.design). Under time pressure, \"they are less able to critically evaluate the information shown to them because they have less time and may experience anxiety or stress\", which makes it easy to push them toward actions that may not be in their interest. FTC Appendix A lists, under 'Urgency', 'Baseless Countdown Timer' (a fake countdown clock that simply disappears or starts over when time runs out) and 'False Limited Time Message' (saying an offer 'ends soon' with no deadline, or with a meaningless deadline that restarts once reached).",
  usage: [
    "FTC Appendix A's example: 'Offer ends in 00:59:48'. The FTC report body writes that workshop panelists discussed countdown timers attached to discounts that in reality had no deadline, and cites the UK CMA report's point that false scarcity claims such as countdown clocks that restart can put unfair pressure on consumers.",
    "deceptive.design's example: the shopping app 'Hurrify' made a prominent, animated timer claiming the sale would end when it hit zero, but the default in the seller settings was to \"Run the campaign allover again\", so it simply restarted at zero (adding that it \"appears to have been banned from the Shopify app store\" in April 2023).",
    "deceptive.design's reference names: Countdown timer, limited time message (Mathur et al., 2019).",
    "Relation to the scarcity effect: if a deadline is real, showing the time left is information. NN/g separates scarcity indicators such as rooms left into persuasion if real and deception if made up. Applying that standard to deadline indicators, fake urgency is on the 'made up' side — this dictionary's note.",
    "Honest alternative: state the real end date and time, and actually end it once that passes. Calculate the time-remaining display from that real deadline and never extend it — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark patterns are the whole family of deceptive designs; fake urgency is the type that rushes you with a deadline that doesn't exist." },
    { slug: "scarcity-effect", diff: "The scarcity effect is the judgment tendency to value what will soon be gone more highly. Fake urgency is a dark pattern that plays on that tendency with a made-up deadline (a timer that restarts) (deceptive.design, FTC Urgency)." },
    { slug: "count-up", diff: "A count up is a number rising to a target value. Fake urgency's countdown is a time display that runs down the other way, and the problem is not the motion but that the deadline is fake — this dictionary's note." },
    { slug: "fake-scarcity", diff: "Fake scarcity fakes 'only a few left' (stock, demand); fake urgency fakes 'ending soon' (time). The FTC groups them separately as Scarcity and Urgency." },
  ],
  wrong: [
    { text: "Make the timer start again from 1 hour when it hits 0", why: "This is the 'fake countdown that restarts' that FTC Appendix A defines as a Baseless Countdown Timer." },
    { text: "Add an effect where the number rises from 0", slug: "count-up", why: "That's a count up, a rising-value motion. If it doesn't fake a deadline, it has nothing to do with fake urgency." },
  ],
  anatomy: {
    markup: ["Write the real deadline with <time datetime=\"…\">, and add the time remaining next to it — this dictionary's note."],
    aria: ["Put the number that changes every second in role=\"timer\" (not announced by default), and keep the real end date and time alongside it as text — this dictionary's note."],
    keyboard: ["There is no key interaction. If you include a moving timer, let it be paused and respect the reduced-motion setting — this dictionary's note."],
  },
};

export default term;
