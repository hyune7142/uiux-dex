import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "sludge",
  tagline: "The opposite of a nudge — piling friction onto beneficial choices",
  summary:
    "A behavioral science term for friction and barriers that make it hard for people to make the choice they want (the one good for them) (The Decision Lab). It is the opposite of a nudge, which makes good choices easier (NN/g, The Decision Lab). Thaler and Sunstein define it as \"any aspect of choice architecture consisting of friction that makes it harder for people to obtain an outcome that will make them better off (by their own lights)\" (quoted by NN/g). NN/g writes \"Some deceptive patterns are sludges\" — but dark patterns also include deception and emotional manipulation besides friction, and friction isn't always bad (The Decision Lab).",
  usage: [
    "NN/g's example: a cookie consent dialog where rejecting targeting or marketing cookies means clicking through many screens. The Decision Lab's example: a subscription where signing up ends with entering your details and choosing a payment method, but cancelling means making a tedious phone call, explaining why, and listening to retention pitches — it writes that this hassle is intentional design, not a mistake.",
    "Origin of the term (The Decision Lab): ten years after Nudge, Thaler called activities that were \"essentially nudging for evil\" sludge in an article titled 'Nudge, not sludge', and Sunstein covered the burden of administrative procedures in his 2021 book Sludge. Thaler wrote that sludge takes two forms: discouraging beneficial behavior, such as claiming a rebate or tax credit, or encouraging self-defeating behavior, such as investing in a deal that's too good to be true.",
    "Friction isn't always bad (The Decision Lab): deliberate friction, like privacy protection steps, can make people think twice about what they're giving away. So sludge is used both in the sense of an 'evil nudge' and in the sense of a process, good or bad, that makes a decision more effortful.",
    "NN/g (2024) quotes Thaler (2021) — \"It might be more productive to shift from creating nudges to reducing sludge\" — and writes that simplifying decision flows can increase satisfaction and return visits and reduce customer inquiries and refunds. The Decision Lab introduces the 'sludge audit' for finding sludge.",
    "Honest alternative: make the number of steps on the side the user wants (rejecting, cancelling, claiming a refund) the same as on the opposite side (allowing, signing up, buying). If you add friction deliberately, do it only where it protects the user (irreversible deletion, etc.) — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark patterns are designs that deceive or push people to the company's benefit, while sludge is friction piled onto beneficial choices. NN/g writes that some dark patterns are sludge but dark patterns also include deception and emotional manipulation, and The Decision Lab gives making cancellation hard or hiding the reject button as examples of sludge that has become a dark pattern." },
    { slug: "hard-to-cancel", diff: "Hard to cancel is a dark pattern that makes signing up easy and cancelling hard. The Decision Lab gives a tedious cancellation call as an example of sludge — hard to cancel is the case where sludge piles up on cancellation." },
    { slug: "default-effect", diff: "The default effect is the tendency to leave defaults as they are, and The Decision Lab gives making the desired choice the default as an example of choice architecture — it's on the nudge side, making choices easier (this dictionary's note). Sludge is the opposite, adding friction to the side people want." },
  ],
  wrong: [
    { text: "Make rejecting cookies go through three settings screens", why: "That's exactly NN/g's example of sludge: 'a cookie consent dialog where rejecting takes many screens'." },
    { text: "Turn notifications on by default", slug: "default-effect", why: "That's the default effect, steering choices with a default (the nudge side). Whether it's the beneficial side has to be weighed separately, and it points the opposite way from sludge, which piles on friction." },
  ],
  anatomy: {
    markup: ["It's a property of a flow, not a UI component. On screen it shows up as more steps than the opposite side, hidden menus, or demands for other channels like phone or mail — this dictionary's note."],
    aria: ["Give the button for the side the user wants the same role (button) and a name that states its result — this dictionary's note."],
    keyboard: ["Compare the number of keystrokes to reach the side the user wants with the opposite side. For keyboard users, every step is greater friction — this dictionary's note."],
  },
};

export default term;
