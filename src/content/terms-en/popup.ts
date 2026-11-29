import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "popup",
  tagline: "A notice or promo window layered over the page (a catch-all term)",
  summary: "Originally it meant a new browser window (a pop-up window); on the Korean web today it mostly refers to a notice or event window layered over the page (a layer pop-up). It comes in many shapes and behaviors, so it is not a precise name.",
  usage: [
    "Layer pop-up: to show an event or maintenance notice on the first visit and let people turn it off with 'Don't show again today'.",
    "Pop-up window (window.open): when a separate window is truly needed, such as for payment or identity verification. The browser may block it.",
    "With AI or colleagues, instead of 'pop-up', use a precise name that says whether it blocks the page behind (modal dialog) or attaches next to what was pressed (popover).",
  ],
  confusables: [
    { slug: "modal", diff: "A modal dialog blocks the screen behind it and asks for an answer. Pop-up is a catch-all for everything from a non-blocking notice window to a new browser window." },
    { slug: "popover", diff: "A popover appears attached next to the element that was pressed; a layer pop-up appears in a fixed spot when you enter the page." },
    { slug: "banner", diff: "A banner is a notice strip attached to the top of the page, so it does not cover content. A layer pop-up covers the content." },
    { slug: "dialog", diff: "Dialog is a precise name (down to whether it is modal or modeless); pop-up is a catch-all for many kinds of windows." },
    { slug: "lightbox", diff: "A lightbox is a large-view window that opens only when the user presses a photo. A layer pop-up is shown by the page without anyone pressing anything." },
    { slug: "nagging", diff: "Nagging is a deceptive pattern that shows an already-refused request again, via pop-ups or similar. Korea's E-Commerce Act, Article 21-2(1)5, covers repeatedly making requests through pop-up windows and the like." },
  ],
  wrong: [
    { text: "Show a pop-up", slug: "modal", why: "You are likely to get a modal dialog in the center that blocks the page. If it is a non-blocking notice window, say 'non-modal layer pop-up'." },
    { text: "Pop it up in a new window", why: "window.open opens a new browser window, which gets caught by pop-up blockers." },
  ],
  anatomy: {
    markup: [
      "Layer pop-up: open a <dialog> with show() (non-modal) and position it. If it has to block the page behind, it is a modal dialog.",
      "'Don't show again today' is a real <input type=\"checkbox\">.",
    ],
    aria: ["role=\"dialog\" + aria-labelledby. It is non-modal, so do not use aria-modal.", "A button that opens the pop-up when pressed can be given aria-haspopup=\"dialog\"."],
    keyboard: ["On open, focus moves into the pop-up; Esc closes it and returns focus to where it was.", "Because it is non-modal, Tab can move out of the pop-up."],
  },
  libraryNotes: {
    "compose:Popup": "Only a general floating layer placed relative to an anchor (a layout tool); it has no meaning of a notice/event 'layer pop-up'",
  },
};

export default term;
