import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "kbd",
  tagline: "Showing the keys to press in a text as small key caps",
  summary:
    "Shows the keys the user should press in a text, like 'Press Ctrl + K', as small key caps. HTML has the <kbd> element, and MDN says it represents \"user input (typically keyboard input)\" — the browser's default look is only a monospace font, so you style the key-cap look yourself. shadcn has Kbd (\"Used to display textual user input from keyboard.\") and KbdGroup to group them, and Shopify Polaris (archive) has Keyboard key (\"Used to educate merchants about keyboard shortcuts.\"). Polaris says screen readers read the key text but don't convey the styled look, so write it so it can be understood without relying on the look.",
  usage: [
    "When telling people in text which keys to press, as in shortcut guides, help, or shortcuts next to tooltips.",
    "If there are several shortcuts, put a heading like 'Keyboard shortcuts' above them, and give each key an action name for what will happen (Polaris).",
    "In a sentence, use it with context — like 'Press the Ctrl key' (Polaris).",
  ],
  confusables: [
    { slug: "code-block", diff: "A code block is a box that shows program code over several lines. A keyboard key shows each key the user should press, small, inside the text (<kbd>)." },
    { slug: "tooltip", diff: "A tooltip briefly shows a button's description. Polaris advises using the tooltip component when adding a tooltip to a button that has a shortcut." },
  ],
  wrong: [
    { text: "Show the shortcut as code", slug: "code-block", why: "You get a code box (<pre><code>). For keys to press, say '<kbd> keyboard key'." },
    { text: "Attach the shortcut as a badge", slug: "badge", why: "You get a badge look that signals a number or status. To show keys to press, say 'keyboard key (kbd)'." },
  ],
  anatomy: {
    markup: [
      "<kbd>Ctrl</kbd>+<kbd>N</kbd>. MDN says wrapping the outside in one more <kbd>, <kbd><kbd>Ctrl</kbd>+<kbd>N</kbd></kbd>, is fine, and so is leaving the outer one out.",
      "<kbd> inside <samp> is input echoed back by the system; <samp> inside <kbd> is input based on text shown on screen, such as a menu name (MDN).",
    ],
    aria: [
      "There's no ARIA role corresponding to <kbd> (MDN). Screen readers read only the key text, so write context like 'press' in words (Polaris).",
    ],
    keyboard: [
      "<kbd> itself isn't operated — Tab doesn't stop on it.",
      "This dictionary's demo: with focus in the practice field, pressing a listed shortcut tells you which row you pressed.",
    ],
  },
};

export default term;
