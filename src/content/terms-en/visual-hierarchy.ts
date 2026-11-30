import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "visual-hierarchy",
  tagline: "Order things with size, contrast and grouping so the important reads first",
  summary:
    "Arranging the elements of a screen so the eye reads them in the intended order of importance. NN/g defines it as \"the organization of the design elements on the page so that the eye is guided to consume each design element in the order of intended importance,\" and IxDF as \"the principle of arranging elements so that people instantly recognize their order of importance on a screen or page.\" NN/g names three means of creating it: color and contrast, scale, and grouping.",
  usage: [
    "Color and contrast: what creates hierarchy is not color itself but the contrast in lightness and saturation with the surroundings and background. Use bright colors for important things and less saturated colors for less important ones, and reserve warm bright colors like red for warnings and errors. Type contrast such as bold and italic is also used. Don't convey hierarchy with color alone (NN/g).",
    "Scale: bigger things are noticed first. NN/g recommends no more than three sizes — small, medium, large (web example: body 14–16px, subheadings 18–22px, headings up to 32px) — and no more than two elements made large. Contrast variations too, no more than three in a complex design — emphasize everything and nothing stands out (NN/g).",
    "Grouping: group with white space (proximity), and if that isn't enough, add borders or backgrounds (common region). An element with plenty of white space around it is seen as one group and gets more attention (NN/g).",
    "How to check: squint or blur the screen (NN/g examples: 5, 10, 20px) to reveal what is emphasized. Not just the frame but the actual content that will fill it (such as strongly colored photos) also changes the hierarchy (NN/g). IxDF writes that people in Western cultures scan in an F-pattern or Z-pattern, and says to put the key things on that path.",
  ],
  confusables: [
    { slug: "preattentive-attributes", diff: "Preattentive visual properties are the materials — color, size, position and the like — perceived before you search; visual hierarchy is the arrangement that uses those materials to set the reading order of many elements. This dictionary's note." },
    { slug: "f-pattern", diff: "The F-shaped pattern is the gaze path people take when scanning text-heavy screens (NN/g sees it as an outcome to avoid); visual hierarchy is the designer setting the reading order with size, contrast and grouping. IxDF writes to put the key things on the F and Z paths." },
    { slug: "button", diff: "A button is a UI component you press, and visual hierarchy is the principle that decides which of several buttons is seen first. This dictionary's note: fill the accent color in only one primary button, and lower the rest to outlined and text buttons." },
    { slug: "visual-interference", diff: "Visual interference is a dark pattern that arranges hierarchy against the user — the FTC calls it 'False Hierarchy' (steering toward a particular choice with contrasting prominence)." },
    { slug: "elevation", diff: "Elevation is one way of creating hierarchy by raising surfaces along the z-axis — Fluent says height increases visual weight to create clear hierarchy." },
    { slug: "type-scale", diff: "A type scale is a predefined table of steps of type size difference, and visual hierarchy is the principle that uses those steps to decide what is read first (Material 3: roles and sizes create clear hierarchy)." },
    { slug: "font-weight", diff: "Weight is one of the materials that create hierarchy — Carbon says that at the same size the bolder one is always more emphasized, but a light weight that is much larger can rank higher in the hierarchy than a bold one." },
    { slug: "visual-contrast", diff: "Contrast (the visual principle) is the material that makes different things look different, and visual hierarchy uses such materials to set the viewing order — NN/g lists the two side by side as separate principles." },
    { slug: "staging", diff: "Staging is the animation principle of deciding where to look now through motion, while visual hierarchy divides the importance of a still screen with size, color and position — this dictionary's note. Smashing Magazine says staging uses light, color, composition and motion together." },
  ],
  wrong: [
    { text: "Make every button big in the accent color", why: "Emphasize everything and nothing stands out — the hierarchy disappears (NN/g)." },
    { text: "Distinguish importance by color only", why: "The hierarchy is invisible to people who have trouble telling colors apart. Also use size, weight and position (NN/g)." },
  ],
  anatomy: {
    markup: [
      "It's not a UI component but an arrangement principle. On screen it shows up as differences in type size steps, contrast, and white space and grouping.",
      "Make the structure match the visible hierarchy: the most important heading is h1, below it h2 and h3, without skipping heading levels.",
    ],
    aria: ["Match the visible order with the reading order (DOM) (WCAG 1.3.2). Headings made only with size and weight aren't heard as headings by screen readers, so use heading elements (WCAG 1.3.1)."],
    keyboard: ["There is no keyboard interaction. This dictionary's note: the Tab order also follows the visible order of importance."],
  },
};

export default term;
