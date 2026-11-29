import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "callout",
  tagline: "A 'Note' or 'Warning' box that stays put between paragraphs",
  summary: "A colored box set between pieces of body content that tells you in advance about a note, tip or warning related to that spot (the 'ℹ Note' and '⚠ Warning' boxes in documents). It doesn't appear because someone did something; it is there with the page from the start and cannot be closed. The 'callout' among the Carbon Design System's notification types is exactly this — placed close to what it relates to, such as above a button or input, using only informational and warning states, with no action buttons. GOV.UK sets it apart from body text as 'inset text' with a thick left border. If a banner is a strip that announces 'a status that has just arisen', a callout holds 'what is good to know in advance'.",
  usage: [
    "For advance notices that prevent mistakes, such as 'You can't edit this after submitting' right above an application or payment button.",
    "For tips, warnings and exceptions within help or documentation text.",
    "Only one or two per screen. When callouts multiply, none of them stand out.",
  ],
  confusables: [
    { slug: "banner", diff: "A banner announces a status that has just arisen, such as 'You're offline', in a strip at the top of the page and disappears once resolved. A callout is guidance about the content at that spot and always stays attached." },
    { slug: "alert", diff: "An alert dialog is a window that blocks the screen and asks for confirmation. A callout does not block; it sits quietly in the body for people to read and move on." },
    { slug: "inline-error", diff: "An inline error message attaches to a field 'after' the input is wrong. A callout tells you in advance, 'before' you get it wrong." },
    { slug: "quote", diff: "A quote brings in the words of another person or source and credits the source. A callout is a guidance box that this document itself emphasizes." },
    { slug: "chart-annotation", diff: "A chart annotation is a short explanation attached to a specific point, moment or range in a chart. A callout is a guidance box within the page body." },
  ],
  wrong: [
    { text: "Show a warning above the submit button", slug: "alert", why: "You may get an alert dialog that closes only when you press OK. If it's a box in the body, it's a 'callout (inline notice box)'." },
    { text: "Add a warning banner", slug: "banner", why: "You get a full-width strip at the top of the page, far from the button. If it belongs right beside the relevant spot, it's a callout." },
  ],
  anatomy: {
    markup: ["Inside an <aside> or <div>: an icon (aria-hidden) + a bold title + a description. A left border and background color set it apart from body text.", "State the icon's meaning in text too: a lead-in such as 'Warning:' or 'Note:'."],
    aria: [
      "It is content present from the start, so do not use role=\"alert\" or aria-live (it is read in reading order).",
      "If it is a side note supporting the body text, role=\"note\" (ARIA) can be used.",
    ],
    keyboard: ["There is no key interaction. Only links inside it are reached with Tab."],
  },
};

export default term;
