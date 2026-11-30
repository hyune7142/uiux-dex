import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "postels-law",
  tagline: "Be lenient in what you accept, strict in what you send",
  summary:
    "The principle \"Be liberal in what you accept, and conservative in what you send\", also called the Robustness Principle (Laws of UX). Internet pioneer Jon Postel wrote it into the IP specification (RFC 760) and the TCP specification (RFC 761) in January 1980 — the IAB's RFC 9413 gives the earliest form in the RFC Series as the IP specification (RFC 760)'s \"an implementation should be conservative in its sending behavior, and liberal in its receiving behavior\". The TCP specification (RFC 761) puts it as \"TCP implementations should follow a general principle of robustness: be conservative in what you do, be liberal in what you accept from others.\" Laws of UX carries this over to UX: be empathetic, flexible and tolerant toward the many actions and inputs users may take, while translating that input to meet your requirements, defining boundaries for input, and giving clear feedback.",
  usage: [
    "IETF RFC 1122 (1989): it is a general rule that applies at every layer of the protocols, and software should be written to deal with every conceivable error, no matter how unlikely.",
    "An example that recommends the same practice without the name — GOV.UK Design System: let users enter phone numbers in whatever format is familiar to them, allowing spaces, hyphens, dashes and brackets. Date input accepts month names written out in full or abbreviated (for example, 'january' or 'jan').",
    "Objections and limits: the IAB's RFC 9413 (2023) notes that the principle has been interpreted in a variety of ways, and that some interpretations harm interoperability over time. GOV.UK also says to avoid reformatting, because some users were confused when the phone number they entered was shown back in a different form (for example, with +44 added).",
    "In UI, the 'accepting side' is the input field and the 'sending side' is the value saved to the server — accept many forms, save in one form, and say what is wrong with anything you can't accept — this dictionary's note.",
  ],
  confusables: [
    { slug: "teslers-law", diff: "Tesler's law is about who takes on irreducible complexity, the user or the system; Postel's law says to accept input liberally and be strict about what you send. Accepting phone numbers in many formats is one way for the system to take on the complexity of formatting — this dictionary's note." },
    { slug: "inline-error", diff: "An inline error message is the part that reports unacceptable input next to its field; Postel's law says to accept input liberally, so fewer inputs get sent back as errors — this dictionary's note. Laws of UX also says to define boundaries for input and give clear feedback, so accepting liberally doesn't make error messages go away." },
  ],
  wrong: [
    { text: "Show an error if the phone number format is wrong", slug: "inline-error", why: "You may get a strict check that blocks input even when only hyphens or spaces differ. Say to accept many forms and normalize them, and to show an error only when the input truly can't be accepted." },
    { text: "Force hyphens in while the user types", why: "An input mask that changes what the user typed can cause the 'reformatting' confusion GOV.UK warns about. Say to leave what was entered as it is and normalize only when saving — this dictionary's note." },
  ],
  anatomy: {
    markup: [
      "It is a design principle, not a UI component. On screen it shows up as an input field that accepts many formats, normalization before saving (removing spaces, hyphens and brackets), and an error message when input can't be accepted — this dictionary's note.",
      "Phone number field: <input type=\"tel\" autocomplete=\"tel\"> — GOV.UK says to use autocomplete so the browser can fill it in.",
    ],
    aria: ["If input can't be accepted, link the field and the error text with aria-invalid and aria-describedby. Don't mark accepted input as an error — this dictionary's note."],
    keyboard: ["Don't delete or insert characters while the user is typing, so the cursor doesn't jump — normalize when saving — this dictionary's note."],
  },
};

export default term;
