import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "loss-aversion",
  tagline: "For the same amount, the pain of losing outweighs the joy of gaining",
  summary: "The tendency to feel a loss more strongly than a gain of the same size, tilting judgment toward avoiding losses. It was set out in Kahneman and Tversky's prospect theory (1979, Econometrica), and a later study (Tversky & Kahneman, 1992) estimated that losses carry about 2.25 times the weight of equal gains.",
  usage: [
    "How it's measured: to accept a bet with a 50–50 chance of losing $10 or winning $X (the amounts are this dictionary's example), people usually say X must be much larger than $10 (around $20) — this is where the estimate of a loss coefficient of about 2 comes from (Tversky & Kahneman, 1992). Nielsen Norman Group also sums it up as \"losses loom larger than gains\".",
    "On screen, ease what users worry about losing — 'Cancel anytime', 'Refunds within 30 days', a confirmation before leaving when there's unsaved text, and an undo button.",
    "Ethical caution: holding on to users by scaring them with loss — 'If you don't act now, the offer disappears', or 'Are you sure you want to lose all your history?' on a cancellation screen — is deceptive design. The size of the effect also varies by situation, with counterarguments that it's weak for small amounts (Gal & Rucker, 2018).",
  ],
  confusables: [
    { slug: "framing-effect", diff: "The framing effect is when choices change depending on whether the same fact is framed as a gain or a loss; loss aversion is the underlying feeling that 'losses weigh more'. Loss aversion is why loss frames work more strongly." },
    { slug: "scarcity-effect", diff: "The scarcity effect is valuing what's rare or about to disappear more; loss aversion is feeling the pain of losing what you have or could have gained more strongly. 'Ending soon' touches both." },
    { slug: "endowment-effect", diff: "The endowment effect is valuing things you own more highly; loss aversion is feeling the pain of losing more than the joy of gaining. The endowment effect is often explained by loss aversion, but there are other explanations too (The Decision Lab)." },
    { slug: "negativity-bias", diff: "Negativity bias is the tendency to pay more attention to, and give more weight to, bad experiences and information in general; loss aversion is the choice bias of feeling losses more strongly when weighing losses against gains. Both NN/g and The Decision Lab explain the two together." },
    { slug: "confirmshaming", diff: "Confirmshaming is a dark pattern that uses decline wording to trigger guilt or shame. The FTC's example of framing a decline as a loss, like 'I don't want to save money', and the EDPB's example of stressing only 'you'll lose everything' when deleting an account touch loss aversion — linking the two is this dictionary's note." },
  ],
  wrong: [
    { text: "Warn in large type that they'll lose everything if they cancel", why: "It becomes deceptive design (hard to cancel) that holds on to users by scaring them with loss." },
    { text: "Say '90% success' instead of '10% failure'", slug: "framing-effect", why: "That's a framing request, changing the frame in which the same fact is told." },
  ],
  anatomy: {
    markup: [
      "It's a judgment principle, not a UI component. On screen it appears as reassurance copy (refund and cancellation terms), undo buttons, confirmations before leaving, and loss or gain wording.",
      "For actions that can be undone, offering undo instead of a confirmation dialog lets people move quickly without worrying about losing anything.",
    ],
    aria: [
      "Link reassurance copy to the payment button with aria-describedby so screen reader users hear it before pressing too.",
      "Don't signal warnings with red alone (WCAG 1.4.1), and make time-pressure copy (countdowns) meet the timing adjustable criterion (WCAG 2.2.1).",
    ],
    keyboard: ["There is no keyboard interaction. Make undo reachable by keyboard too (with Tab for a button inside a snackbar), and give enough time before it disappears."],
  },
};

export default term;
