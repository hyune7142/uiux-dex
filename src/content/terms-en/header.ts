import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "header",
  tagline: "The shared strip with logo and menu at the top of every page",
  summary: "A strip attached identically to the top of every page. It holds the logo (a link home), the main menu, and shared functions such as search and sign-in.",
  usage: [
    "To let people get back to home and the main menu from any page.",
    "If there are many menu items, lay them out on wide screens and collapse them into a hamburger button + drawer on narrow screens.",
    "If it stays stuck to the top as you scroll, it is called a 'sticky header'.",
  ],
  confusables: [
    { slug: "hero", diff: "A header is a thin strip shared by every page; a hero is the large first section below it that differs from page to page." },
    { slug: "banner", diff: "A header is the always-present logo and menu area; a banner is a notice strip that appears depending on the situation." },
    { slug: "sticky-header", diff: "A sticky header is a header that stays stuck to the top of the screen as you scroll. A header itself does not have to stick." },
    { slug: "footer", diff: "A footer sits at the very bottom of the page and holds information people come looking for, such as contact details, terms and a sitemap. A header sits at the top and holds the logo and main menu." },
    { slug: "toolbar", diff: "A toolbar is a bar of tools for the content you are editing right now. A header is the logo and menu row at the top of the site that takes you to other pages." },
    { slug: "navigation-bar", diff: "A navigation bar (top app bar) is a row whose title, back button and actions change with each app screen. A header is the logo and main menu strip that is the same on every page of a website." },
    { slug: "mega-menu", diff: "A mega menu is a large panel of grouped links that drops down when you press one of the header's main menu items. The header is the whole top strip those menus sit in." },
    { slug: "skip-link", diff: "A skip link hides before the header and appears at the first Tab stop, sending you past the header and menu to the main content." },
    { slug: "landmarks", diff: "Landmark regions are role labels attached to sections. A <header> that is not inside another sectioning element becomes the banner landmark (APG)." },
    { slug: "page-header", diff: "A page header is the title, breadcrumb and action area specific to each page (Atlassian). A header is the site-wide top row that is the same on every page." },
  ],
  wrong: [
    { text: "Make a banner at the top", slug: "banner", why: "You get a notice strip or an ad strip. If it is the logo and menu area, it is a header." },
    { text: "Make the top of the main page big and fancy", slug: "hero", why: "You get a large introductory section on the first screen (a hero)." },
  ],
  anatomy: {
    markup: ["A <header> directly under <body> (outside <main>), containing the logo link, <nav> and shared buttons.", "A <header> inside an <article> or <section> is that section's heading area, not the site header."],
    aria: ["A <header> outside <main> automatically becomes the 'banner' landmark — screen reader users can jump straight to it.", "aria-current=\"page\" on the link to the current page."],
    keyboard: ["On every page the header comes first in Tab order, so if it gets long, put a 'Skip to main content' link at the very front."],
  },
};

export default term;
