import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "brutalism",
  tagline: "A screen made to look deliberately raw and rough",
  summary:
    "A visual style that strips away decoration and deliberately makes things look raw and rough. NN/g says \"Brutalism in digital design is a style that intentionally attempts to look raw, haphazard, or unadorned\", and writes that it recalls early-1990s websites (Craigslist, the Drudge Report) and can show up as almost bare HTML with only blue links and monochrome monospaced text. Smashing Magazine explains that the name comes from an architectural style named after the French béton brut, \"French for raw or rough concrete\", while saying that web brutalism has spread so quickly that there's no clear consensus on what it is — practical to some, bold to others.",
  kinds: {
    parent: "Brutalism",
    children: [
      { name: "Raw as is (l'Internet brut)", note: "HTML and CSS are the material — light background, black text, blue links. E.g. Craigslist, Wikipedia (Smashing Magazine)" },
      { name: "Deliberately breaking (l'Internet fou)", note: "The side that deliberately breaks conventions. NN/g separately names deliberately ugly and confusing design 'antidesign' and says to avoid it in most products" },
      { name: "Neobrutalism", note: "NN/g: evolved from traditional brutalism — high contrast, blocky layouts, bold colors, thick borders and \"unpolished\" elements. Thick borders and lines create structure without relying on gradients or shadows, and when shadows are used, they are unblurred solid offset shadows (e.g. a black shadow offset by 4px) instead of soft, layered shadows" },
    ],
  },
  usage: [
    "NN/g says \"Brutalism can be used effectively in visual design, but antidesign should be avoided for most products.\" NN/g itself also says it used a sparse, function-first UI for a long time in the 2000s.",
    "Neobrutalism should preserve usability with buttons, readable text and generous whitespace — 24–32px of whitespace giving thick borders and dense shapes room to breathe is an example (NN/g).",
    "Keep hierarchy with size differences (e.g. headings twice the size of body text) and color intensity (NN/g neobrutalism).",
  ],
  confusables: [
    { slug: "minimalism", diff: "Minimalism pares down with whitespace and order, while brutalism deliberately exposes what's been pared down as raw and rough (NN/g)." },
    { slug: "flat-design", diff: "Flat design is a clean flat surface without glossy or 3D effects (NN/g). Neobrutalism aims for roughness with thick borders, strong contrast and even unblurred solid shadows (NN/g neobrutalism) — the comparison between the two is this dictionary's note." },
    { slug: "border", diff: "A border is a basic element that draws a boundary. Neobrutalism uses thick borders and lines as its main means of creating structure without relying on gradients or shadows. Even when shadows are added, they're unblurred solid offset shadows (NN/g)." },
  ],
  wrong: [
    { text: "Make it brutal, deliberately confusing", why: "NN/g separately names deliberately ugly and confusing design 'antidesign' and says to avoid it in most products." },
    { text: "Make it minimal", slug: "minimalism", why: "You get something centered on tidy whitespace. If you want the roughness of thick borders and strong colors, say 'neobrutalism'." },
  ],
  anatomy: {
    markup: ["Common neobrutalist implementation: thick border, a box-shadow offset with 0 blur, solid surfaces, near-default fonts (this dictionary's note — NN/g's characteristics translated into CSS)."],
    aria: ["Text on strong color surfaces also meets contrast requirements. NN/g says to rely on accessibility principles and test with users in this style too."],
    keyboard: ["It's a style, so keyboard behavior doesn't change. Show focus in a different color or thickness so it isn't confused with the thick borders (this dictionary's note)."],
  },
};

export default term;
