import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "landing-page",
  tagline: "The first page that tells newcomers who you are and what you do",
  summary:
    "The whole single page that people see when they first arrive at a site. The U.S. Web Design System (USWDS) landing page template is a page meant to provide \"someone’s first impression of your agency or program\"; it says that because people often arrive without context, the page must be clear and give context, builds it from an extended header, hero, graphic list, buttons, grid and footer, and says not to include forms or side navigation. Nielsen Norman Group (Huei-Hsin Wang, 2024) gives five homepage principles: make it easy to get back to the homepage, say who you are and what you do, show content through examples, lead people to the actions they can take and the next steps, and keep it simple. The hero is one section at the top of this page.",
  usage: [
    "The first screen introducing a service, organization or product for the first time. The hero at the top says what the place does, and examples below it (graphic list, cards) show the actual content.",
    "The USWDS template says not to include forms or side navigation — because they are visually complex elements, and a landing page works best when its content is kept simple.",
    "Nielsen Norman Group: don't assume visitors know the brand, and make the actions they can take and the next steps clear without making things overly complex.",
  ],
  confusables: [
    { slug: "hero", diff: "A hero is one section that fills the first view at the top of a page (heading, description, button). A landing page is the whole page, including the examples, guidance and footer below the hero — the USWDS landing page template also uses the hero as one of its components." },
    { slug: "login-screen", diff: "A login screen is the door for people who already have an account. A landing page is the first page that tells newcomers what the place does." },
    { slug: "category-page", diff: "A category page is the first screen of one product category (guiding to subcategories). Nielsen Norman Group sees a category page as something like 'the homepage of that category' — the first page of the whole site is the landing page." },
    { slug: "above-the-fold", diff: "Above the fold is the top part of a page visible before scrolling, while a landing page is the whole single page." },
  ],
  wrong: [
    { text: "Make a hero at the top", slug: "hero", why: "You only get the first section. If you need the whole page including examples and a footer, say 'landing page'." },
    { text: "Put a sign-up form on the first page too", why: "The USWDS landing page template says not to include forms. Send sign-up to the next screen (the sign-up screen) with a button." },
  ],
  anatomy: {
    markup: [
      "<header> (site name, menu) → <main> (the first <section> is the hero, holding the page's only <h1>) → examples section (<h2> + list) → <footer>.",
      "Make action buttons that send people to another screen as <a> (links).",
    ],
    aria: [
      "This dictionary's note: dividing sections with header, main and footer landmarks lets screen reader users skip between sections.",
      "If an example image conveys content, describe it in alt; if decorative, alt=\"\".",
    ],
    keyboard: ["Tab moves from top to bottom: header links → hero button → example links → footer."],
  },
};

export default term;
