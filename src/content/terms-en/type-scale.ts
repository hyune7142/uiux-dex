import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "type-scale",
  tagline: "The set of font size steps used across a product",
  summary:
    "The steps of font size (and line height) decided on for use across a product. Material 3 says \"A type scale is a selection of type styles used across a product to ensure consistency\", and provides 15 baseline steps from Display Large to Label Small plus 15 emphasized steps with heavier weight — a single product doesn't use every step. GOV.UK calls it \"a collection of font sizes and line heights that underpin all of the typographic styles\", and says that if a new style is needed, it should fit a point on the scale. How the steps are set differs by source: Carbon uses a single formula starting at 12px, and A List Apart's modular scale multiplies and divides by a ratio (e.g. the golden ratio 1.618).",
  kinds: {
    parent: "Ways to build the steps",
    children: [
      { name: "Steps set in a table (ramp)", note: "The design system writes down the size and line height of each step — Material 3, Fluent's 'type ramp', GOV.UK" },
      { name: "Steps built with a formula", note: "Carbon: Xn = Xn-1 + {INT[(n-2)/4] + 1} × 2, y₀ = 12px → 12·14·16·18·20·24·28·32…" },
      { name: "Steps built with a ratio (modular scale)", note: "A List Apart: \"a sequence of numbers that relate to one another in a meaningful way\" — multiply and divide a base number by a ratio (10 × 1.618 = 16.18 …)" },
    ],
  },
  table: {
    head: ["Source", "Steps", "Example"],
    rows: [
      ["Material 3", "15 baseline + 15 emphasized (Display · Headline · Title · Body · Label × L · M · S)", "Emphasized steps have heavier weight"],
      ["Fluent 2 (web)", "Caption 2 10/14px … Body 1 14/20px … Display 68/92px", "Size/line height in pairs"],
      ["GOV.UK (large screens)", "80 · 48 · 36 · 27 · 24 · 19 · 16px", "Line heights are all multiples of 5px — on small screens the large steps shrink (48 → 32px)"],
      ["Carbon", "12 · 14 · 16 · 18 · 20 · 24 · 28 · 32 · 36 · 42 · 48 · 54 · 60 · 68 · 76 · 84 · 92px", "Calculated with a single formula"],
    ],
  },
  usage: [
    "Don't create new font sizes ad hoc; pick from the steps of the scale (GOV.UK: new styles also fit a point on the scale).",
    "GOV.UK's scale changes with screen size — wider than the tablet breakpoint (640px), the large-screen scale applies.",
    "web.dev: putting a typographic scale in your design system makes it easier to establish hierarchy.",
  ],
  confusables: [
    { slug: "text-style", diff: "A type scale is the size steps (a row of numbers), while a text style is one of those steps bundled with weight, line height and use (heading, body) and given a name. In Material 3, the scale is itself the collection of styles, so the two overlap." },
    { slug: "visual-hierarchy", diff: "Visual hierarchy is the principle of deciding what people see first, and a type scale is the set of steps that predefines the font size differences within it (Material 3: it creates a hierarchy with clear roles and sizes)." },
    { slug: "rem-font-size", diff: "rem is the relative unit for writing a type scale's steps — GOV.UK shows the scale in px, but outputs CSS in rem and em." },
    { slug: "spacing-scale", diff: "A spacing scale is the steps of empty space sizes, and a type scale is the steps of font sizes — Carbon says its spacing scale pairs with its type scale." },
    { slug: "golden-ratio", diff: "The golden ratio (about 1.618) is one candidate ratio for building type scale steps (A List Apart's modular scale)." },
  ],
  wrong: [
    { text: "Headings big, body text small", why: "With no number of steps or size difference given, sizes end up different on every screen. Say a base size and a ratio (or a table of steps)." },
    { text: "Make text styles", slug: "text-style", why: "You get styles that bundle not just size steps but weight, line height and names (heading, body). If you only want the size system, say 'type scale'." },
  ],
  anatomy: {
    markup: ["Define the steps as CSS variables: --step-0: 1rem; --step-1: 1.25rem; … (this dictionary's note). GOV.UK outputs CSS in relative units like rem and em so text scales well when zoomed."],
    aria: ["Looking big doesn't make something a heading — mark up headings with h1–h6 and let the steps set only the appearance (this dictionary's note; Atlassian: use the correct heading level)."],
    keyboard: ["It's a font size system, so keyboard behavior doesn't change."],
  },
};

export default term;
