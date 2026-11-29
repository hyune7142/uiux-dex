import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "dark-pattern",
  tagline: "Design that deceives or pushes users in ways that benefit the company",
  summary:
    "Design that gets users to take an action that benefits the company (and not the user) by deceiving, misdirecting, shaming or obstructing them (NN/g). The FTC staff report (2022) defines dark patterns as \"design practices that trick or manipulate users\" into making choices they would not otherwise have made. Harry Brignull coined the term 'dark patterns' in 2010 (NN/g), and the site he created (formerly darkpatterns.org) now calls them 'deceptive pattern' at deceptive.design. This category collects designs to recognize and avoid, not techniques to copy.",
  table: {
    head: ["Entry in this dictionary", "deceptive.design", "FTC Appendix A (type)", "EDPB Guidelines 03/2022", "Korea E-Commerce Act Art. 21-2(1)"],
    rows: [
      ["Hard to cancel", "Hard to cancel (aka Roach Motel)", "Roadblocks to Cancellation (Obstruction)", "—", "Item 4"],
      ["Visual interference", "Visual interference (related names: Misdirection, False hierarchy)", "Misdirection · False Hierarchy or Pressured Upselling (Interface Interference)", "Hidden in plain sight", "Item 3"],
      ["Nagging", "Nagging", "Nagging (Coerced Action)", "Continuous prompting — footnote: closely related to 'Nagging'", "Item 5"],
      ["Preselection", "Preselection", "Preselection (Asymmetric Choice)", "Deceptive snugness", "Item 2"],
      ["Hidden costs", "Hidden costs (related name: Drip pricing)", "Hidden Costs · Drip Pricing (Sneaking or Information Hiding)", "—", "Item 1"],
      ["Hidden subscription", "Hidden subscription (related name: Forced continuity)", "Hidden Subscription or Forced Continuity (Sneaking or Information Hiding)", "—", "—"],
      ["Sneak into basket", "Sneaking (related name: Sneak into basket)", "Sneak-into-Basket (Sneaking or Information Hiding)", "—", "—"],
      ["Confirmshaming", "Confirmshaming (related name: Toying with emotion)", "Confirm Shaming (Asymmetric Choice)", "Emotional Steering — footnote: closely related to 'Toying with Emotions'", "—"],
      ["Trick wording", "Trick wording (related name: Trick questions)", "Trick Questions (Asymmetric Choice)", "Ambiguous wording or information — vague wording in privacy notices (a close type)", "—"],
      ["Forced action", "Forced action (related names: Forced registration, etc.)", "Forced Registration or Enrollment (Coerced Action)", "—", "—"],
      ["Fake urgency", "Fake urgency (related names: Countdown timer, limited time message)", "Baseless Countdown Timer · False Limited Time Message (Urgency)", "—", "—"],
      ["Fake scarcity", "Fake scarcity (related names: Low stock message, high demand message)", "False Low Stock Message · False High Demand Message (Scarcity)", "—", "—"],
      ["Fake social proof", "Fake social proof (related names: Activity message, testimonials)", "False Activity Messages · Deceptive Consumer Testimonials (Endorsements)", "—", "—"],
      ["Disguised ads", "Disguised ads", "Disguised Ads (Interface Interference)", "—", "—"],
      ["Comparison prevention", "Comparison prevention (related name: Price comparison prevention)", "Price Comparison Prevention (Obstruction)", "—", "—"],
      ["Sludge", "— (NN/g · The Decision Lab: friction, the opposite of a nudge)", "—", "—", "—"],
    ],
  },
  usage: [
    "The table maps names: items on the same row are similar types that each source names differently, and the law column only points to the item that covers the practice. This dictionary does not judge whether a screen matches the statute or is unlawful — it is not legal advice (deceptive.design carries the same disclaimer).",
    "Why they are common (NN/g): they are very effective at raising conversion, so they spread widely across the web. NN/g cites a culture of chasing conversion alone through A/B testing, and the copying of other designs that spread even deceptive patterns as if they were 'standard'. A 2019 Princeton and University of Chicago study found dark patterns on more than 10% of about 11,000 popular shopping sites, and a study from the University of Zurich the same year found them in 95% of 240 popular free apps on Google Play (cited by NN/g).",
    "Harms (NN/g): users lose money, privacy and legal control. They work better on vulnerable users, such as people under time pressure or with low literacy or digital literacy. Mild dark patterns rarely show up even in user testing (Luguri & Strahilevitz, cited by NN/g).",
    "The line with persuasion (NN/g): social proof and scarcity are persuasion when the content is real — if the number of rooms left and the reviews are real, it is persuasion; if they are fabricated or bad reviews are hidden so they are hard to find, it is deception.",
    "Questions to check (selected from NN/g): Do users end up spending more money or data than they intended? Are the options presented in a way that is easy to misunderstand? Can users act on the choice they want right away, without needless steps? Could declining make them feel ashamed, anxious or guilty?",
    "Korean law (current text, in force from 2026-07-21): Article 21-2(1) of Korea's Act on the Consumer Protection in Electronic Commerce lists practices that e-commerce businesses and mail-order businesses operating an online interface (software that mediates between consumers and businesses, such as websites and mobile apps) must not engage in: Item 1 (showing only part of the total price on the first screen), Item 2 (presetting an intent to purchase another transaction), Item 3 (a visually conspicuous difference between options), Item 4 (obstructing cancellation, withdrawal or termination) and Item 5 (repeatedly asking, through pop-ups and the like, to change a choice already made). The provisos and sub-items of each item are given as written in the corresponding entries.",
  ],
  confusables: [
    { slug: "hard-to-cancel", diff: "Hard to cancel is one type of dark pattern — making sign-up easy and cancellation hard." },
    { slug: "visual-interference", diff: "Visual interference is one type of dark pattern — using size, color or position to hide information or draw the eye to one option." },
    { slug: "nagging", diff: "Nagging is one type of dark pattern — interrupting again and again with the same request even after the user declines." },
    { slug: "preselection", diff: "Preselection is one type of dark pattern — selecting the option that benefits the company in advance." },
    { slug: "hidden-costs", diff: "Hidden costs is one type of dark pattern — drawing users in with a low price and adding fees just before payment." },
    { slug: "hidden-subscription", diff: "Hidden subscription is one type of dark pattern — signing users up for recurring payments without telling them clearly." },
    { slug: "sneak-into-basket", diff: "Sneak into basket is one type of dark pattern — putting products the user did not choose into the cart." },
    { slug: "confirmshaming", diff: "Confirmshaming is one type of dark pattern — using the decline wording to provoke guilt or shame." },
    { slug: "scarcity-effect", diff: "The scarcity effect is the tendency to value rare things more. NN/g draws the line: if the number of rooms left is real, it is persuasion; if fabricated, deception — the tendency itself is not a dark pattern." },
    { slug: "social-proof", diff: "Social proof is the tendency to follow other people's choices. NN/g draws the line: if signs that people you know use it and the reviews are real, it is persuasion; if they are fabricated or bad reviews are hidden, it is deception." },
    { slug: "trick-wording", diff: "Trick wording is one type of dark pattern — using double negatives or vague language so users choose the opposite of what they mean." },
    { slug: "forced-action", diff: "Forced action is one type of dark pattern — requiring something else, such as signing up or giving information, in exchange for what the user wants." },
    { slug: "fake-urgency", diff: "Fake urgency is one type of dark pattern — rushing users with a deadline that does not exist, such as a timer that restarts." },
    { slug: "fake-scarcity", diff: "Fake scarcity is one type of dark pattern — rushing users by faking low stock or high demand." },
    { slug: "fake-social-proof", diff: "Fake social proof is one type of dark pattern — fabricating other people's purchase activity or reviews to win trust." },
    { slug: "disguised-ads", diff: "Disguised ads is one type of dark pattern — dressing ads up as buttons, articles or neutral rankings." },
    { slug: "comparison-prevention", diff: "Comparison prevention is one type of dark pattern — mixing units and bundles or hiding information to make comparison hard." },
    { slug: "sludge", diff: "Sludge is a behavioral-science term for friction that makes a beneficial choice harder (the opposite of a nudge). NN/g writes that some dark patterns are sludges — but dark patterns also include deception and emotional manipulation, not just friction." },
  ],
  wrong: [
    { text: "Add some dark patterns to boost conversion", why: "NN/g writes that dark patterns are common because they are effective, but they are unethical and legally problematic. Persuasion that makes real information easy to see is different from deception that hides, fabricates and obstructs." },
    { text: "Add a 'Only 2 rooms left' message", slug: "scarcity-effect", why: "If it is the actual number left, it is persuasion that uses the scarcity effect (NN/g). It becomes a dark pattern when the number is fabricated." },
  ],
  anatomy: {
    markup: ["It is not a UI component but a group of designs to avoid. On screen it shows up as a hidden cancel button, a pre-checked box, a fee added just before payment, shaming decline wording, or a request dialog that keeps reappearing after you decline."],
    aria: ["Give every option the same role (button, checkbox) and a name that says exactly what happens when it is pressed. Do not demote only the decline option to text with no role — this dictionary's note."],
    keyboard: ["User-side choices such as declining, cancelling or removing must be reachable with Tab and pressable with Enter or Space just like the accept side — this dictionary's note."],
  },
  sourceTitles: {
    "https://www.ftc.gov/reports/bringing-dark-patterns-light": "FTC — Bringing Dark Patterns to Light (report page, September 2022)",
    "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982": "Korean National Law Information Center — Act on the Consumer Protection in Electronic Commerce, Article 21-2",
  },
};

export default term;
