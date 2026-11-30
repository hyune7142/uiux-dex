import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "rtl-layout",
  tagline: "Flipping the screen for languages read from the right, like Arabic and Hebrew",
  summary:
    "Mirroring the screen layout for languages read from right to left, like Arabic and Hebrew. Apple HIG: support RTL languages by flipping the interface as needed to match the reading direction of the related scripts. W3C: if the whole document is RTL, put dir=\"rtl\" on the html tag; don't set the base direction with CSS, but use logical values (start, end) for spacing and alignment.",
  table: {
    head: ["In RTL", "Apple HIG"],
    rows: [
      ["Flip", "Controls that follow a sequence, like back and previous/next; sliders and progress indicators that show progress; icons that represent text or reading direction"],
      ["Don't flip", "Photos and illustrations, logos, universal symbols like check marks, controls that mean an actual direction ('to the right'), icons that depict real objects, like clocks"],
      ["Numbers", "Flip the order of numbers that show progress or counting direction, but not the numerals themselves. Keep the digit order within a single number (phone numbers, etc.)"],
    ],
  },
  usage: [
    "Services that support Arabic, Hebrew, Persian, Urdu and similar languages.",
    "With logical properties like margin-inline-start instead of margin-left, the layout flips along just by changing dir (a use of the logical values W3C recommends, this dictionary's note).",
    "Give fields users type into dir=\"auto\" so the content's direction is detected on its own (W3C).",
  ],
  confusables: [
    { slug: "language-switcher", diff: "A language switcher is the component for choosing a language, while a right-to-left layout is the rule that flips the whole screen when an RTL language is chosen." },
  ],
  wrong: [
    { text: "For Arabic, flip the whole screen with transform: scaleX(-1)", why: "Text, photos and logos all become mirror images and can't be read. HIG says not to flip photos and logos. Say 'right-to-left layout (dir=\"rtl\" + logical properties)'." },
    { text: "Change the direction with CSS direction: rtl", why: "W3C says not to set the base direction with CSS but with the HTML dir attribute." },
  ],
  anatomy: {
    markup: ["<html dir=\"rtl\" lang=\"ar\">. Use dir only on structural elements where the direction changes partway. Use dir=\"auto\" for input and inserted text (W3C).", "Logical properties inline-start/inline-end instead of left/right."],
    aria: ["The dir and lang attributes tell screen readers the direction and language. There's nothing extra to announce with ARIA (this dictionary's note)."],
    keyboard: ["In RTL, forward and back on the arrow keys also follow the screen direction — check whether → becomes 'previous' in horizontal tabs and sliders (this dictionary's note)."],
  },
  libraryNotes: {
    "shadcn:Direction": "A provider (tool) that sets the app's text direction — you decide yourself what to flip and what not to",
    "radix:DirectionProvider": "A provider (tool) that sets the app's text direction",
  },
};

export default term;
