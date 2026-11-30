import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "selective-attention",
  tagline: "We see only what relates to our goal and filter out the rest",
  summary:
    "The process of focusing attention on only some of the stimuli around us — usually those related to our goals (Laws of UX, NN/g). NN/g writes that this is why users fail to see things that are plainly on the screen — whatever is outside the focus of interest gets passed over. The theory took shape in the mid-20th century: Cherry's (1953) research on the cocktail party effect, Broadbent's (1958) filter theory, Treisman's (1960) attenuation model, and Deutsch & Deutsch's (1963) late selection theory (Laws of UX).",
  usage: [
    "An example from NN/g usability testing: a user looking for 'the year it expanded to the UK' in a company history popup didn't see the '2000' in large type at the top left, and found it only after reading the body text to the end. The fix is to place related information close together — put the answer within where the user will be looking. Information gathered in one place is also better for low-vision users who use screen magnifiers (NN/g).",
    "People filter out information unrelated to the task at hand. So designers should guide attention, avoid overwhelming or distracting, and help people find the information and actions they need (Laws of UX). Attending to every stimulus would leave us unable to do anything, so filtering is close to a survival instinct (NN/g).",
    "The people who made it know what's important, so their eyes go there, but users don't (NN/g). This dictionary's note: that's why misses show up in usability testing rather than in the makers' own review.",
    "Banner blindness and change blindness are typical examples of selective attention (Laws of UX).",
  ],
  confusables: [
    { slug: "banner-blindness", diff: "Banner blindness is the specific phenomenon of skipping things that look like ads, while selective attention is the general process of picking out only what relates to the goal. Banner blindness is one example of selective attention (NN/g, Laws of UX)." },
    { slug: "change-blindness", diff: "Change blindness is the phenomenon of missing changes that happen outside attention, while selective attention is the process of where attention goes itself. Laws of UX gives change blindness as an example of selective attention." },
    { slug: "inattentional-blindness", diff: "Inattentional blindness is the result of failing to see something unexpected because attention is directed elsewhere, while selective attention is the 'picking what to see' process behind it. This dictionary's note: the more you pick, the more you also miss." },
    { slug: "von-restorff-effect", diff: "The Von Restorff effect is the phenomenon that the one thing different among many is remembered, while selective attention is the process of seeing only what fits the goal. Laws of UX groups the two as related concepts." },
  ],
  wrong: [
    { text: "It's important, so write it really big in the corner", why: "Even if it's big, it's missed if it's outside where the user is looking — in the NN/g example, the large year was passed over. Put the answer within the flow of the user's gaze." },
    { text: "Decorate the notice so it stands out like an ad banner", slug: "banner-blindness", why: "If it looks like an ad, it actually gets skipped (banner blindness)." },
  ],
  anatomy: {
    markup: ["It's a principle of attention, not a UI component. On screen it appears as placing related information close together, putting the answer within the goal's flow, and reducing distracting elements."],
    aria: ["If you change the visible position, change the reading order too — put the information that answers the question right after the heading in DOM order (WCAG 1.3.2 Meaningful Sequence)."],
    keyboard: ["There is no keyboard interaction."],
  },
};

export default term;
