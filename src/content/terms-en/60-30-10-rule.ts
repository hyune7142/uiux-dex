import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "60-30-10-rule",
  tagline: "Split color 60 dominant, 30 secondary, 10 accent",
  summary:
    "A rule of thumb for painting screen area with 60% dominant color, 30% secondary color and 10% accent color. NN/g says \"colors should be used in 60%, 30%, and 10% of your design area. Use 60% for the dominant color, 30% for the secondary color, and 10% towards an accent color\", and that these proportions create balance and prevent a colorful, chaotic screen. Typically the dominant and secondary colors should be relatively neutral, and the accent color is reserved for what should stand out the most (e.g. the primary CTA). IxDF also writes \"60% of a given screen is in the primary color, 30% in the secondary, and 10% in an accent color\". USWDS treats the colors other than the neutral base colors (the primary, secondary and accent families) as roughly 60/30/10 — in which case the neutral text color may be the most common color on the site.",
  table: {
    head: ["Source", "60%", "30%", "10%"],
    rows: [
      ["NN/g", "Dominant color — typically relatively neutral", "Secondary color — typically relatively neutral", "Accent color — what should stand out the most, like the primary CTA"],
      ["IxDF", "Primary color", "Secondary color", "Accent color"],
      ["USWDS", "Primary family (proportion excluding neutral base colors)", "Secondary family", "Accent families (accent-warm, accent-cool)"],
    ],
  },
  usage: [
    "NN/g example: in the Apple News app, white and light gray are the dominant color, blue is the secondary color and pink is the accent color, and the pink is used only for the 'Play' and 'Try 1 Month Free' CTAs and important links such as 'Read Story'.",
    "Apply the proportions, then refine — NN/g: check whether your color choices draw the eye where you want (visual hierarchy). NN/g's own Apple News example is only 'roughly' 60-30-10. Treat it as a starting point, not an exact percentage — this dictionary's note.",
    "NN/g: even when the proportions are followed well, as with UberEats, a green logo on an orange background can vibrate and be hard to read — test legibility separately.",
  ],
  confusables: [
    { slug: "primary-color", diff: "In Material 3, primary is the role for the actions that need the \"most emphasis\". NN/g's 60% (the dominant color) is the opposite: a relatively neutral color spread widely like a background — the most emphasized part is the 10% (accent color)." },
    { slug: "color-harmony", diff: "Color harmony is about which colors to choose; the 60-30-10 rule is about how much of the screen to paint with them." },
    { slug: "accent-color", diff: "The accent color is the color that fills that 10% slot. However, accent color means different things in different sources (Apple's app accent color, Atlassian's meaningless colors), and this rule's meaning is just one of them." },
  ],
  wrong: [
    { text: "Use the primary color for 60%", slug: "primary-color", why: "If 'primary color' is understood the Material way (the color for the most emphasized actions), the accent takes over the screen. Say that the 60% is the dominant, background-like color." },
    { text: "Use the accent color all over", why: "The 10% is reserved only for what should stand out the most (NN/g). Using it in many places blurs what matters." },
  ],
  anatomy: {
    markup: ["This dictionary's note: 60 is body and section backgrounds, 30 is headers, cards and secondary surfaces, 10 is primary buttons, badges and important links — it is an area ratio, so judge by painted area, not by number of elements."],
    aria: ["Regardless of the proportions, check the contrast of text on each color separately (NN/g: test legibility and accessibility)."],
    keyboard: ["This is a color distribution rule, so keyboard behavior does not change."],
  },
};

export default term;
