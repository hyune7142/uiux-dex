import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "placeholder",
  tagline: "Faint example text inside an empty field that disappears as you type",
  summary:
    "An example or format hint shown faintly inside an input field only while it is empty (the placeholder attribute). It disappears the moment you type, so it cannot replace the field's name (its label).",
  usage: [
    "Use it only to show a format example (e.g. 'e.g. 010-1234-5678'). Always give the field name separately as a label.",
    "It disappears as you type, so people forget what the field was for, and because the text is faint it is easily mistaken for a value already filled in (Nielsen Norman Group).",
    "Put essential instructions in help text below the field so they stay visible while typing.",
  ],
  confusables: [
    { slug: "label", diff: "A label is the field's name, always visible outside the field; a placeholder is an example inside the field that disappears when you type." },
    { slug: "text-field", diff: "A text field is the whole input (label, box, help text, error); a placeholder is just the faint example text inside it." },
    { slug: "skeleton", diff: "A skeleton screen is also called a 'loading placeholder', but that is the gray frame shown in place of content while it loads." },
  ],
  wrong: [
    { text: "Skip the label and put the name in the placeholder", slug: "label", why: "The name disappears when you type, and the name is unreliable for screen readers too. Give the name with a label." },
    { text: "Add a loading placeholder", slug: "skeleton", why: "You get not an input hint but the gray frame shown while loading (a skeleton screen)." },
  ],
  anatomy: {
    markup: ["<input placeholder=\"e.g. 010-1234-5678\">. The name is a separate <label for>.", "Disappearing when you type is the normal behavior, so instructions people need to see for long go outside the field (help text)."],
    aria: ["placeholder is used as the name only when there is no label, so don't rely on it as a label substitute (WCAG 3.3.2).", "The browser's default placeholder color is faint and may lack contrast — set the ::placeholder color to at least 4.5:1."],
    keyboard: ["There is no key interaction. It shows while the field is empty, even when focused, and disappears as soon as you type a single character."],
  },
};

export default term;
