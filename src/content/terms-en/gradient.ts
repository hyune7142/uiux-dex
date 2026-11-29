import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "gradient",
  tagline: "An image in which two or more colors blend gradually",
  summary:
    "A surface where two or more colors change gradually from one to the next. MDN describes the gradient as \"a special type of <image> that consists of a progressive transition between two or more colors\", and writes that it has no intrinsic size and matches the size of the element it applies to. web.dev also says \"A gradient is an image and can be used anywhere images can be used\", and that it is made with CSS colors, numbers and angles instead of an image file. CSS-Tricks covers three types — linear, radial and conic — and repeating gradients. That is why it goes in background(-image), not background-color.",
  kinds: {
    parent: "Gradients (MDN)",
    children: [
      { name: "Linear (linear-gradient)", note: "Colors change along an imaginary line — angle or direction (to right, etc.)" },
      { name: "Radial (radial-gradient)", note: "Colors change spreading outward from a central point — circle or ellipse" },
      { name: "Conic (conic-gradient)", note: "Colors change rotating around a central point — like a pie chart" },
      { name: "Repeating (repeating-…)", note: "Repeats the gradient until the area is filled — stripes" },
    ],
  },
  usage: [
    "Used for hero backgrounds, dark overlays that keep text on images readable (transparent → black), progress bars and charts (this dictionary's note).",
    "CSS-Tricks: gradients, like background-color, need to account for the contrast between text and background — so that all the colors in the gradient and the transitions between them do not affect the legibility of content on top.",
    "MDN: so that no unwanted gray creeps in when color and opacity change together, gradients are interpolated in a premultiplied-alpha color space (with an exception for transparent in older browsers).",
    "Sources differ on use: GOV.UK says to avoid shadows and gradients in illustrations unless they show an object's features or overlap, and NN/g says neobrutalism builds structure with thick borders and lines without relying on gradients or shadows (when shadows are used, solid shadows with no blur). On the other hand, NN/g says lines and gradients can be added to glassmorphism to give depth and contrast.",
  ],
  confusables: [
    { slug: "glassmorphism", diff: "Glassmorphism is a style of semi-transparent panels with a blurred view of what is behind, and a gradient is an image of blending colors. NN/g says glass panels gain depth when placed in front of gradients or complex backgrounds, and that lines and gradients can also be added to the panel itself for depth and contrast." },
    { slug: "hsl", diff: "HSL is a way of writing one color, and a gradient is an image painted by joining several colors. The colors at a gradient's ends can be written in HSL." },
  ],
  wrong: [
    { text: "background-color: linear-gradient(…)", why: "A gradient is an image, not a color (MDN, web.dev). It does not go in background-color; use background or background-image." },
    { text: "Add a colorful gradient", why: "Type (linear, radial, conic), direction, colors and the contrast of text on top are missing, so you easily get a hard-to-read background (CSS-Tricks: contrast across all colors and transitions)." },
  ],
  anatomy: {
    markup: [
      "background-image: linear-gradient(135deg, #1e3a8a, #6d28d9) / radial-gradient(circle at top, …) / conic-gradient(from 0deg, …).",
      "Set positions with color stops: linear-gradient(red 0%, blue 70%) — overlapping stops create a hard edge (this dictionary's note).",
    ],
    aria: ["Check text on a gradient at the point with the worst contrast (CSS-Tricks). CSS-Tricks also says to keep people sensitive to motion in mind when animating gradients — stopping it under prefers-reduced-motion is this dictionary's note."],
    keyboard: ["It is a background image, so keyboard behavior does not change."],
  },
};

export default term;
