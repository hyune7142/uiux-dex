import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "disguised-ads",
  tagline: "Gets you to click ads dressed up as buttons or articles",
  summary:
    "A dark pattern in which \"The user mistakenly believes they are clicking on an interface element or native content, but it's actually a disguised advertisment\" (deceptive.design). It works \"by deliberately blurring the line between actual content and advertising\", making ads look like interface parts or related articles so that people click them. FTC Appendix A defines 'Disguised Ads' as dressing up advertising to look like impartial product reviews or independent articles, or presenting ranking, search and price comparison sites that are actually ordered by advertising payments as if they were neutral.",
  usage: [
    "deceptive.design's example: the software download site Softpedia showed, on its download pages, ads containing a large 'Download' button that closely resembled the real download button for the software you wanted, leading users to click the ad by mistake.",
    "FTC report body: disguised ads and promotional messages become deceptive when they lead people to believe they are independent, impartial, or not from the advertiser. The FTC writes that it has taken action on ads dressed up as news articles and on comparison sites that rank by payment. Appendix A also gives, as an example of another type, Auto-Play (in the Coerced Action group), an ad dressed up as a recommended video that plays automatically after the first video ends.",
    "deceptive.design's reference names: Disguised ads (Brignull, 2010), Misdirection (Brignull, 2010; Mathur et al., 2019).",
    "Honest alternative: give ads a clear 'Ad' label and make them look different from content and buttons. Make the real primary button more prominent than the ads — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark patterns are the whole family of deceptive designs; disguised ads are the type that dresses ads up as buttons, articles or neutral rankings." },
    { slug: "banner-blindness", diff: "Banner blindness is the tendency to skip anything that looks like an ad. Disguised ads do the opposite: they dress ads up so they don't look like ads, getting around that skipping to get clicks — this dictionary's note." },
    { slug: "banner", diff: "A banner (notification banner) is a strip that announces a status or notice. Dressing an ad up to look like a notification banner or system notice makes it a disguised ad — deceptive.design writes that ads are designed to look like interface elements." },
  ],
  wrong: [
    { text: "Make the ad button look exactly like our download button", why: "This is exactly the Softpedia example deceptive.design cites." },
    { text: "Show the maintenance notice as a strip at the top of the page", slug: "banner", why: "That is a notification banner announcing a status or notice. If it isn't an ad dressed up as something else, it isn't a disguised ad." },
  ],
  anatomy: {
    markup: ["Place ads outside the content, as in <aside aria-label=\"Advertisement\">, and label them 'Ad' in visible text — this dictionary's note."],
    aria: ["Keep ad link names from overlapping with page button names (so two 'Download's aren't read out) — this dictionary's note."],
    keyboard: ["Put the real primary button before the ads in the Tab order — this dictionary's note."],
  },
};

export default term;
