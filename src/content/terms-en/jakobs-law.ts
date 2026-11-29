import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "jakobs-law",
  tagline: "People use your site the way they learned on other sites",
  summary:
    "The principle that users spend most of their time on 'other' sites, so they expect your site to work the same way as the sites they already know. Jakob Nielsen (2000) named it. It is less a law measured by experiment than a rule of thumb repeatedly observed in usability research.",
  usage: [
    "If you follow conventions (mental models) people already know — the logo goes to the home page, the cart is at the top right, search is a magnifying glass, underlined blue text is a link — people use it right away without having to learn it (Nielsen Norman Group).",
    "When switching to a new design, keep the familiar version alongside for a while or point out what changed — people find familiar ways easier than unfamiliar ones.",
    "It does not mean 'make it identical to everyone else'. Keep conventions where they exist (navigation, search, checkout, forms) and differentiate through content and features.",
  ],
  confusables: [
    { slug: "aesthetic-usability-effect", diff: "The aesthetic-usability effect is about 'feeling' that something good-looking is easy to use; Jakob's law is about people actually using something right away without learning it when it follows familiar conventions." },
    { slug: "hamburger-menu", diff: "The hamburger menu is a typical conventional UI where a three-line icon is understood as 'menu'; Jakob's law is the principle that explains why such conventions should be followed." },
    { slug: "mental-model", diff: "A mental model is the user's mental picture of how a system will work; Jakob's law says that picture is mostly formed on other sites, so users expect your site to work the same way (NN/g, Laws of UX)." },
    { slug: "usability-heuristics", diff: "Nielsen's heuristic #4, 'Consistency and standards', is the principle of following conventions, and NN/g cites Jakob's law as its basis in explaining it." },
  ],
  wrong: [
    { text: "If I just make it pretty, it'll look easy to use", slug: "aesthetic-usability-effect", why: "Good looks only give a 'feeling' of ease of use; they don't make an unfamiliar layout familiar." },
    { text: "Arrange the menu in a circle so it's different from everyone else", why: "A layout that breaks conventions makes users learn it anew, so it is almost always slower at first." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a design principle. On screen it shows up as conventional placement (logo, search and cart in the header), standard elements (<a> for links, <button> for actions, <input type=\"checkbox\">) and familiar icons.",
      "Don't block default browser behavior (back, open in new tab, text selection) — these are the conventions people have learned most.",
    ],
    aria: [
      "Following standard HTML elements and WAI-ARIA patterns means screen reader users also hear things in a familiar way — for assistive technology users too, conventions are how things are used.",
      "WCAG 3.2.3, 3.2.4: keep navigation and components repeated across pages in the same order and with the same names.",
    ],
    keyboard: ["No key interaction. Instead, keep keyboard conventions as they are (Tab to move, Enter/Space to press, Esc to close, arrows to move in lists)."],
  },
};

export default term;
