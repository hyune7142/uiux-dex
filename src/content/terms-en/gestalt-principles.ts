import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "gestalt-principles",
  tagline: "People see groups and wholes, not individual pieces",
  summary:
    "Principles describing how people perceive on-screen elements not one by one but as groups and wholes. 'Gestalt' is German for \"unified whole\" (IxDF). They come from Gestalt psychology, founded in Germany in the 1920s by Max Wertheimer, Kurt Koffka and Wolfgang Köhler (IxDF — The Decision Lab names Austria and Germany and treats Wertheimer's 1912 paper on motion perception as the starting point). Laws of UX presents the grouping principles in five categories — proximity, similarity, continuity, closure and connectedness — and The Decision Lab presents the seven commonly cited ones (similarity, proximity, continuity, closure, figure-ground, symmetry and order, common fate). Common region is a principle added by late-20th-century research (NN/g).",
  table: {
    head: ["Principle", "What makes things look grouped", "On-screen examples given (source)"],
    rows: [
      ["Proximity", "Being close together", "Paragraphs, grouped form fields, individual search results (NN/g, Laws of UX)"],
      ["Similarity", "Appearance such as color, shape, size", "The same link color, pill-shaped subcategory links (NN/g)"],
      ["Common region", "Being inside the same border or background", "Cards, header and footer separated by background color (NN/g)"],
      ["Connectedness", "Visible connections such as lines and arrows", "Joining with lines and arrows (Laws of UX)"],
      ["Simplicity (Prägnanz)", "The simplest interpretation", "Simple shapes and icons (IxDF)"],
      ["Closure", "A complete shape with the gaps filled in", "Logos and icons, carousel items peeking from the edge (NN/g)"],
      ["Figure-ground", "Distinguishing front (figure) from back (ground)", "Darkening or blurring what's behind when a window opens (The Decision Lab)"],
      ["Continuity", "Smoothly continuing lines and paths", "Single-row navigation (The Decision Lab), progress bars (IxDF)"],
      ["Common fate", "Moving together", "Expanding menus (The Decision Lab), lists that appear in the same direction (IxDF)"],
      ["Symmetry", "Being placed symmetrically", "Google's home page on a central axis (IxDF)"],
    ],
  },
  usage: [
    "Principles can also compete. Proximity can beat similarity of color or shape, and borders (common region) can beat proximity and similarity (NN/g). Which one wins when several act together still leaves much room for research (The Decision Lab).",
    "Whole and parts: Koffka's words are \"The whole is other than the sum of the parts\" (IxDF, The Decision Lab). IxDF distinguishes this from Aristotle's \"the whole is greater than the sum of the parts\" — in Gestalt, the whole is different from its parts and may even be completely unrelated to them.",
    "Know the limits too: there is criticism that the principles only describe the fact 'that' we group, not 'why', and the point that overusing them, as with an overly symmetrical screen, can actually harm the experience (The Decision Lab).",
    "Grouping is something you see, so it does not reach screen readers. Build the visible groups and relationships the same way in structure too, with lists, fieldsets and headings (WCAG 1.3.1).",
  ],
  confusables: [
    { slug: "proximity", diff: "Proximity is one grouping principle (being close); Gestalt principles is the name for the whole set of perceptual principles, including proximity." },
    { slug: "similarity", diff: "Similarity is one principle where things that look alike are grouped; Gestalt principles are the collection of such principles." },
    { slug: "common-region", diff: "Common region is one principle where things inside the same boundary are seen as one group; it was not on the original Gestalt list and was added later (NN/g)." },
    { slug: "uniform-connectedness", diff: "Connectedness is one principle that groups things joined by lines and the like; Gestalt principles are the whole collection." },
    { slug: "pragnanz", diff: "Prägnanz is the tendency to see things in their simplest interpretation. Laws of UX calls the phenomenon of people perceiving objects as organized patterns Prägnanz, and writes that the grouping principles emerged to explain it — this dictionary places it as one of the Gestalt principles." },
    { slug: "closure", diff: "Closure is one principle of filling in gaps to see a complete shape; Gestalt principles are the collection." },
    { slug: "figure-ground", diff: "Figure-ground is one principle that separates front from back; Gestalt principles are the collection." },
    { slug: "continuity", diff: "Continuity is one principle of seeing things as continuing along lines and paths; Gestalt principles are the collection." },
    { slug: "common-fate", diff: "Common fate is one principle that groups things moving together; Gestalt principles are the collection." },
    { slug: "symmetry", diff: "Symmetry is one principle that groups things placed symmetrically; Gestalt principles are the collection." },
  ],
  wrong: [
    { text: "Style it in a Gestalt style", why: "Gestalt is not a decorative style but a set of perceptual principles. You need to say what should look like one group (spacing, shape, boundary)." },
    { text: "Put a border around every element", slug: "common-region", why: "You end up overusing common region. Borders where whitespace alone already shows the grouping just add clutter (NN/g)." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a perceptual principle. On screen it shows up as spacing (gap, margin), shared appearance (color, shape, size), borders and backgrounds, connecting lines, motion and alignment.",
      "Build the visible groups in the HTML structure too — ul/li, fieldset/legend, a section with a heading.",
    ],
    aria: [
      "Visible groups and relationships must also be programmatically determinable (WCAG 1.3.1) — lists, group names (legend, role=group + aria-labelledby).",
      "Do not signal groups by color alone (WCAG 1.4.1).",
    ],
    keyboard: ["No key interaction. This dictionary's note: keep the Tab order moving between the visible groups without mixing them up (focus order is WCAG 2.4.3)."],
  },
};

export default term;
