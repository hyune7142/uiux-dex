import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "preattentive-attributes",
  tagline: "Color, shape, length and position that stand out before you search",
  summary:
    "Visual attributes that are perceived very quickly without fully engaging attention. NN/g calls the processing by which one longer line among lines of the same length will \"pop out\" without needing a search preattentive processing, and gives length, area, angle, 2D position and color as examples. IxDF, following Colin Ware's *Information Visualization: Perception for Design*, divides them into four groups — color, form, movement and spatial position — and writes that they are processed in under 500 milliseconds without conscious effort.",
  table: {
    head: ["Attribute (IxDF, Ware)", "Details", "Use"],
    rows: [
      ["Color", "Hue, saturation and lightness (intensity)", "Separating categories or making one thing stand out — not suited to showing size or order (NN/g)"],
      ["Form", "Length, size, shape, orientation, curvature, added marks, numerosity, spatial grouping, etc.", "Length is accurate for comparing quantities (NN/g)"],
      ["Movement", "Flicker, motion", "Draws attention but quickly becomes annoying and distracting (IxDF)"],
      ["Spatial position", "2D position, stereoscopic depth, convex/concave", "2D position is accurate for comparing quantities (NN/g)"],
    ],
  },
  usage: [
    "Not all attributes are equal. One large square stands out immediately, but people are poor at judging how large it is. Length and 2D position, on the other hand, are compared accurately, so bar charts, line charts and scatter plots read quickly. Pie charts, donuts and gauges, which rely on area and angle, make it hard to read quantities quickly and accurately (NN/g, Cleveland & McGill 1985).",
    "Color is powerful but has no order, so don't use it to show numeric values. Some people have trouble telling colors apart (NN/g: up to 4.5% of the general population), so use color as a secondary cue that supports shape and grouping (NN/g, WCAG 1.4.1).",
    "Movement draws attention well but easily becomes annoying, and it has been overused in ads (IxDF). There is no consensus on which combination of attributes works best, so test with users (IxDF).",
    "Applied to choosing charts: NN/g says we are very good at comparing lengths and also estimate 2D position accurately — so for comparing quantities, bars (length) and scatter plots (position) beat pies (angle).",
  ],
  confusables: [
    { slug: "von-restorff-effect", diff: "The Von Restorff effect is that the one thing that differs is better remembered ('memory'), while preattentive attributes are properties like color, shape, length and position through which that difference is 'perceived' before you search. This dictionary's note: if you make something differ by a preattentive attribute, that one thing gets noticed first." },
    { slug: "badge", diff: "A badge is a small number or status UI in the corner of an icon, and preattentive attributes are properties like color, shape and position that make that indicator noticeable before you search. This dictionary's note: a badge should stand out not only by color but also by shape and position." },
    { slug: "visual-hierarchy", diff: "Visual hierarchy is arranging several elements so they are read in order of importance, and preattentive attributes are the materials (color, size, position) that create that order. This dictionary's note." },
  ],
  wrong: [
    { text: "Mark slow servers just in red", why: "With color alone, people who have trouble telling colors apart can't see it. Change the shape or text as well (WCAG 1.4.1, NN/g)." },
    { text: "Show the response time comparison as a donut chart", why: "Area and angle make it hard to read quantities quickly and accurately. Length and position (bars, lines) are better (NN/g)." },
  ],
  anatomy: {
    markup: ["It is not a UI component but a property of perception. On screen it appears as differences in color, shape, size, length and position — use it only on the one thing you want to stand out."],
    aria: [
      "A difference that stands out visually isn't conveyed to screen readers, so give the same meaning in text as well (labels, status text).",
      "WCAG 1.4.1: don't convey information by color alone. Meaningful graphics need at least 3:1 contrast against the background (WCAG 1.4.11).",
    ],
    keyboard: ["There is no key interaction."],
  },
};

export default term;
