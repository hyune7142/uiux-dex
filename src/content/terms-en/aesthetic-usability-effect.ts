import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "aesthetic-usability-effect",
  tagline: "People feel a good-looking screen is easier to use",
  summary:
    "The phenomenon in which people feel a polished, good-looking screen is easier to use, regardless of its actual usability. When Kurosu and Kashimura of Hitachi Design Center (Kurosu & Kashimura, 1995, CHI) had 252 people rate 26 ATM screen layouts, apparent usability was fairly strongly linked to beauty ratings (correlation 0.589) and had almost no correlation with actual usability factors such as operation order and grouping (familiarity alone was an exception, at 0.73). Tractinsky (Tractinsky, 1997) got the same result in a different culture.",
  usage: [
    "A polished appearance raises first impressions and trust, and makes people tolerant of minor inconveniences (Nielsen Norman Group).",
    "So it masks problems in usability testing — even if participants say 'I like it because it's pretty', look at their behavior: whether they actually finished the task and where they got lost.",
    "Limits of the original study: participants rated the ATMs only by appearance, without actually using them. Results may differ with actual use — beauty doesn't make up for being hard to use.",
  ],
  confusables: [
    { slug: "jakobs-law", diff: "Jakob's law is that following familiar conventions lets people actually use something right away, while the aesthetic–usability effect is that people 'feel' something is easy to use when it looks good. In the original experiment, too, familiarity raised apparent usability as much as beauty did." },
    { slug: "von-restorff-effect", diff: "The Von Restorff effect is making one thing different so it stays in the eye and memory, while the aesthetic–usability effect is the polish of the whole screen raising its rating." },
    { slug: "peak-end-rule", diff: "The peak–end rule is that the peak and the end of an experience govern the overall rating, while the aesthetic–usability effect is appearance governing the usability rating." },
    { slug: "occams-razor", diff: "Occam's razor is the design principle of removing unnecessary assumptions and elements, while the aesthetic–usability effect is the phenomenon of feeling a good-looking screen is easier to use — this dictionary's note." },
    { slug: "halo-effect", diff: "The halo effect is the broader phenomenon in which one trait spreads to judgments of all other traits, and the aesthetic–usability effect is the 'looks good → seems easy to use' part of it. NN/g explains the high satisfaction with good-looking sites as the halo effect." },
    { slug: "usability-heuristics", diff: "Nielsen's heuristic #8, 'Aesthetic and minimalist design', is a design principle telling you to remove irrelevant information, while the aesthetic–usability effect is the phenomenon of perceiving something as easy to use when it looks good — the names are similar but the concepts differ (this dictionary's note)." },
  ],
  wrong: [
    { text: "Lay it out like other sites", slug: "jakobs-law", why: "That's a Jakob's law request to follow familiar conventions. It's different from polishing the appearance." },
    { text: "If we make it pretty, we don't need usability testing", why: "Beauty only gives the feeling that it's easy to use and masks real problems. You have to check through behavior." },
  ],
  anatomy: {
    markup: [
      "It's not a UI component but a perception principle. On screen it shows up as alignment (grids), consistent spacing steps, type size steps, a limited number of colors, and unified corners and shadows.",
      "Even for screens with the same structure, comparing two versions, 'tidy / sloppy', that change only spacing and alignment reveals the effect.",
    ],
    aria: [
      "Don't lower contrast for beauty — light gray text must keep 4.5:1 (WCAG 1.4.3).",
      "Hide decorative images with alt=\"\", and make decorative motion follow the reduce motion setting.",
    ],
    keyboard: ["There is no keyboard interaction. Don't remove the focus ring to look clean (no outline: none) — refine how it looks with :focus-visible."],
  },
};

export default term;
