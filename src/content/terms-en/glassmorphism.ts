import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "glassmorphism",
  tagline: "A translucent, glass-like surface with a blurred view of what's behind",
  summary:
    "A visual style that creates depth with translucent panels through which the background shows blurred. NN/g calls it \"a visual-design style that utilizes different levels of translucency to create depth and contrast between foreground and background elements, mimicking frosted glass\", and says the two things that create that translucency are opacity and background blur. IxDF also describes it as \"a frosted glass effect, where backgrounds are blurred behind semi-transparent panels\", and writes that it spread widely after macOS Big Sur in 2020. Design systems call it a material instead of this name — Fluent's Acrylic is \"a semi-transparent material that replicates the effect of frosted glass\". On the web, you give a translucent background CSS backdrop-filter: blur() (IxDF, MDN).",
  table: {
    head: ["What you adjust", "Raising it", "Source"],
    rows: [
      ["Opacity (the fill of the background)", "Less of what's behind shows through", "NN/g: the more opaque, the less of the content behind is visible"],
      ["Background blur", "What's behind gets more smeared and harder to make out", "NN/g: at 30% white opacity with a 25px blur, edges remain somewhat visible; raised to 100px, the elements behind blend together"],
      ["Subtle borders and gradients", "Look like thickness and light reflection", "NN/g: for adding depth on solid-color backgrounds"],
    ],
  },
  usage: [
    "NN/g says it is prominent in Apple's and Microsoft's design systems, where it is used to highlight or contain specific parts of the interface over complex backgrounds. Fluent says to use Acrylic for surfaces that appear briefly and close when you click outside, such as popovers and menus.",
    "Always check text contrast — because it is translucent, text can fall over multiple colors and become hard to read (NN/g). The more complex the background (video, photos, motion), the stronger the blur (NN/g 'More Blur Is Better').",
    "IxDF says adding subtle borders and subtle shadows brings out the depth, but they should not overpower the transparency and blur effects.",
    "Apple HIG says to consider placing a dark dimming layer at 35% opacity under transparent Liquid Glass (clear) over bright backgrounds.",
  ],
  confusables: [
    { slug: "neumorphism", diff: "Glassmorphism is a translucent panel that shows what's behind (transparency + background blur). Neumorphism is a style where a panel the same color as the background seems to pop out of or press into it through light and dark shadows; nothing shows through (IxDF, CSS-Tricks)." },
    { slug: "backdrop", diff: "A backdrop is a layer that covers the rest of the screen behind a modal. Glassmorphism is a style where the panel itself shows what's behind it blurred. Both use the word 'backdrop' (the ::backdrop pseudo-element, the backdrop-filter property), but they are different things — ::backdrop is a viewport-sized box rendered immediately beneath an element shown in the top layer (MDN). If you want to blur that layer, you can also give dialog::backdrop a backdrop-filter (this dictionary's note)." },
    { slug: "material", diff: "Material is the umbrella name design systems use for the texture of a surface (opaque Solid and Mica, translucent Acrylic, Liquid Glass, etc.). Glassmorphism is a style name for the translucent material among them through which the background shows blurred (NN/g: the name design systems use is material)." },
    { slug: "css-filter", diff: "CSS filter blurs or recolors the element itself (text, images). What glassmorphism uses is backdrop-filter, which applies effects to the area behind the element (MDN)." },
    { slug: "blend-mode", diff: "A blend mode doesn't blur; it mixes the colors above and below by arithmetic (multiply, screen, etc.). Glassmorphism makes what's behind show through with a translucent background + background blur." },
    { slug: "opacity", diff: "Opacity is a single value for how much of what's behind is hidden; glassmorphism is a style that adds background blur to it — lowering opacity alone lets what's behind show through sharply (NN/g)." },
    { slug: "gradient", diff: "A gradient is an image of continuously changing color. NN/g says glass panels gain depth in front of gradients and complex backgrounds, and that lines and gradients can also be added to the panel for depth and contrast." },
  ],
  wrong: [
    { text: "Make the card semi-transparent", why: "Lowering opacity alone lets the background show through sharply, making the text hard to read. To look like frosted glass, also ask for background blur (backdrop-filter: blur) (NN/g: the two are opacity and background blur)." },
    { text: "Give the card filter: blur so it looks like glass", slug: "css-filter", why: "filter blurs the card itself (including its text). What blurs what's behind is backdrop-filter." },
    { text: "Make a glass card with neumorphism", slug: "neumorphism", why: "Neumorphism is a different style that gives a panel the same color as the background two shadows." },
  ],
  anatomy: {
    markup: [
      "A translucent background (a color with alpha, e.g. rgba or color-mix) + backdrop-filter: blur(…) (IxDF). backdrop-filter applies effects to the area behind the element, so it only shows if the element or its background is transparent or translucent (MDN).",
      "This dictionary's note: for environments without support, switch to an opaque background in @supports not (backdrop-filter: blur(1px)).",
    ],
    aria: [
      "Check that text and icons meet contrast requirements even over the background showing through (NN/g, IxDF). Apple HIG says the appearance of Liquid Glass can change with the system's Reduce Transparency and Increase Contrast settings.",
      "On the web, the prefers-reduced-transparency media query detects the device setting to reduce transparent or translucent layer effects — this helps contrast and readability for some users (MDN, experimental with limited support).",
    ],
    keyboard: ["It is a style, so keyboard behavior does not change. Make the focus outline on a translucent panel visible at 3:1 or more against the background too (this dictionary's note)."],
  },
};

export default term;
