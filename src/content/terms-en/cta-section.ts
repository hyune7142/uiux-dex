import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "cta-section",
  tagline: "A band at the end of a page that offers the key action once more",
  summary:
    "A section that offers the key action button once more where the story ends (usually at the very bottom of the page). Primer CTA banner: used to draw attention to the main actions, used sparingly, and typically placed at the bottom of the page to close the user journey — its buttons are usually the same as those in the hero at the top, which gives consistency and reminds people of the main action. Carbon (IBM.com) CTA section: communicates actions users can take at key points in the narrative, such as the end of an important section or of the page, where they are ready to move on to the next step.",
  usage: [
    "At the very bottom of a landing or product page, or at the end of a long explanatory section.",
    "Match the buttons to the same action as the hero (Primer).",
    "Use it sparingly — Primer: on long pages it can also go between other sections.",
  ],
  confusables: [
    { slug: "hero", diff: "A hero sits at the top of the page, says what it is and offers the action for the first time; a CTA section offers the same action again at the bottom after people have read everything." },
    { slug: "banner", diff: "A banner is a narrow strip announcing notices or ads; a CTA section is a section that offers the key action button at the end of the story." },
  ],
  wrong: [
    { text: "Put a banner at the bottom", slug: "banner", why: "You may get a notice strip or an ad image. If it is a section that wraps up with an action button, say 'CTA section'." },
    { text: "Add one more big button", why: "You get a button sitting alone. Ask for a 'CTA section' — a band that groups it with a heading and description." },
  ],
  anatomy: {
    markup: ["<section aria-labelledby> + <h2> + <p> + primary button (usually an <a> to another page) + secondary button (this dictionary's note)."],
    aria: ["Name the section with its heading. Button text says what to do, not 'Click here' (this dictionary's note)."],
    keyboard: ["There is no special keyboard interaction."],
  },
};

export default term;
