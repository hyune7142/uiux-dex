import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "hamburger-menu",
  tagline: "Press a three-line button to expand a hidden menu",
  summary: "A button shaped like three lines that, when pressed, expands the hidden site menu. It saves menu space on narrow screens, but because the menu is hidden it tends to be used less.",
  usage: [
    "When a header at phone width has no room to show the whole menu.",
    "On wide screens, showing the main menu expanded gets more use (hidden, it gets used less).",
    "Don't use the icon alone — adding the word 'Menu' makes it easier to recognize.",
  ],
  confusables: [
    { slug: "morph", diff: "A morph is the motion where the three-line icon continuously turns into an X when opening (an example from Nielsen Norman Group). A hamburger menu is that button and menu part." },
    { slug: "drawer", diff: "A hamburger is the three-line 'button'; a drawer is the 'panel' that slides in from the side when that button is pressed." },
    { slug: "kebab-menu", diff: "A kebab (three vertical dots) opens a More actions menu for one item; a hamburger opens the whole site menu." },
    { slug: "bottom-tab-bar", diff: "A hamburger keeps the menu hidden until expanded; a bottom tab bar keeps the main menu always visible at the bottom of the screen." },
    { slug: "jakobs-law", diff: "Jakob's law is the principle that people expect the conventions they learned on other sites; the hamburger menu is a leading example of that convention, three lines = menu. It works better with the word 'Menu' added than with the icon alone." },
    { slug: "disclosure", diff: "A disclosure is a general part where one button expands and collapses any content. A hamburger menu can expand the site menu that way." },
    { slug: "discoverability", diff: "Discoverability is whether users notice a hidden menu. NN/g reports that the hamburger menu is not something everyone knows or finds right away." },
  ],
  wrong: [
    { text: "Make a hamburger that slides in from the side", slug: "drawer", why: "The button and the panel are mixed up. If you want the panel sliding in from the side too, say 'pressing the hamburger button opens a drawer'." },
    { text: "Add a three-dot menu", slug: "kebab-menu", why: "You get a per-item More menu (kebab). For the site menu, it's a hamburger." },
  ],
  anatomy: {
    markup: ["A real <button> (not a link). The icon is aria-hidden; the name is visible text or aria-label ('Menu').", "The expanded menu is a list of links inside <nav>."],
    aria: ["aria-expanded=\"true|false\" for the expanded state, and aria-controls points to the menu (disclosure pattern)."],
    keyboard: ["Enter or Space expands and collapses. Once expanded, Tab reaches the menu links in order.", "When it opens as a drawer, follow the drawer's (modal's) keyboard rules."],
  },
};

export default term;
