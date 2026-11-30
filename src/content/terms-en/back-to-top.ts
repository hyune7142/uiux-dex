import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "back-to-top",
  tagline: "A button that takes you to the top of a long page in one go",
  summary:
    "A button that lets someone who has scrolled far down a long page return to the very top in one go. Nielsen Norman Group (Hoa Loranger, 2017) guidelines: use it only on pages longer than 4 screens, pin just one in the bottom-right corner, make it appear after a few screens of scrolling when there are signs the user wants to go up, label it with the text 'Back to top' rather than an arrow alone, and make it small enough not to cover content yet big enough to press with a finger. Once it appears, it doesn't move.",
  usage: [
    "Long articles, long lists, infinite-scroll feeds. Don't put it on short pages (just scroll up).",
    "When pressed, move to the top and also move focus to the top (the main heading or the first element of the page) — if only the view goes up and focus stays below, keyboard users get dragged back down.",
    "Under the reduce motion setting, change smooth scrolling to an instant jump.",
  ],
  confusables: [
    { slug: "floating-action-button", diff: "A floating action button (FAB) runs the screen's primary action (write a new post). A back to top button, even when floating in the same spot (bottom right), only moves the page. Keep the two from overlapping." },
    { slug: "infinite-scroll", diff: "Infinite scroll is a list style that automatically appends the next batch when you reach the end. A back to top button is a helper button for returning to the top of a page that has grown that long." },
    { slug: "footer", diff: "A footer is the information area at the end of the page. A back to top button floats in a corner of the screen while you scroll and takes you to the top. Putting a 'Back to top' link inside the footer is another approach." },
    { slug: "table-of-contents", diff: "A table of contents jumps to any section you want. A back to top button goes only to one place, the top." },
    { slug: "skip-link", diff: "A skip link goes down past the menu to the main content when you start. A back to top button goes up after you've finished reading." },
    { slug: "smooth-scrolling", diff: "Smooth scrolling (scroll-behavior: smooth) is the setting that makes it glide up instead of jumping instantly when this button is pressed." },
  ],
  wrong: [
    { text: "Put a floating button in the bottom right", slug: "floating-action-button", why: "You get a FAB that runs the screen's primary action (such as create). For a button that returns to the top, say 'back to top button'." },
    { text: "Just show an up-arrow icon", why: "An arrow alone is ambiguous — 'scroll up' or 'collapse'? Say to add the text 'Back to top' (Nielsen Norman Group)." },
  ],
  anatomy: {
    markup: [
      "<a href=\"#top\">Back to top</a> (with an id=\"top\" element at the top), or a <button> with window.scrollTo({ top: 0 }) + heading.focus().",
      "position: fixed; right: 16px; bottom: 16px. Put html { scroll-behavior: smooth } only inside @media (prefers-reduced-motion: no-preference).",
    ],
    aria: [
      "The visible text 'Back to top' is its name. If it's icon-only, aria-label=\"Back to top\".",
      "When hiding it, use display: none (or hidden) so it also leaves the Tab order — hiding it only by making it transparent sends focus to an invisible button.",
    ],
    keyboard: [
      "Press with Enter (link or button) or Space (button). After pressing, focus must move to the top of the page so the next Tab starts from the top (WCAG 2.4.3).",
      "Keyboard users can also reach the top with the Home key (when focus is in the scroll area).",
    ],
  },
};

export default term;
