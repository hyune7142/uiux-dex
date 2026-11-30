import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "inline-edit",
  tagline: "Turning the text you're reading into an input right where it is to edit it",
  summary:
    "A component that normally looks like plain text (a project name, a value in a description) but, when pressed, turns into an input in the same place for editing, then goes back to text when saved. Atlassian describes it as a custom input component \"that switches between reading and editing on the same page\", PatternFly says it \"allows users to switch between read-only and edits views of description lists\" and other elements, and Chakra UI says Editable is \"Used for inline renaming of some text.\" Atlassian says to keep the confirm (✓) and cancel (✕) buttons for accessibility.",
  usage: [
    "When editing a single value that changes only occasionally, without a separate edit screen or window (a board name, a task title, a value in a description list).",
    "If several values need editing and they depend on each other, let people edit them together on an edit screen (form).",
    "Show that it can be edited with a pencil icon or a 'Rename' button — if it changes only when you click the text, keyboard and screen reader users won't know.",
  ],
  confusables: [
    { slug: "text-field", diff: "A text field always looks like an input. An inline edit normally looks like text and turns into an input only when you edit it." },
    { slug: "description-list", diff: "A description list shows 'name: value' for reading. An inline edit is behavior added so that value can be edited in place (PatternFly)." },
  ],
  wrong: [
    { text: "Open a window to edit the project name", slug: "modal", why: "A window covering the screen opens just to change one name. To edit it in place, say 'inline edit'." },
    { text: "Add a project name input", slug: "text-field", why: "It always shows as an input, so the reading screen looks like a form. Text normally and an input only while editing is 'inline edit'." },
  ],
  anatomy: {
    markup: [
      "Read state: the value text + a 'Rename' button. Edit state: in the same place, an input with a <label> + save (✓) and cancel (✕) buttons (Atlassian).",
      "Chakra Editable splits it into preview, input, edit, cancel and submit parts.",
    ],
    aria: [
      "Give the icon button a name ('Rename project'), and announce the save result with role=\"status\".",
      "Link errors such as an empty value to the input with aria-invalid + aria-describedby.",
    ],
    keyboard: [
      "Enter: save (Chakra Editable's submitMode 'enter'). There's also a mode that saves when you leave the field (submitMode 'blur').",
      "This dictionary's demo: Esc cancels. After saving or cancelling, focus returns to the 'Rename' button.",
    ],
  },
};

export default term;
