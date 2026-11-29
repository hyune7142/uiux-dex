import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "fake-social-proof",
  tagline: "Faked purchase news and endorsements make a product look popular",
  summary:
    "A deceptive pattern that shows fake reviews, testimonials or activity messages to make users believe a product is more popular and credible than it really is (deceptive.design). It preys on the social proof bias of following what others do — following saves you the effort of carefully evaluating things yourself. FTC Appendix A lists, under 'Endorsements (aka Social Proof)', 'False Activity Messages' (falsely claiming others' activity on the site or interest in a product) and 'Deceptive Consumer Testimonials' (using fake customer testimonials, or failing to disclose material facts such as being paid, having a connection to the company, or the experience not being typical).",
  usage: [
    "An example from FTC Appendix A: \"24 other people are viewing this listing\" (False Activity Messages). The same group also includes 'Deceptive Celebrity Endorsements', which fake celebrity endorsements or fail to disclose payment.",
    "An example from deceptive.design: the store plugin 'Sales Pop' put activity messages on screen such as \"9 customers have bought item x together with item y\" and \"Alycia in San Francisco just bought item x 4 minutes ago\", and its documentation explained a setting that generates random locations and a random \"time ago\".",
    "Reference names on deceptive.design: Activity Message, Testimonials (Mathur et al., 2019).",
    "The line with persuasion (NN/g): if an indicator that your contacts use it, or a review, is real, it is persuasion. Booking.com lifting only good reviews to the top and making bad ones visible only after pressing 'More' shows that even real reviews can become mild deception.",
    "Honest alternative: count activity and purchases from real order records and state the time window. Make low-star reviews reachable the same way, and disclose paid reviews as such — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "A deceptive pattern is the whole category of tricking designs; fake social proof is the type that fakes others' purchases and endorsements." },
    { slug: "social-proof", diff: "Social proof is the tendency to choose by following others' choices. Fake social proof is a deceptive pattern that targets that tendency with faked activity messages and reviews (deceptive.design, FTC Endorsements)." },
    { slug: "testimonials", diff: "A testimonials section is a screen section that shows real customers' words. Inventing testimonials or hiding that they were paid makes them what the FTC calls Deceptive Consumer Testimonials." },
    { slug: "star-rating", diff: "A star rating is UI for giving or showing a score. NN/g treats hiding bad reviews so they are hard to find as \"some mild deception\" (the Booking.com example) — the star rating UI itself is not a deceptive pattern." },
    { slug: "fake-scarcity", diff: "Fake scarcity fakes stock or demand to rush you; fake social proof fakes others' activity to win your trust. The FTC lists a claim that 24 people are viewing as an activity message and a claim that 20 people have it in their carts as high demand." },
  ],
  wrong: [
    { text: "Keep popping up random 'Someone bought this 3 minutes ago' messages", why: "This is exactly the Sales Pop example deceptive.design cites — an activity message made up at random." },
    { text: "Show three real customer testimonials with their names", slug: "testimonials", why: "This is a testimonials section showing real reviews. If you don't fake them or hide payment, it is not fake social proof." },
  ],
  anatomy: {
    markup: ["Next to purchase and review counts, briefly state the time window and source (order records, verified-purchase reviews) — this dictionary's note."],
    aria: ["Don't have activity messages that float up on screen read out repeatedly through aria-live — this dictionary's note."],
    keyboard: ["The review star filter must be reachable with Tab and change with Enter or Space — this dictionary's note."],
  },
};

export default term;
