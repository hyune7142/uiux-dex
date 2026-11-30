import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "language-switcher",
  tagline: "A set of links for viewing the same service in a different language",
  summary:
    "A component that lets people view the same service or page in a different language. GOV.UK's 'Language navigation' (experimental) is a <nav> list in which the current language is text with aria-current=\"true\" and the other languages are links to those language versions, and it says to write language names in their own language (Welsh is Cymraeg). PatternFly (v3)'s 'Language Selector' also shows every language by its own name (German is Deutsch) and keeps it always reachable from the user menu in the header. The US government's USWDS also has a 'Language selector'.",
  usage: [
    "When a service is offered in two or more languages. Don't use it if you can't provide all of a page's key information in the other language (GOV.UK).",
    "Write each language's name in that language — Korean in Hangul, English, 日本語 (GOV.UK, PatternFly).",
    "Fix it in one place, and keep it the same across the whole service and in every language (GOV.UK).",
  ],
  confusables: [
    { slug: "dropdown", diff: "A dropdown (<select>) is an input for choosing one form value, so handling that moves the page to the chosen language has to be added separately. GOV.UK's language navigation is a link per language to that language version, so clicking goes there directly." },
    { slug: "listbox", diff: "A 'Display language' listbox on a settings screen is an input for choosing a setting value. A language switcher is a set of links for viewing the service you're on in a different language version." },
    { slug: "rtl-layout", diff: "A right-to-left layout is the rule for flipping the whole screen when a language like Arabic or Hebrew is chosen; a language switcher is the component for choosing the language." },
  ],
  wrong: [
    { text: "Make a language selection dropdown", slug: "dropdown", why: "You get a <select> form input, and handling that moves the page to the chosen language has to be added separately. To go there directly with links, it's 'language switcher links'." },
    { text: "Make a language settings list", slug: "listbox", why: "You get a listbox for choosing an account setting value. To view the current page in a different language, it's a 'language switcher'." },
  ],
  anatomy: {
    markup: [
      "A <ul> inside <nav aria-label>. The current language is a <span>, not a link; other languages are <a> elements with lang, hreflang and rel=\"alternate\" (GOV.UK example code).",
      "Language names in that language's own name (GOV.UK 'Cymraeg', PatternFly 'Deutsch').",
    ],
    aria: [
      "aria-current=\"true\" on the current language (GOV.UK example code).",
      "Put lang on text written in another language (GOV.UK example code, USWDS).",
    ],
    keyboard: ["Tab moves between language links, and Enter goes to that language version."],
  },
};

export default term;
