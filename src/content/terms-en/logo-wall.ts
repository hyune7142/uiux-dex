import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "logo-wall",
  tagline: "A section that collects customer and partner logos to build trust",
  summary:
    "A section that shows the logos of customers and partners who use the product, gathered in a row or a grid. Primer Logo suite: shows consistently shaped logos to build trust and credibility and provide social proof — use more than 4 and fewer than 12 logos, sized to a similar visual area. Carbon (IBM.com) Logo grid: shows a group of customer and partner logos, commonly used to establish credibility for a product or service.",
  usage: [
    "A 'Used by ...' row below the hero on a landing page.",
    "Use more than 4 and fewer than 12 logos, sized so they have a similar visual area (Primer).",
    "Include only customers who actually gave permission — made-up logos are fake social proof (this dictionary's note).",
  ],
  confusables: [
    { slug: "social-proof", diff: "Social proof is the psychology (a principle) of following what others do; a logo wall is one screen section that uses it (Primer: provides social proof)." },
    { slug: "marquee", diff: "A marquee is a band moving endlessly sideways; a logo wall is a section that gathers logos to show them. Making it scroll requires a way to pause it (see the marquee entry, WCAG 2.2.2)." },
    { slug: "testimonials", diff: "Testimonials build trust with people's words, names and photos; a logo wall gathers only company logos." },
  ],
  wrong: [
    { text: "Make a testimonials section", slug: "testimonials", why: "You get cards holding people's words and photos. To gather only company logos, say 'logo wall'." },
    { text: "Make the logos scroll", slug: "marquee", why: "You get a scrolling band (marquee), and if it moves for more than five seconds it needs a way to pause (WCAG 2.2.2). If you only want to gather and show logos, say a static 'logo wall'." },
  ],
  anatomy: {
    markup: ["<section> + small heading + logo <li><img alt=\"Company name\"></li> items inside a <ul> (this dictionary's note)."],
    aria: ["A logo image's alt is the company name. Don't add filler words like 'logo' (this dictionary's note)."],
    keyboard: ["No key interaction unless they are links. Linking the logos makes the Tab order longer (this dictionary's note)."],
  },
};

export default term;
