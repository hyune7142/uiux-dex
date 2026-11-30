import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "ikea-effect",
  tagline: "What you made yourself seems more valuable",
  summary:
    "A cognitive bias where people value products more highly when they've made or assembled them, even partly, themselves (IxDF). It's named after the Swedish furniture company IKEA. It was named by Michael I. Norton, Daniel Mochon & Dan Ariely — the IxDF text gives it as a 2011 study (Harvard Business School), and the journal paper is \"The IKEA effect: When labor leads to love\" (Journal of Consumer Psychology), 2012 (IxDF references, The Decision Lab).",
  usage: [
    "The original experiments (The Decision Lab): when participants made origami, LEGO sets and IKEA boxes, they valued what they had made themselves more highly than pre-assembled ones. Some even considered their origami as valuable as an expert's work. But when they couldn't finish the box, or the LEGO they built was taken apart, the effect disappeared — they have to see it through to the end.",
    "In UX (IxDF): involving users in making and customizing — customizing an app's screens, building a profile — creates a sense of accomplishment and attachment. Little effort, a big sense of contribution — provide editable templates and sample data. If there's too much to customize or the work is too hard, satisfaction actually drops (The Decision Lab).",
    "Risks (IxDF): attachment leads people to downplay flaws, to assume others will like it as much as its maker does, and to resist change — e.g. the backlash when profiles users had put a lot of work into changed to Facebook Timeline in 2012.",
  ],
  confusables: [
    { slug: "endowment-effect", diff: "The endowment effect is valuing something more just because you have it; the IKEA effect needs the effort of making it yourself. The Decision Lab treats the IKEA effect as a branch of the endowment effect, while noting that the effect can disappear if people are made to take apart what they built." },
  ],
  wrong: [
    { text: "Make users set up everything themselves from the start", why: "If there's too much to customize or it's too hard, people don't finish and the effect disappears (The Decision Lab)." },
    { text: "Make them cherish it more because it's already theirs", slug: "endowment-effect", why: "That's the endowment effect, valuing something just because you feel you own it. The IKEA effect needs the effort of making it yourself." },
  ],
  anatomy: {
    markup: ["It's a judgment phenomenon, not a UI component. On screen it shows up as customizing and making features (changing themes and layouts, starting from a template, customizing a profile)."],
    aria: ["Make color and shape pickers read their names, like a radio group, and announce the chosen result in text as well."],
    keyboard: ["For customization that rearranges things by dragging, provide a non-dragging alternative such as move up and move down buttons (WCAG 2.5.7)."],
  },
};

export default term;
