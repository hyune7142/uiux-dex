import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "choice-overload",
  tagline: "With too many options, people don't choose at all or are less satisfied",
  summary:
    "The phenomenon in which, with too many options, people put off or give up deciding, and are less satisfied even when they do choose. Iyengar and Lepper's (2000) jam experiment is well known. But the effect doesn't always appear — a meta-analysis pooling 50 experiments (Scheibehenne et al., 2010) reported that the average effect was close to zero and varied widely from study to study.",
  usage: [
    "The original experiment: when 24 kinds of jam were set out at a grocery store tasting booth, 60% of passers-by stopped but only 3% of those who stopped bought any; with 6 kinds, 40% stopped and 30% bought (Iyengar & Lepper, 2000).",
    "When it tends to appear: when the options are hard to compare with each other, when the chooser isn't sure what they want, and when they have to decide quickly. For people who know clearly what they want, more options are better — narrowing the range with filters, sorting and recommendations is safer than 'reducing the options' (Nielsen Norman Group).",
    "Fixed numbers like 'no more than 7 options' have no basis. Show one recommendation clearly, and help with the rest through comparison tables and filters.",
  ],
  confusables: [
    { slug: "hicks-law", diff: "Hick's law says the 'time' to choose grows logarithmically as options increase; choice overload is the 'outcome' of not choosing or being less satisfied because there are too many options." },
    { slug: "millers-law", diff: "Miller's law is the limit on how much you can hold in your head; choice overload is the phenomenon of a decision becoming hard because there are too many options in front of you." },
    { slug: "satisficing", diff: "Satisficing is a way of deciding by choosing the first 'good enough' option that meets your conditions without comparing them all; choice overload is putting off a decision or being less satisfied because there are too many options. Sorting and filtering help with both — this dictionary's note." },
  ],
  wrong: [
    { text: "If I cut the options, will choosing take less time?", slug: "hicks-law", why: "Choosing time is Hick's law. Choice overload deals with the outcome of giving up the decision or being less satisfied." },
    { text: "Keep only 6 products, no matter what", why: "It's actually inconvenient for people who know clearly what they want. Narrowing with filters and recommendations is better." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a decision-making phenomenon. On screen it shows up as the number of options, grouping (category tabs, filters), recommendation tags and comparison tables (<table>).",
      "Build it as a flow that narrows the range in steps (choose a purpose → compare 2–3).",
    ],
    aria: [
      "When filtering changes the results, announce the count, such as '3 plans', with role=\"status\".",
      "Connect the comparison table's header cells with <th scope>, and make the recommendation tag readable as text.",
    ],
    keyboard: ["There is no keyboard interaction of its own. Make filter chips and tabs changeable by keyboard, and provide a way to skip straight to the results."],
  },
};

export default term;
