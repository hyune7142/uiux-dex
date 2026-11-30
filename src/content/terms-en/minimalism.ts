import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "minimalism",
  tagline: "A screen pared down to keep only what's truly needed",
  summary:
    "A style that keeps only the elements a design truly needs to do its job and pares away the rest. Smashing Magazine describes it as \"breaking things down to the barest elements necessary for a design to function\" and \"taking things away until nothing else can be removed without interfering with the purpose of the design\". NN/g analyzed 112 minimalist websites and summarized their characteristics as \"the defining features of minimalism: flat design, limited color schemes, few UI elements, use of negative space, and dramatic typography\". Smashing Magazine states flatly that \"White (or negative) space is the backbone of any minimalist design\", while NN/g quotes that negative space has been called \"the backbone of\" minimalist interfaces and then examines whether it's really a defining characteristic (84% of the 112).",
  table: {
    head: ["Characteristic named by NN/g", "Share of the 112 using it (NN/g)", "What was confirmed in the original"],
    rows: [
      ["Flat patterns and textures", "96%", "The two often appear together and are mistaken for the same thing, but they aren't the same — something can be flat without being minimalist"],
      ["Limited (monochromatic) color scheme", "95%", "49% (55 sites) use a monochromatic palette, 46% (52 sites) a monochromatic palette with 1–2 accent colors"],
      ["Reducing features and elements", "87%", "Remove elements (menu items, links, etc.) that don't support the core features and message"],
      ["Maximizing negative space", "84%", "Negative space has been called \"the backbone of\" minimalist interfaces"],
      ["Dramatic typography", "75%", "When there are few elements, bold or large text conveys meaning and hierarchy"],
    ],
  },
  usage: [
    "NN/g: \"Many minimalist designs are either monochromatic, or use only one bold color as an accent, and use it to—sparingly—highlight the most important elements of the site. These accented elements are usually clickable.\"",
    "Smashing Magazine says the fewer elements there are, the more every detail matters, like a single border, color or spacing.",
    "NN/g says large background images or videos (57%), grid layouts (43%), circular elements (16%) and hidden global navigation (13%) often appear together with minimalism but aren't defining characteristics (under 75%). It writes that hidden navigation can be a result of excessive minimalism.",
  ],
  confusables: [
    { slug: "flat-design", diff: "NN/g: flat design is about whether textures, icons and graphics are flat, and minimalist design is a strategy for the whole of content, features and layout." },
    { slug: "usability-heuristics", diff: "Nielsen's heuristic #8, 'Aesthetic and minimalist design', is a usability principle to remove irrelevant information, and minimalism is a visual style that pushes paring away across the whole appearance — the relationship between the two is this dictionary's note (NN/g covers them in separate articles)." },
    { slug: "brutalism", diff: "Brutalism also pares away decoration but deliberately tries to look raw and crude (NN/g). Minimalism pares away with negative space and order." },
    { slug: "whitespace", diff: "White space is the material of empty space, and minimalism is the visual style that uses it as its backbone (Smashing Magazine, NN/g 84%)." },
  ],
  wrong: [
    { text: "Make it minimal and hide all the menus inside a hamburger", slug: "hamburger-menu", why: "NN/g sees hidden global navigation not as a characteristic of minimalism but as a result that excessive minimalism can produce (13% of the sites studied). On wide screens, it's better to keep the main menu visible (this dictionary's note)." },
    { text: "Flat = minimal", slug: "flat-design", why: "NN/g says the two aren't the same." },
  ],
  anatomy: {
    markup: ["Reduce elements and show grouping and order through spacing (negative space) (Smashing Magazine: negative space is the backbone — NN/g 84%)."],
    aria: ["Even with a monochromatic palette, keep text and background to the contrast standard, and don't emphasize with a single color alone (this dictionary's note)."],
    keyboard: ["Being a style, it doesn't change keyboard behavior. If menus are collapsed, they must be openable with the keyboard (this dictionary's note)."],
  },
};

export default term;
