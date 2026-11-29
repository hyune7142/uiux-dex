import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "neumorphism",
  tagline: "A panel the same color as the background, seemingly raised or pressed in",
  summary:
    "A visual style that gives an element the same (or nearly the same) color as the background both a light shadow and a dark shadow, so it looks as if it softly protrudes from or is pressed into the background. IxDF describes it as a design trend that \"combines elements of skeuomorphism and minimalism to create user interfaces (UIs) that appear soft and almost 3D\", and says the name comes from \"New skeuomorphism\" and that it is also called \"soft UI\" because of its low contrast. CSS-Tricks says the name was coined in a December 2019 UX Collective article, and explains that the core of it is \"two shadows: a light shadow and a dark shadow\". Both sources criticize it for accessibility problems caused by low contrast.",
  kinds: {
    parent: "Neumorphism",
    children: [
      { name: "Raised (convex)", note: "Two outer shadows — looks lifted above the background (CSS-Tricks)" },
      { name: "Pressed (concave)", note: "inset shadow — looks pressed into the background, used to show a pressed state (CSS-Tricks)" },
    ],
  },
  usage: [
    "CSS-Tricks says static cards and containers without interaction states (hover, pressed, focus) or validation states (error, success, disabled) suit this effect best.",
    "Used on buttons, inputs and progress bars, everything looks similar and it's hard to tell what can be pressed (CSS-Tricks 'Everything looks like a button!').",
    "Because it has to match the background color, it's hard to make a primary button stand out in a different color (CSS-Tricks). IxDF says it is mostly tried in concept designs rather than large services.",
    "Shadows and rounded corners take up more inner and outer spacing, and on small elements the effect swallows the element (CSS-Tricks).",
  ],
  confusables: [
    { slug: "glassmorphism", diff: "Neumorphism creates dimension with two shadows on a panel of background color that nothing shows through. Glassmorphism creates depth by showing the background blurred behind a translucent panel." },
    { slug: "skeuomorphism", diff: "Skeuomorphism imitates real objects (trash cans, bookshelves) to teach how to use things. Neumorphism takes its name from it (New skeuomorphism) but does not imitate objects; it only gives a minimal panel soft shadows (IxDF)." },
    { slug: "shadow", diff: "A shadow is the basic means of expressing depth. Neumorphism is a specific style that layers two shadows, light on one side and dark on the opposite (or uses inset), so the panel looks continuous with the background (CSS-Tricks)." },
  ],
  wrong: [
    { text: "Make all buttons and inputs neumorphic", why: "CSS-Tricks says that used on elements with many states, everything looks like a button and it's hard to tell where to press. Use it only on static cards." },
    { text: "Neumorphism with a single shadow under the card", slug: "shadow", why: "A single shadow usually just makes a floating card. The core of neumorphism is two shadows, one light and one dark, plus a fill the same color as the background." },
  ],
  anatomy: {
    markup: [
      "Give box-shadow two values separated by a comma: a dark color on one side and a light color on the opposite side (with opposite offset signs). Make the fill the same as or close to the parent background (CSS-Tricks).",
      "Adding inset gives a pressed-in shape, and a subtle gradient makes a convex or concave surface (CSS-Tricks).",
    ],
    aria: ["CSS-Tricks calls color contrast \"perhaps the biggest drawback to neumorphism\", and IxDF writes that it is criticized for usability and accessibility problems because of its subtle contrast. Don't distinguish an element's boundary or state with shadows alone; add a border or text with at least 3:1 against adjacent colors (this dictionary's note — based on WCAG 1.4.11)."],
    keyboard: ["It is a style, so keyboard behavior does not change. A focus indicator made only of a shadow change is hard to see, so draw a distinct focus outline separately (this dictionary's note)."],
  },
};

export default term;
