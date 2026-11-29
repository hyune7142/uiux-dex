import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "primary-color",
  tagline: "Primary where emphasis matters most, secondary where it is less urgent",
  summary:
    "Color roles divided by degree of emphasis. Material 3 says the primary role is for key actions and elements that need the \"most emphasis, like a FAB\" (e.g. a new-message FAB); the secondary role is for elements that need neither immediate attention nor emphasis, such as the \"selected state of a navigation icon or a dismissive button\"; and the tertiary role is for small elements that need special emphasis but not immediate attention, such as a \"badge or notification\". USWDS divides theme colors into base, primary, secondary, accent-warm and accent-cool, and treats the primary, secondary and accent colors as roughly a 60/30/10 ratio (the neutral base colors are outside this ratio). Carbon writes that \"The core blue family serves as the primary action color across all IBM products and experiences.\"",
  kinds: {
    parent: "Colors by degree of emphasis (Material 3)",
    children: [
      { name: "Primary", note: "Key actions and elements that need the most emphasis — FAB, primary button" },
      { name: "Secondary", note: "Elements that need less emphasis — selected navigation icon, dismissive button" },
      { name: "Tertiary", note: "Small elements that need special but not urgent emphasis — badges, notifications" },
    ],
  },
  usage: [
    "Use the primary color for the one key action on a screen, such as a primary button or FAB, and tone the rest down with secondary or neutral colors (Material 3: assign by importance and the emphasis needed).",
    "Material 3 cautions against swapping color roles just for looks.",
    "USWDS proportions: among non-neutral colors, about 60% primary family, 30% secondary family and 10% accent families — see the 60-30-10 rule entry for the details of the proportion rule.",
  ],
  confusables: [
    { slug: "color-role", diff: "Color roles are a system that names every color by its use, including backgrounds, text, borders and errors; primary and secondary are a few of them, divided by 'degree of emphasis'." },
    { slug: "brand-color", diff: "A brand color is a specific color that makes a product recognizable; primary is a role used for the most emphasized actions. The brand color often fills the primary slot, but they are not the same thing." },
    { slug: "60-30-10-rule", diff: "The 60-30-10 rule is a ratio for dividing colors across screen area. Here NN/g says the 60% (dominant color) and the 30% should typically be relatively neutral colors (IxDF simply calls the 60% the 'primary color'), so despite the shared name it points to something different from Material 3's primary (the most emphasized actions)." },
    { slug: "button", diff: "Primary and secondary buttons divide buttons by weight (filled, outlined); primary and secondary colors are color roles. It is just common to use the primary color for the primary button — Material 3 gives a \"dismissive button\" as an example of the secondary role." },
  ],
  wrong: [
    { text: "Paint every button in the primary color", why: "If everything is emphasized, nothing is. Material 3 says to use primary where the \"most emphasis\" is needed." },
    { text: "Make a primary button", slug: "button", why: "You get a button style (a filled button) but no color system. To set colors, talk in terms of 'primary and secondary color roles'." },
  ],
  anatomy: {
    markup: ["Material 3 naming: primary / on-primary / primary-container / on-primary-container — 'on' is text and icons on that background, 'container' is the fill of foreground elements such as buttons (not used for text)."],
    aria: ["Material 3 says role pairs are built to have at least 3:1 contrast. Body-size text needs 4.5:1 (WCAG — see the color contrast entry)."],
    keyboard: ["It is a color, so keyboard behavior does not change."],
  },
};

export default term;
