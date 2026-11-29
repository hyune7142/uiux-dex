import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "progressive-disclosure",
  tagline: "Show only what's essential first and reveal the rest when people want it",
  summary:
    "A design approach that shows only the few most important things at first and reveals less-used or advanced features and information when the user asks for them. Nielsen Norman Group (Jakob Nielsen, 2006) gives the print dialog as the classic example (at first only copies, range and printer; rare settings such as scaling and printing in reverse only after pressing an 'Advanced settings' button), and says this improves learnability, efficiency of use and error rate. It names two things to get right: splitting features correctly between the initial and secondary screens (everything frequently used goes up front), and making the way to the next level obvious, with a button or link label that tells people what they will get; it adds that designs with more than two levels of disclosure typically have low usability. Showing one group at a time in sequence, as a wizard does, is distinguished separately as 'staged disclosure'. ui-patterns.com gives a simple 'Show more' link as the simplest form, and says to move complex or less-used options off the main screen.",
  usage: [
    "Feature-rich settings and dialogs: only the frequently used things up front, the rest behind 'Advanced settings' (Nielsen Norman Group).",
    "Say in the reveal button's label what will appear ('Advanced: scale, two-sided, reverse order'). Keep disclosure to two levels (Nielsen Norman Group).",
    "For the revealing component you can use a disclosure, an accordion, a 'Show more' link, or a separate dialog (this dictionary's note).",
    "In charts, show detailed values when needed — Material: \"Reveal chart details using progressive disclosure, which allows users to view specific data points as needed.\" (tooltips, drill down).",
  ],
  confusables: [
    { slug: "disclosure", diff: "A disclosure is a component where one button shows and hides one piece of content. Progressive disclosure is a design approach for deciding what goes up front and what gets deferred, and a disclosure can be used to open that deferred part." },
    { slug: "accordion", diff: "An accordion is a component that stacks several headings and expands them one at a time. Progressive disclosure is the principle of deferring less-used things, and an accordion is one way to implement it." },
    { slug: "wizard", diff: "Nielsen Norman Group distinguishes wizards separately as 'staged disclosure'. In a wizard every user goes through every step in order; with progressive disclosure most people finish on the first screen and only those who need it go to the secondary screen." },
    { slug: "load-more", diff: "A load more button appends the next batch of a list. Progressive disclosure is the broad principle of deferring less-used features and information, and ui-patterns.com gives a 'Show more' link as its simplest form." },
    { slug: "cognitive-load", diff: "Cognitive load is the mental effort needed to use a screen, and progressive disclosure is a screen pattern that reduces how much has to be handled at once by deferring less-used features. This dictionary's note." },
    { slug: "teslers-law", diff: "Tesler's law is the principle that irreducible complexity has to be carried by someone, and progressive disclosure is a screen pattern that reduces how much is visible now by deferring less-used features. Complexity that is folded away doesn't disappear either — this dictionary's note." },
    { slug: "drill-down", diff: "Drill down is a specific interaction where you pick a value in a chart and go down to the data at the level below. Progressive disclosure is the general principle of revealing details when needed." },
  ],
  wrong: [
    { text: "Split the settings into an accordion", slug: "accordion", why: "Every setting gets folded under headings of equal weight, so even the frequently used ones get hidden. To keep frequent things up front and defer only the rare ones, say 'progressive disclosure'." },
    { text: "Split sign-up into steps", slug: "wizard", why: "You get a wizard that goes through every step in order. To hide only the advanced options, say 'progressive disclosure'." },
  ],
  anatomy: {
    markup: ["Frequently used settings (fieldset) → 'Advanced: …' <button aria-expanded aria-controls> → hidden region (advanced settings) → primary button."],
    aria: [
      "The reveal button indicates open or closed with aria-expanded and, when expanded, points to the region with aria-controls (this dictionary's demo removes the region from the document while collapsed, so it drops aria-controls too).",
      "In this dictionary's demo: if advanced settings were changed and then collapsed, the number of changes is shown next to the button to signal that a changed value is hidden there.",
    ],
    keyboard: ["Tab to the 'Advanced settings' button and press Enter or Space to expand and collapse it."],
  },
};

export default term;
