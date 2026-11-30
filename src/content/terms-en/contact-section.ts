import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "contact-section",
  tagline: "Where the ways to get in touch are gathered, like phone, email, address and hours",
  summary:
    "A section or page that gathers and shows the ways to get in touch, like phone, email, address, opening hours and chat. GOV.UK: a pattern for giving contact information within a service — use it when you need to help users contact a team or department; the example groups phone (opening hours, call charges), text relay, email and more. NN/g: people still expect company addresses, phone numbers and email addresses on ‘Contact Us’ pages — don't hide or replace them with automated tools like contact forms or chat.",
  usage: [
    "Screens where people need help while using a service, and the ‘Contact Us’ page of a company site.",
    "Say when people can get in touch and roughly when they'll get an answer (NN/g).",
    "Add chat and social media alongside only when you run them reliably (NN/g).",
    "Don't hide the phone number or leave only a contact form (NN/g).",
  ],
  confusables: [
    { slug: "footer", diff: "A footer is the strip at the bottom of every page and may hold a single line of contact links, while a contact section is a section or page that gathers the ways to get in touch and the hours in detail." },
    { slug: "faq-section", diff: "An FAQ lets people find answers themselves, while a contact section gives a way to reach a person when they can't find the answer." },
  ],
  wrong: [
    { text: "Just add a contact form", why: "NN/g says not to replace the address, phone and email with a contact form. Show the contact details too." },
    { text: "Put the contact info in the footer", slug: "footer", why: "It goes in only as a one-line link at the very bottom. To include opening hours and reply times, say 'contact section'." },
  ],
  anatomy: {
    markup: ["<h2> heading + an <h3> per method (phone, email, etc.) + a list (number, hours). Phone as <a href=\"tel:…\">, email as <a href=\"mailto:…\">, address in <address> (this dictionary's note)."],
    aria: ["A heading structure is enough, with no special ARIA."],
    keyboard: ["There are no special key interactions. Links and buttons are reached with Tab."],
  },
};

export default term;
