import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "link",
  tagline: "Something that takes you to another address when pressed",
  summary:
    "An element that, when pressed, 'navigates' to another page, another section of the same page or a file. Built with HTML <a href>, it automatically supports opening in a new tab, copying the address, showing visited links and going back. It may look like a button, but its role is different — if it runs a task on this screen it is a button; if it goes somewhere else it is a link. Screen readers read the two differently as 'link' and 'button', and a link is activated only with Enter, while a button is pressed with Enter or Space.",
  usage: [
    "To send people to another page, article or help topic, or to jump from a table of contents to a section of the same page.",
    "Instead of 'here' or 'more', link text says where it goes, like 'View shipping policy' (so it makes sense even when only the links are read).",
    "Distinguish links in body text with an underline, not color alone. If a link opens in a new tab, say so.",
    "A link styled as a button for 'navigation' is fine, but don't use a link for a task that runs something.",
  ],
  confusables: [
    { slug: "button", diff: "A link navigates to another address; a button runs a task on this screen. A link can be opened in a new tab and its address copied, and Space does not activate it." },
    { slug: "breadcrumb", diff: "A breadcrumb is a wayfinding aid that shows 'the path to where you are now' as several links in a row. A link is each single navigation element in it." },
    { slug: "table-of-contents", diff: "A table of contents is a list of links (#id) to sections of the same page, gathered in heading order. A link is each one of them." },
    { slug: "skip-link", diff: "A skip link is a special link hidden at the very start of the page that appears only on Tab focus and sends you to the main content." },
    { slug: "back-link", diff: "A back link is the kind of link that returns to an earlier step of a process, with a set position (before <main>) and text ('Back') (GOV.UK)." },
    { slug: "qr-code", diff: "A QR code turns an address into a pattern to be read by another device's camera. A link is pressed on the current screen to navigate." },
    { slug: "signifier", diff: "A signifier is a cue that tells you what can be pressed, and blue text and underlines are a link's signifiers. NN/g says to make links clearly different from body text and not to use link styling on text that can't be pressed." },
    { slug: "visited-link", diff: "A visited link is the state (:visited) of a link whose destination you have already been to. Nielsen Norman Group: use different colors for visited and new destinations." },
  ],
  wrong: [
    { text: "Add a shipping policy button", slug: "button", why: "You get a <button> with JavaScript navigation, so opening in a new tab and copying the address don't work and screen readers read it as 'button'. If it navigates, say 'link'." },
    { text: "Make a path link", slug: "breadcrumb", why: "You get a location path like 'Home > Products > Shoes'. If it sends people to one place, just say 'link'." },
  ],
  anatomy: {
    markup: ["<a href=\"address\">where it goes</a>. An <a> without href is not a link (it doesn't even get focus).", "Don't make <a href=\"#\"> that acts like a button through JavaScript — that is a <button>."],
    aria: ["The name is the link text. If links with the same text go to different places, make the text different.", "A link pointing to the current page gets aria-current=\"page\"."],
    keyboard: ["Focus with Tab, navigate with Enter (Space scrolls the page down).", "New tab: Ctrl/⌘ + Enter; copying the address and other browser features work as usual."],
  },
  libraryNotes: {
    "compose:LinkAnnotation": "Inside an AnnotatedString",
  },
};

export default term;
