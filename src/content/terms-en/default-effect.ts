import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "default-effect",
  tagline: "Most people leave the default as it is",
  summary:
    "The phenomenon in which most people don't change a preset value (the default) and leave it as it is, so the default effectively becomes the outcome. Johnson & Goldstein's (2003, Science) organ donation study is the classic example: consent rates differed sharply between countries where you must sign up to donate (opt-in) and countries where you must actively refuse (opt-out).",
  usage: [
    "From the original paper: consent to donate was about 12% in opt-in Germany and 99.98% in neighboring opt-out Austria. In the same study's online experiment, too, donation choices were markedly lower only in the condition whose default was 'don't donate' (Johnson & Goldstein, 2003). Whether actual donation numbers differ by as much, however, is mixed in later research.",
    "On screen, make the safe value most people would want the default — privacy settings on the protective side, the shipping address from last time, only the notifications that are really needed (Nielsen Norman Group).",
    "Ethical caution: pre-checking consent for marketing messages, paid add-ons or sharing personal data is a deceptive design (dark pattern) and also runs against regulations in many countries (e.g. the consent requirements of the EU GDPR). Only make the option that benefits the user the default.",
  ],
  confusables: [
    { slug: "anchoring", diff: "The anchoring effect is when the first number you see pulls your estimate, while the default effect is leaving a preset value unchanged. A default number in an input field works as both." },
    { slug: "checkbox", diff: "A checkbox is an input UI you turn on and off, and the default effect is the principle that whether that checkbox starts out checked determines the outcome." },
    { slug: "teslers-law", diff: "Tesler's law is the principle of who — the system or the user — bears complexity that can't be reduced, while the default effect is the tendency to leave defaults as they are. A sensible default is a way for the system to take on one decision for the user — this dictionary's note." },
    { slug: "preselection", diff: "Preselection is a dark pattern that uses the default effect to the company's benefit — pre-checking boxes for marketing messages, add-on products or tracking cookies (FTC). deceptive.design and the EDPB (Deceptive snugness) both write that it exploits the default effect." },
    { slug: "sludge", diff: "Sludge is the opposite of a nudge — adding friction to the choice people want (NN/g, The Decision Lab). The Decision Lab gives making the desired choice the default as an example of choice architecture." },
  ],
  wrong: [
    { text: "If we pre-check marketing consent, the consent rate will go up", why: "Pre-checked consent is deceptive design and is hard to regard as valid consent under personal data regulations." },
    { text: "Put a high number in the price field first", slug: "anchoring", why: "That's an anchoring request, pulling the estimate with the first number seen." },
  ],
  anatomy: {
    markup: [
      "It's a judgment phenomenon, not a UI component. On screen it shows up as an input's initial value (checked, selected, value), a preselected option, or a setting's initial state.",
      "Defaults show directly in the markup, as in <input type=\"checkbox\" checked>, so decide one by one whether each should be on by default.",
    ],
    aria: [
      "A setting that's on by default is also read as 'checked' by screen readers — write clear labels so people can tell what is on just by hearing the name.",
      "Tie only one consent to each box. Don't hide several consents in one checkbox.",
    ],
    keyboard: ["No keyboard interaction. Tab must reach fields that change a default, and Space must change them — a default made hard to change is a deception."],
  },
  sourceTitles: {
    "https://webtransparency.cs.princeton.edu/dark-patterns/": "Mathur et al. (2019) — Dark Patterns at Scale (Princeton)",
  },
};

export default term;
