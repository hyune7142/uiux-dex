import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "testimonials",
  tagline: "A section showing real customers' words with their names and roles",
  summary:
    "A section that shows what real customers (users) said about a product, together with their name, role and photo (or company logo). ui-patterns.com (Testimonials) calls a testimonial a formal statement testifying to a product's quality and credibility, and says that in any form — text, video or a photo of the sender's face — it works as social proof and adds legitimacy to value claims. Primer (GitHub Primer Brand, Testimonial) composes it from a quote, name, role and optional avatar (or company logo), uses it to show customer sentiment and build trust and social proof, and advises keeping quotes to no more than 3–4 lines, using real photos or company logos instead of illustrations or stock photos, grouping at most 3–4 of the same size and alignment, and not showing the same feature through several testimonials. In Nielsen Norman Group research (Aurora Harley, 'Trustworthiness in Web Design: 4 Credibility Factors'), participants liked quotes and case studies on a site but were suspicious that only the good ones had been picked, and trusted reviews on external sites more.",
  usage: [
    "Keep quotes short (3–4 lines or fewer), attach name and role, and use a real photo or company logo (Primer).",
    "Group up to 3–4 at the same size and alignment. When using just one, show it at a large size (Primer).",
    "Adding a link to an external review site shows transparency and confidence (Nielsen Norman Group).",
  ],
  confusables: [
    { slug: "quote", diff: "A quote is a display that brings in words or writing from elsewhere and shows it with its source (blockquote, figcaption). A testimonials section collects customers' words in that quote form to show reasons to trust the product." },
    { slug: "carousel", diff: "A carousel is a widget for flipping through several items in one spot, so only one shows at a time. Primer describes placing a group of testimonials together at the same size and alignment, up to 3–4." },
    { slug: "social-proof", diff: "Social proof is the tendency to follow what others choose (a UX principle). Testimonials are a section that uses that tendency; ui-patterns.com and Primer both say testimonials work as social proof." },
    { slug: "authority-principle", diff: "The authority principle is the tendency to follow experts and authorities more. When putting expert endorsements in a testimonials section, check whether the person is an authority in the same field as the product (NN/g)." },
    { slug: "fake-social-proof", diff: "Fake social proof is a deceptive pattern that invents testimonials or hides that they were paid (FTC Deceptive Consumer Testimonials). A testimonials section shows real testimonials." },
    { slug: "logo-wall", diff: "A logo wall shows only company logos; testimonials build trust with people's words, names and photos." },
  ],
  wrong: [
    { text: "Make a testimonial slider", slug: "carousel", why: "You get a carousel you flip through, showing one at a time and sometimes auto-advancing. To show them side by side, say 'testimonials section'." },
    { text: "Add a star-rating review list", slug: "star-rating", why: "You get product reviews and star-rating input. Short endorsements on a marketing page are 'testimonials'." },
  ],
  anatomy: {
    markup: ["<section aria-labelledby> → a <figure> per testimonial: <blockquote> (quote) + <figcaption> (name and role, optional photo or logo <img alt>) — this dictionary's demo."],
    aria: [
      "This dictionary's demo: a photo's alt text is the person's name; a logo's is the company name. The demo uses an initials circle instead of a photo and hides it as decorative.",
      "This dictionary's demo: when a quote is long, it announces 'over 3–4 lines' with role=\"status\".",
    ],
    keyboard: ["The arrangement itself has no key interaction. The demo's view and quote-length choices are radio buttons (←/→)."],
  },
};

export default term;
