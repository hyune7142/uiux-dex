import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "banner",
  tagline: "A notice strip that stays until the issue is resolved or it is closed",
  summary: "A strip attached to the top of the page or between content that announces an important status or notice. It does not disappear on its own; it stays until the issue is resolved or the user closes it. In this dictionary, banner means a notice strip, not an advertising image (an ad banner).",
  usage: [
    "For a status people need to keep in mind until it is resolved, such as 'You're offline' or 'Your payment method has expired — Update'.",
    "For site-wide notices such as an upcoming maintenance announcement.",
    "Advertising image strips are also called 'banners', so tell AI 'notice banner' or 'notification banner'.",
  ],
  confusables: [
    { slug: "toast", diff: "A banner stays until it is closed or resolved; a toast disappears on its own after a few seconds." },
    { slug: "hero", diff: "A banner is a narrow notice strip; a hero is an introduction section that takes up most of the first screen." },
    { slug: "popup", diff: "A banner is attached to the page and does not cover content. A layer pop-up covers the content." },
    { slug: "header", diff: "A banner is a notice strip that appears depending on the situation; a header is the top area where the logo and menu are always present." },
    { slug: "callout", diff: "A callout is a note or warning box placed from the start at the relevant spot in the body, and it is not closed. A banner announces a status that has just arisen in a strip at the top and disappears once resolved." },
    { slug: "cookie-banner", diff: "A cookie banner is a strip that asks whether to accept or reject cookies; once you choose, it changes to a confirmation message and can be hidden (GOV.UK). A banner is a strip that announces a status that has just arisen." },
    { slug: "banner-blindness", diff: "Banner blindness is the habit of skipping anything that looks like an ad; a banner (notice banner) is a UI component that announces status or notices. This dictionary's note: if a notice banner is styled like an ad or placed where ads go, it can be passed over due to banner blindness." },
    { slug: "disguised-ads", diff: "Disguised ads is a deceptive pattern that dresses ads up as interface elements or original content (deceptive.design). Making an ad look like a notice banner falls into this — this dictionary's note." },
    { slug: "cta-section", diff: "A call-to-action section offers the key action button at the end of the story; a banner is a narrow strip that announces notices or ads." },
  ],
  wrong: [
    { text: "Add a banner when offline", why: "You may get something like an ad image banner. Say 'notice banner (notification strip)'." },
    { text: "Show an offline notification", slug: "toast", why: "You get a toast that disappears after a few seconds, so people can't tell while they're offline." },
  ],
  anatomy: {
    markup: ["Place it at the very top of the page (above or below the header) or right above the relevant content. Text + one action button if needed + a close button."],
    aria: [
      "If it appears later, put it inside a role=\"status\" region so it is read. A banner present from the start is the same as normal content.",
      "role=\"banner\" is the name for the site header region, so do not use it for this banner.",
    ],
    keyboard: ["Buttons are reachable with Tab; when it is closed, move focus to the next meaningful spot."],
  },
};

export default term;
