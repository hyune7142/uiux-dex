import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "flat-design",
  tagline: "A flat screen with glossy and 3D effects removed",
  summary:
    "A visual style that builds screens with flat surfaces, color and type, without glossy or 3D effects. NN/g calls it a design style \"defined by the absence of glossy or three-dimensional visual effects in the graphical elements of a web page\" and says it spread widely around 2012. IxDF writes that it is \"a user interface design style that uses simple, two-dimensional elements and bright colors\", often contrasted with skeuomorphism, which imitates real objects to look three-dimensional, and that it became famous through Windows 8, iOS 7 and Google's Material Design. NN/g names the lack of cues (signifiers) on clickable elements as \"One of the biggest usability issues introduced by flat design\", and IxDF also points to the risk that flat-style buttons aren't distinguished from other elements and don't look clickable. Both offer 'flat 2.0', which brings back subtle shadows, highlights and layers, as an alternative.",
  kinds: {
    parent: "Flat design",
    children: [
      { name: "Pure flat", note: "A screen with all 3D, skeuomorphism and realism removed (NN/g)" },
      { name: "Flat 2.0", note: "'semi flat' or 'almost flat' — mostly flat, but with a little depth from subtle shadows, highlights and layers (NN/g, IxDF)" },
    ],
  },
  usage: [
    "NN/g recommends flat 2.0 as a compromise that gains simplicity without losing signifiers — e.g. subtle shadows only on the navigation bar and the + button on a mostly flat screen.",
    "Keep familiar markers like blue underlines or box-like shapes for links, and a clickable-looking shape for buttons (NN/g's clickability cues).",
    "NN/g gives the long shadow, popular around 2013, as an example of 'flat 2.0 done wrong' — a 3D effect that only decorates, with no meaning.",
  ],
  confusables: [
    { slug: "skeuomorphism", diff: "Skeuomorphism imitates real objects to teach how to use things, and flat design spread as a reaction that removed that imitation of depth and texture (NN/g, IxDF)." },
    { slug: "minimalism", diff: "Flat design is a matter of whether textures, icons and graphics are flat, while minimalism is a broader strategy of paring down content, features and layout. NN/g says \"An interface may be flat without being minimalist.\"" },
    { slug: "signifier", diff: "A signifier is a cue that tells you what you can do. NN/g names the lack of signifiers on clickable elements as \"One of the biggest usability issues introduced by flat design\"." },
    { slug: "brutalism", diff: "Flat design is a clean flat surface without glossy or 3D effects (NN/g), while (neo)brutalism deliberately aims for roughness with thick borders, strong contrast and unblurred solid shadows (NN/g neobrutalism) — the comparison between the two is this dictionary's note." },
  ],
  wrong: [
    { text: "Make everything flat, leave just text on the buttons too", slug: "signifier", why: "This is the flat trap NN/g points out — the clickability cues disappear. Keep the cues, as in flat 2.0." },
    { text: "Minimal = flat, make it that", slug: "minimalism", why: "NN/g says \"The two tend to co-occur so frequently that the phrase ‘flat design’ is often (misleadingly) used interchangeably with ‘minimalist design.’\" Say separately whether you mean removing decoration (flat) or paring down content (minimal)." },
  ],
  anatomy: {
    markup: ["Divide areas with solid surfaces (background-color), borders or spacing instead of gradients, textures and shadows (this dictionary's note)."],
    aria: ["Since shape cues are removed, build links and buttons with the right elements for their roles (<a>, <button>), and distinguish them with underlines and shapes, not just color (this dictionary's note — 'don't rely on color alone')."],
    keyboard: ["It's a style, so keyboard behavior doesn't change. Keep the focus outline visible on flat buttons too (this dictionary's note)."],
  },
};

export default term;
