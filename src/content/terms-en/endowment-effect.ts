import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "endowment-effect",
  tagline: "Once something is yours, it feels more valuable",
  summary:
    "The tendency to prefer what you already have over a similar thing you don't, so you put a higher price on what you'd give up than on what you'd get (IxDF). The name was given by economist Richard Thaler in 1980. The best-known experiment is the mug experiment by Kahneman, Knetsch & Thaler (1990) — students who were given mugs wanted almost twice what the would-be buyers were willing to pay, so hardly any trades took place (The Decision Lab).",
  usage: [
    "In UX: NN/g writes that because users value things more once they feel they're 'theirs', you can design for this to increase engagement and retention. IxDF's example: users who have tried a free trial feel as if they \"own\" the product, so they're more willing to pay a fair price to keep using it — provided, of course, that the product is actually useful. It also explains why it's hard to get people to switch from a product they're already happy with to another one.",
    "The debate over causes: it's often explained by loss aversion (feeling losses more heavily than gains) (IxDF, The Decision Lab), but The Decision Lab also presents research suggesting loss aversion isn't necessary — the 'reference price' explanation, about avoiding an unfavorable trade (Weaver & Frederick, 2012), and research showing psychological ownership alone is enough to create it.",
    "Ethics: The Decision Lab writes that free trials create a sense of \"virtual ownership\" that leads people to pay once the trial ends, and to keep subscriptions they no longer use. Announce the trial's end date and price in advance and make cancelling easy, so people stay because of real value rather than a sense of ownership — this dictionary's note.",
  ],
  confusables: [
    { slug: "loss-aversion", diff: "Loss aversion is feeling the pain of losing more strongly than the joy of gaining the same amount; the endowment effect is putting a higher value on things you own. The endowment effect is often explained as a form of loss aversion, but there are other explanations too (The Decision Lab)." },
    { slug: "ikea-effect", diff: "The IKEA effect is valuing things you made or assembled yourself more highly; the endowment effect is valuing things more just because you have them (or feel you do). The Decision Lab writes that the two are very similar, but the IKEA effect differs in that you have to make the thing yourself." },
  ],
  wrong: [
    { text: "Stress that everything they made gets deleted when the trial ends", slug: "loss-aversion", why: "That's loss-aversion wording that leads with what they'll lose. The endowment effect is the tendency to value what you have more highly." },
    { text: "Let them customize it themselves so they get attached", slug: "ikea-effect", why: "That's the IKEA effect, where the effort of making something yourself makes it feel valuable." },
  ],
  anatomy: {
    markup: ["It's a judgment phenomenon, not a UI component. On screen it shows up as free trials, 'mine' screens like 'My library' and 'My cart', and screens that show the history you've already built up."],
    aria: ["Announce the trial's end and the start of billing with the date and amount in text, not with color or icons alone."],
    keyboard: ["There is no keyboard interaction. Make the cancel button reachable with Tab and pressable with Enter, like any other button."],
  },
  sourceTitles: {
    "https://www.nngroup.com/videos/endowment-effect/": "Nielsen Norman Group — Endowment Effect in UX: Why Ownership Increases Engagement (video)",
  },
};

export default term;
