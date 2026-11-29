import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "hero",
  tagline: "The headline, description and button area that fills the first screen",
  summary:
    "The area at the very top of a page that takes up most of the first screen. With a large headline, a one-line description and a key action button (plus a main image), it tells at a glance 'what this is and what to do'.",
  usage: [
    "The first screen of a landing page, product introduction or campaign page.",
    "Make one key action button the star (secondary buttons less prominent).",
    "Carbon (IBM.com) calls the same area 'Lead space' — positioned at the top of a web page as the first place a viewer engages, it orients arriving visitors and leads them to the first key content.",
    "The main image tends to be the largest element on the first screen, so it drives display speed (LCP) — don't lazy-load it.",
  ],
  confusables: [
    { slug: "header", diff: "A header is the top strip with the logo and menu, common to every page. A hero is the first area below it, different on each page." },
    { slug: "banner", diff: "A banner is a narrow strip such as a notice or ad; a hero is a large area that takes up most of the first screen." },
    { slug: "carousel", diff: "If several slides are flipped through inside a hero, it is a carousel. If it advances on its own, content is easy to miss, so it needs a pause button." },
    { slug: "bento-grid", diff: "A bento grid is a layout that divides several pieces of content into tiles of different sizes. It is often used in the features section below a hero." },
    { slug: "z-pattern", diff: "The Z-pattern is a way of placing the logo, menu, headline and button in a Z-shaped reading order within a first screen such as a hero." },
    { slug: "split-screen", diff: "A split screen is a layout dividing the first screen into left and right halves. A hero divided in half is called a 'split hero'." },
    { slug: "parallax", diff: "Parallax is an effect that moves the hero background slower than the scroll to create depth. The hero is the place (area)." },
    { slug: "landing-page", diff: "A landing page is the whole single page, including examples, guidance and footer below the hero. A hero is the one area at its top — the USWDS landing page template also uses a hero as one of its components." },
    { slug: "full-bleed", diff: "Full bleed is a layout that widens only part of the content to both edges of the screen within the body width (MDN, NICE). A hero can be made full bleed." },
    { slug: "above-the-fold", diff: "Above the fold is the height visible without scrolling (how far); a hero is the large headline and button area often placed there (what)." },
    { slug: "cta-section", diff: "A CTA section is a strip at the very bottom that urges the key action again after reading; a hero urges it first at the top. Primer: the CTA button is usually the same as the hero button." },
  ],
  wrong: [
    { text: "Put a banner at the top", why: "You may get a thin notice strip. If it is a large area taking up the first screen, say 'hero'." },
    { text: "Make a cool main screen", why: "Nothing defines what goes in, so only decoration piles up. Name the headline, description, button and image one by one." },
  ],
  anatomy: {
    markup: [
      "Put the page's only <h1> inside the first <section> of <main>.",
      "Use <a> to go to another page, <button> to do something right here.",
      "For the main image, describe it in alt if it carries meaning; use alt=\"\" if it is decorative.",
    ],
    aria: [
      "No special ARIA needed; the heading structure (h1) is enough.",
      "When text is placed over an image or video, keep a contrast ratio of 4.5:1 (3:1 for large text).",
    ],
    keyboard: [
      "No special key handling. Tab order should flow naturally from reading the headline to the button.",
      "Provide a pause button for autoplaying background video or slides (WCAG 2.2.2).",
    ],
  },
};

export default term;
