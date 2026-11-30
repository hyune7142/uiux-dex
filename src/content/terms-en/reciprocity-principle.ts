import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "reciprocity-principle",
  tagline: "Receive something first and you want to give back",
  summary:
    "The tendency, in many social situations, to return what you've received from others (NN/g). IxDF describes it as \"a norm that states people are obliged to give back to others in the form of a behavior, gift or service they have received first.\" It's the first of the six principles of influence Robert Cialdini set out in his book Influence — reciprocity, social proof, liking, scarcity, authority, and commitment and consistency (NN/g, IxDF).",
  usage: [
    "In UI (NN/g): give first, before asking for anything. Free content is the digital version of an offline free sample. Rather than collecting contact details before handing over a report, it's better to let people read a page introducing the report first and then fill in the form if they want.",
    "Research (Gamberini et al., 2007, described by NN/g): comparing a 'reward' condition, where people filled in a form first and then got the material, with a 'reciprocity' condition, where they saw the material first and then filled in the form, people entered more information in the form in the reciprocity condition, but were more likely to submit the form in the reward condition. NN/g writes that if you want a long-lasting relationship, show at least part of it first.",
    "In apps (NN/g): don't demand a login wall, a long tutorial, or location and notification permissions before people have even tried the app. Ask for permissions at the moment they're needed — like an app that asks for microphone permission when the voice button is pressed.",
    "Ethics (IxDF): reciprocity has to be genuine — users notice attempts to manipulate them, and trust collapses. Don't stir up a sense of obligation with excessive requests, and don't exploit personal information. The Decision Lab also writes that reciprocity can be used as a way to make others feel guilty to get what you want.",
  ],
  confusables: [
    { slug: "guest-checkout", diff: "Guest checkout is a checkout flow that lets people order without signing up and pushes sign-up to after the order; the reciprocity principle says to give value first and ask afterward. NN/g gives demanding things before people have tried anything, like a login wall, as an example of going against the reciprocity principle." },
    { slug: "permission-priming", diff: "Permission priming is a screen that explains the reason before the system permission dialog; the reciprocity principle says to give value first and then ask. NN/g writes not to ask for notification or location permission before people have even tried the app, but at the moment it's needed." },
  ],
  wrong: [
    { text: "Ask for notification permission as soon as the app opens", slug: "permission-priming", why: "NN/g gives asking for permission before people have seen any value as an example of going against the reciprocity principle. Ask for permission at the moment it's needed, along with the reason." },
    { text: "Give a small gift and make them feel bad if they don't buy", why: "That's using reciprocity to guilt people — IxDF writes that reciprocity that isn't genuine destroys trust." },
  ],
  anatomy: {
    markup: ["It's a persuasion principle, not a UI component. On screen it shows up as free content and trials, showing a summary first, and sign-up and permission requests pushed to later."],
    aria: ["Give the summary shown first a heading structure (h2, h3) too, so screen reader users can skim it."],
    keyboard: ["Match the visual order and the focus order so Tab flows naturally into the form after the summary."],
  },
};

export default term;
