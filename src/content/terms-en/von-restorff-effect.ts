import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "von-restorff-effect",
  tagline: "Among similar things, the one that differs is the one remembered",
  summary:
    "The phenomenon where, among similar items, the one item with a different quality is remembered better. Also called the 'isolation effect'. German psychologist Hedwig von Restorff (1933) showed that a mixed-in item, like one letter in a list of numbers or one number in a list of letters, is recalled better.",
  usage: [
    "In the original study, the different item was remembered well even when it was early in the list (before it was yet known to be 'different') — meaning it isn't simply that it draws the eye, but that the contrast with its surroundings itself helps memory (Hunt, 1995).",
    "On screen, put only the one primary button in the accent color, make only the one recommended plan in a pricing table different, or give only the one important warning a different shape (Laws of UX).",
    "Emphasize everything and nothing is emphasized — one emphasis per screen. Don't make it different by color alone; change the shape, text or icon too so it's visible to people who have trouble telling colors apart (WCAG 1.4.1). When making it pop with motion, follow the reduced-motion setting.",
  ],
  confusables: [
    { slug: "peak-end-rule", diff: "The peak–end rule is that the peak and end 'moments' of one experience shape its evaluation, and the von Restorff effect is that among several 'items', the one that differs is remembered." },
    { slug: "aesthetic-usability-effect", diff: "The aesthetic–usability effect is feeling that a whole screen that looks good is easy to use, and the von Restorff effect is making one thing different within it so it stays in the eye and in memory." },
    { slug: "badge", diff: "A badge is a small number or status marker UI attached to an icon's corner, and the von Restorff effect is the principle that explains why 'the one thing that's different', like a badge, stays in the eye and in memory." },
    { slug: "similarity", diff: "Similarity is that things that look alike are seen as one group, and the von Restorff effect is that within that group, the one that differs stays in the eye and in memory." },
    { slug: "banner-blindness", diff: "Banner blindness is the phenomenon where, if the 'difference' looks like an ad, people actually skip it, and the von Restorff effect is that the one thing that's different is remembered. Styling it differently can backfire (NN/g)." },
    { slug: "preattentive-attributes", diff: "Preattentive visual properties are qualities like color, shape, length and position that are perceived before you search, and the von Restorff effect is that the one thing that's different is remembered better. This dictionary's note: make it different through a preattentive property, and that one thing catches the eye first." },
    { slug: "selective-attention", diff: "Selective attention is the process of looking only at things relevant to a goal, and the von Restorff effect is the phenomenon that the one thing that's different is remembered. Laws of UX groups the two as related concepts." },
    { slug: "visual-interference", diff: "Visual interference is a dark pattern that concentrates attention on one side to draw the eye away from the other side, like fees and conditions (FTC Misdirection). That it's a form that abuses the principle that the one thing that's different stands out is this dictionary's note." },
  ],
  wrong: [
    { text: "Make every button stand out", why: "If everything is different, nothing is different. Emphasis works only when there's just one." },
    { text: "Put a notification number on the recommended plan", slug: "badge", why: "You get a numeric badge on an icon's corner. To make only one look different, change the shape, color and tag together." },
  ],
  anatomy: {
    markup: [
      "Not a UI component but a perception and memory principle. On screen it appears as a different color on just one (bg-accent), size (scale, font-size), border, tag or icon.",
      "Keep the emphasized one and the rest in the same structure (<li>, <article>) and change only the appearance.",
    ],
    aria: [
      "Visual emphasis isn't conveyed to screen readers — put text like 'Recommended' in the name, or announce it with aria-describedby.",
      "At least 3:1 contrast between the accent color and the background (WCAG 1.4.11), and don't distinguish by color alone (WCAG 1.4.1).",
    ],
    keyboard: ["There is no keyboard interaction. If the emphasized item is the primary action, put it in a natural place in the Tab order too, and don't let the focus ring get lost in the emphasis styling."],
  },
};

export default term;
