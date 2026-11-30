import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "smooth-scrolling",
  tagline: "Gliding, not jumping, when an anchor or button moves the page",
  summary:
    "Moving the scroll position with a glide instead of an instant jump when a link, button or script changes it. MDN scroll-behavior: with smooth, the scrolling box scrolls smoothly using a browser-defined easing and duration, and browsers should follow platform conventions if there are any. W3C CSSOM View: if the behavior is smooth, perform a smooth scroll, otherwise an instant scroll, and behavior: \"instant\" always scrolls instantly.",
  usage: [
    "When moving to a position within the same page, like a table of contents or a 'Back to top' button, so people can follow where they went.",
    "One line of CSS, html { scroll-behavior: smooth }, or scrollTo({ behavior: \"smooth\" }) in script (MDN, W3C).",
    "You can't set the speed or curve — the browser decides (MDN).",
    "Under the reduce-motion setting, switch to an instant jump (this dictionary's note — the MDN and W3C texts read this time don't state this relationship).",
  ],
  confusables: [
    { slug: "back-to-top", diff: "A back-to-top button is a component, and smooth scrolling is the way the page moves up when you press it." },
    { slug: "table-of-contents", diff: "A table of contents is a group of links to sections of the same page, and smooth scrolling is the setting that makes the move glide when you press those links." },
    { slug: "scroll-snap", diff: "Scroll snap aligns the stopping place to slots, while smooth scrolling is how the page moves when a program scrolls it." },
  ],
  wrong: [
    { text: "Make the scrolling smooth", slug: "inertia", why: "It may add a library that attaches inertia and deceleration to scrolling done by hand itself. If you only want link and button moves to be smooth, say 'scroll-behavior: smooth'." },
  ],
  anatomy: {
    markup: ["html { scroll-behavior: smooth; } or element.scrollTo({ top, behavior: \"smooth\" }). An instant move is behavior: \"instant\" (W3C)."],
    aria: ["After the move, focus must also move to the destination so keyboard and screen reader users can follow (this dictionary's note)."],
    keyboard: ["Following a link with Enter moves the same way."],
  },
};

export default term;
