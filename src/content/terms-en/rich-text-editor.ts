import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "rich-text-editor",
  tagline: "A writing area where you also add formatting like bold and lists",
  summary:
    "A large input where you can add formatting such as bold, italic, lists and links while writing. Because it is saved just as it looks, it is also called 'WYSIWYG'. A formatting toolbar sits on top, and shortcuts such as ⌘B/Ctrl+B work too. It's common in blog editors, email bodies and message boards.",
  usage: [
    "Long text where formatting carries meaning, such as blog posts, announcements and email bodies.",
    "For reviews and inquiries that only need plain text, a textarea is lighter and safer.",
    "Filter pasted formatting and HTML before saving (keep only allowed tags). If shown as is, scripts can slip in.",
  ],
  confusables: [
    { slug: "textarea", diff: "A textarea accepts only plain, unformatted text. A rich text editor holds formatting too, and the result is saved as a structure such as HTML." },
    { slug: "toolbar", diff: "A toolbar is a single group of tool buttons. A rich text editor is the whole input that combines a formatting toolbar and a writing area." },
    { slug: "toggle-button-group", diff: "The group of bold and italic buttons is a toggle button group. The editor bundles those buttons with the writing area, shortcuts and saving." },
  ],
  wrong: [
    { text: "Add an input field for the announcement", slug: "textarea", why: "You get a textarea with no formatting, so bold and lists can't be used. If you need formatting, say 'rich text editor'." },
    { text: "Make a writing toolbar", slug: "toolbar", why: "You get only a group of buttons, with no writing area for the formatting to apply to." },
  ],
  anatomy: {
    markup: [
      "role=\"toolbar\" (formatting buttons) + a contenteditable writing area (role=\"textbox\" aria-multiline=\"true\" aria-labelledby).",
      "When saving, use HTML with only allowed tags kept, or a Markdown or JSON structure.",
    ],
    aria: [
      "Formatting buttons follow the formatting at the caret position with aria-pressed.",
      "The writing area gets a name (aria-labelledby) and aria-multiline=\"true\".",
    ],
    keyboard: ["⌘B/Ctrl+B bold, ⌘I/Ctrl+I italic. Tab: toolbar ↔ writing area (arrow keys inside the toolbar). Don't use Tab inside the area for indentation (so people can get out)."],
  },
  libraryNotes: {
    "swiftui:TextEditor(text:selection:)": "AttributedString, iOS 26+",
  },
};

export default term;
