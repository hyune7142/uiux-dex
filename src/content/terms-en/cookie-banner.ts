import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "cookie-banner",
  tagline: "A strip asking whether to accept or reject non-essential cookies",
  summary: "A strip that lets users accept or reject cookies that aren't essential to making the service work. GOV.UK places it right after <body>, before the 'skip to main content' link, and fills it with 'Accept analytics cookies' and 'Reject analytics cookies' buttons and a 'View cookies' link. After a choice, it can show a confirmation such as \"You’ve accepted analytics cookies. You can change your cookie settings at any time.\" and a 'Hide cookie message' button. The NSW Design System manages cookie consent through a banner and a preferences dialog.",
  usage: [
    "When the service puts any cookies on the user's device (GOV.UK). Users must be able to accept or reject non-essential cookies; if you use only essential cookies you may not need a banner, but you must still tell users you use essential cookies (GOV.UK Option 1).",
    "Don't make it sticky to the top of the screen — so it doesn't cover content that has focus (GOV.UK).",
    "To let people choose by type, open a separate cookies page (GOV.UK 'View cookies') or a preferences dialog (NSW).",
  ],
  confusables: [
    { slug: "banner", diff: "A banner is a strip that reports a current state, such as 'You're offline'. A cookie banner is a strip that gets an answer on whether to accept or reject cookies; once you choose, it turns into a confirmation that can be hidden (GOV.UK)." },
    { slug: "modal", diff: "A modal blocks the screen behind it and makes you answer first. The GOV.UK cookie banner is a region at the top of the page (role=\"region\"), so it doesn't block the content behind it." },
  ],
  wrong: [
    { text: "Show a cookie consent popup", slug: "popup", why: "You may get a layer pop-up that covers the page. To keep it as a strip at the top like GOV.UK, say 'cookie banner'." },
    { text: "Put a notice banner at the top", slug: "banner", why: "You get a strip that only informs, without accept/reject buttons or a confirmation after choosing." },
  ],
  anatomy: {
    markup: [
      "Place it right after <body>, before the 'skip to main content' link (GOV.UK).",
      "Heading + description + accept and reject buttons + a view cookies link. After a choice: confirmation text + a 'Hide cookie message' button (GOV.UK).",
    ],
    aria: [
      "role=\"region\" aria-label=\"Cookies on [name of service]\" (GOV.UK).",
      "When a script shows the confirmation after a choice, move focus to it and give it tabindex=\"-1\" and role=\"alert\" (GOV.UK).",
    ],
    keyboard: [
      "Tab moves between the buttons and link; Enter or Space chooses. After a choice, focus goes to the confirmation (GOV.UK).",
      "This dictionary's demo: pressing 'Hide cookie message' removes the banner and moves focus to a 'Show banner again' button.",
    ],
  },
};

export default term;
