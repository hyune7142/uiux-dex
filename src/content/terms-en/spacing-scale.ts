import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "spacing-scale",
  tagline: "Setting the usable spacing values as a few fixed steps",
  summary:
    "A list that sets, as a few steps, the spacing values you can use between elements and for inner padding. Atlassian calls it \"a limited set of space values that can be used to lay out UI elements in a consistent way\" and has 0–80px in multiples of an 8px base unit (space.200 = 200% of the base unit = 16px). Carbon says \"Spacing is the negative area between elements and components. It is commonly controlled in code with margin and padding.\", has steps in multiples of 2, 4 and 8 ($spacing-01 2px to $spacing-13 160px), and says to avoid values outside the steps where possible. Fluent has a 'Global spacing ramp' with a 4px base unit, and GOV.UK has two: a responsive scale that changes with screen size and a static scale.",
  table: {
    head: ["Source", "Base unit", "Example steps"],
    rows: [
      ["Atlassian", "8px", "2 · 4 · 6 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80px (space.025 to space.1000)"],
      ["Carbon", "Multiples of 2, 4 and 8", "2 · 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 160px"],
      ["Fluent", "4px (2, 6 and 10 are exceptions for aligning icons)", "0 · 2 · 4 · 6 · 8 · 10 · 12 · 16 · 20 · 24 · 28 · 32 …"],
      ["GOV.UK", "(no named unit — all values are multiples of 5)", "0 · 5 · 10 · 15 · 20 · 25 · 30 · 40 · 50 · 60px (steps 0–9) — the responsive scale gets smaller on small screens from step 4 up"],
    ],
  },
  usage: [
    "When setting spacing, use the scale's tokens instead of writing pixels directly (Atlassian: space tokens instead of raw pixels or rem).",
    "Atlassian's uses: 0–8px between small icons and text and inside small components, 12–24px for button padding and vertical spacing inside cards, 32–80px between page sections.",
    "Carbon: values outside the steps only as exceptions; dividing the page by percentages (1/2, 1/3) is fine.",
  ],
  confusables: [
    { slug: "base-unit", diff: "The base unit is the single base number (8px, 4px) the scale is built from, and the spacing scale is the list of actual values built as its multiples (Atlassian: the base unit determines the scale)." },
    { slug: "type-scale", diff: "A type scale is steps of type size, and a spacing scale is steps of empty-space size — Carbon says the spacing scale pairs with the 2x grid and the type scale." },
    { slug: "whitespace", diff: "White space is the concept of empty space, and a spacing scale is a list of values predefined for that empty space." },
    { slug: "responsive-spacing", diff: "Responsive spacing is the rule of picking different steps of the scale depending on screen size — Carbon: the token values stay the same, and you skip one or two steps at breakpoints." },
    { slug: "stack", diff: "A stack is a layout container that picks one spacing value and puts it evenly between children, and a spacing scale is the list of spacing values you can use." },
  ],
  wrong: [
    { text: "Make the spacing nice and roomy", why: "Values get set differently for each element. Name the scale (the list of steps) and which step to use where." },
  ],
  anatomy: {
    markup: ["Keep them as CSS variables (--space-4: 1rem) or design tokens and use them for margin, padding and gap (Carbon: spacing is controlled with margin and padding)."],
    aria: ["Spacing itself doesn't appear in the accessibility tree. Look at spacing between pressable elements together with minimum touch target guidelines (this dictionary's note)."],
    keyboard: ["They're layout values, so keyboard behavior doesn't change."],
  },
};

export default term;
