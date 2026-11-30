import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "opacity",
  tagline: "How much of what's behind is hidden, from 0 to 1",
  summary:
    "The degree to which an element or color hides what's behind it. MDN says \"Opacity is the degree to which content behind an element is hidden, and is the opposite of transparency\", and uses values from 0 (fully transparent) to 1 (fully opaque). USWDS says \"Opacity tokens set the opacity (or transparency) of an item in increments of 10%\" (0, 0.1 … 1), and Atlassian says \"Alpha colors have varying levels of transparency or opacity. Transparency helps UI adapt to different background colors and elevations.\" Material 3 shows states with a translucent layer of the same color (state layers, hover +8% and so on).",
  kinds: {
    parent: "Two ways to apply opacity (MDN)",
    children: [
      { name: "The whole element — opacity", note: "Text and children become transparent along with it (a child can't separately be more opaque)" },
      { name: "Color only — the alpha channel", note: "Like background: rgb(0 0 0 / 40%), only the background becomes transparent and the text stays as it is" },
    ],
  },
  usage: [
    "To let only the background show through, use a color with alpha instead of opacity — MDN: opacity applies to the element as a whole, including its contents.",
    "Used on surfaces that let what's behind show through slightly or cover it, such as glassmorphism, scrims (backdrops) and state layers.",
    "MDN: even at opacity 0 the element stays in the DOM and receives pointer events, and if it's in the tab order it receives focus too — to hide it, use another method as well.",
    "Atlassian's token list: opacity.disabled is applied to images in a disabled state, and opacity.loading to content underneath a loading indicator.",
  ],
  confusables: [
    { slug: "glassmorphism", diff: "Glassmorphism is a style that adds background blur (backdrop-filter) to opacity. Lowering opacity alone lets what's behind show through sharply, so it doesn't look like glass (NN/g: both are needed together)." },
    { slug: "color-contrast", diff: "Lowering opacity blends text and background, so contrast drops. MDN says that if you changed text opacity, measure contrast again using the \"opacity-adjusted\" colors." },
    { slug: "interaction-state-color", diff: "Interaction state colors are the rule for changing color with interaction, and opacity is one of the materials for implementing that rule (Material 3 state layers)." },
  ],
  wrong: [
    { text: "Give the card opacity 0.7 to make it translucent", why: "MDN: opacity applies to the whole element (text included). To make only the background transparent, ask for a background color with alpha." },
    { text: "Hide it with opacity 0", why: "MDN: even when invisible it receives pointer events, and if it's in the tab order it receives keyboard focus too. To really hide it, ask for hidden or display: none as well." },
  ],
  anatomy: {
    markup: ["opacity: 0.4 (the whole element) / background: rgb(0 0 0 / 40%) (background only) / color-mix(in srgb, color 40%, transparent) (this dictionary's note). USWDS tokens come in steps of 0.1."],
    aria: ["MDN: if you change text opacity you must measure contrast with the resulting colors, and WCAG requires 4.5:1 for body text and 3:1 for large text."],
    keyboard: ["An element with opacity: 0 still receives focus if it's in the tab order (MDN) — make sure focus doesn't go somewhere invisible."],
  },
};

export default term;
