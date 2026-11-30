import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "textarea",
  tagline: "A large input for writing long text across several lines",
  summary:
    "An input field for writing long text that spans several lines (an inquiry, a review, a note). Pressing Enter starts a new line instead of submitting. It takes plain text only, without formatting (bold, lists), shows enough height for what will be written from the start, and if there's a character limit it also tells you how many characters remain.",
  usage: [
    "When taking text that doesn't fit on one line, such as an inquiry, a review or a self-introduction.",
    "Match the field's height to the expected length of the text (about 5 lines for an inquiry). If it's too small, people can't tell it's a place for long text.",
    "If there's a character limit, show how much is used, like '120 / 500', and don't delete the text even after it goes over.",
  ],
  confusables: [
    { slug: "mentions", diff: "A mentions input adds an @ suggestion list to a text field like this so you can mention people." },
    { slug: "character-count", diff: "A character count is a separate component attached below a textarea that tells you how many characters remain (GOV.UK, NHS). A textarea is the field that takes the text itself." },
    { slug: "text-field", diff: "A text field takes a one-line value like a name or email, and Enter means submit. A textarea takes several lines, and Enter means a new line." },
    { slug: "rich-text-editor", diff: "A rich text editor also adds formatting such as bold, lists and links. A textarea takes plain text only." },
    { slug: "code-block", diff: "A code block is a read-only box that shows code already written. A textarea is a field for entering multi-line text." },
  ],
  wrong: [
    { text: "Add an input field for the inquiry", slug: "text-field", why: "You get a one-line <input>, so long text scrolls sideways out of view and pressing Enter submits. For multiple lines, say 'textarea'." },
    { text: "Add an editor for writing reviews", slug: "rich-text-editor", why: "You get an editor with a bold/list toolbar, which makes it heavy. If it takes plain text only, it's a textarea." },
  ],
  anatomy: {
    markup: ["<label for> + <textarea rows maxlength?>. Put the character count in separate text below the field.", "Leave the resize handle open vertically only (resize: vertical)."],
    aria: ["A native textarea is read as role=\"textbox\" + aria-multiline=\"true\".", "Link the character count and errors to the field with aria-describedby. Delay the remaining-count announcement so it isn't read on every character."],
    keyboard: ["Enter: new line (not submit). Tab: to the next field (don't insert tab characters in the field)."],
  },
  libraryNotes: {
    "swiftui:TextEditor": "Or TextField(_:text:axis:) with .vertical",
  },
};

export default term;
