import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "banner-blindness",
  tagline: "If it looks like an ad, people skip it — even when it's real content",
  summary:
    "Banner blindness describes \"people’s tendency to ignore page elements that they perceive (correctly or incorrectly) to be ads\" (NN/g). Laws of UX defines it as an example of selective attention: \"Banner Blindness is an example phenomenon of selection attention where visitors to a website consciously or unconsciously ignore banner-like information.\" NN/g writes that it first documented it in usability testing in 1997, then confirmed it again in a 2007 eyetracking study and in a new eyetracking study for its 2018 article, making it a strong phenomenon documented across three decades (the 1990s, 2000s and 2010s).",
  usage: [
    "There are three signals of 'ad': it looks like an ad, it is close to ads, or it sits where ads traditionally go (top of the page, right column) (NN/g, Laws of UX). If any of these apply, even real content gets skipped.",
    "If one ad is mixed into an area, people treat the whole area as ads and don't look again. NN/g example: a right column held a potentially helpful how-to video along with sponsored articles, but users glanced at the right column once, took it all for ads and never looked back. In another example, the right column, 25% of the content area, received only 1 of 132 fixations in the content area (0.8%) — the 'hot potato' phenomenon, where people avoid a spot once burned.",
    "Styling something differently from the rest of the site to make it stand out easily backfires by making it look like an ad (NN/g). Guidelines: don't make content look like ads (color, font, background), don't put it in the same area as ads, and for important content placed in the top banner spot or right column, check with usability testing that people actually see it (NN/g, Laws of UX).",
    "On phones, in-content ads are large relative to the screen, so they can't be avoided entirely, and people also skip large images that look different from their surroundings, taking them for ads (NN/g).",
  ],
  confusables: [
    { slug: "selective-attention", diff: "Selective attention is the general process of picking out only what relates to your goal; banner blindness is the specific phenomenon, resulting from it, of skipping what looks like an ad (NN/g, Laws of UX)." },
    { slug: "banner", diff: "A banner (notification banner) is the name of a UI part that announces a status or notice; banner blindness is the phenomenon of ignoring what looks like an ad. This dictionary's note: if a notification banner is styled like an ad or placed in an ad spot, it can be passed over through banner blindness." },
    { slug: "von-restorff-effect", diff: "The Von Restorff effect says the one thing that differs stands out and is remembered; banner blindness says that if that 'difference' looks like an ad, it gets skipped instead (NN/g — styling it differently backfires)." },
    { slug: "disguised-ads", diff: "Disguised ads are a dark pattern that dresses ads up as buttons or articles so they aren't recognized as ads — the link to dressing them up so they aren't skipped through banner blindness is this dictionary's note." },
  ],
  wrong: [
    { text: "Hang the notice at the top as an eye-catching color image banner", why: "It looks like an ad and sits in an ad spot, so it is easily skipped (NN/g)." },
    { text: "Put a list of related articles in the right column along with the ads", why: "Content in the same area as ads tends to be ignored along with them — people look once and don't look again (NN/g)." },
  ],
  anatomy: {
    markup: [
      "It is not a UI component but a user-behavior phenomenon. On screen it shows up as keeping content and ads in different areas and not styling content like ads.",
      "This dictionary's note: place ads outside the main content structure (main), in a separately named region (aside, etc.).",
    ],
    aria: ["Separate ads and main content with regions (landmarks) and names so screen reader users can tell them apart too."],
    keyboard: ["There is no key interaction."],
  },
};

export default term;
