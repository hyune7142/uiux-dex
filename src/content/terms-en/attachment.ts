import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "attachment",
  tagline: "One already-attached file shown with its name, size and status",
  summary: "Shows a single file, such as an uploaded attachment or a PDF to download, with its icon, name, type and size. component.gallery calls it File (\"A representation of a file such as an uploaded attachment or a downloadable PDF\", also called Attachment or Download), and shadcn calls it Attachment (\"Displays a file or image attachment with media, metadata, upload state, and actions\"). The state of shadcn's Attachment (idle, uploading, processing, error, done) is supplied by the app ('Set state to reflect the upload lifecycle') — the input for choosing files is a file upload.",
  usage: [
    "To show files and images attached in a chat input, a message conversation or an uploaded list (shadcn).",
    "To show a document to download with its name, format and size (component.gallery 'Download').",
    "If it fails, write the reason in text rather than signalling the error by color alone (shadcn).",
  ],
  confusables: [
    { slug: "file-upload", diff: "A file upload is an input for choosing files from the device. An attachment is a display of one file that is already attached or can be downloaded, and they line up in a list after uploading." },
    { slug: "chip", diff: "A chip shows a single short word as a rounded pill and is removed with ×. An attachment is closer to a card showing the icon, file name, type, size and status together." },
  ],
  wrong: [
    { text: "Make a file upload", slug: "file-upload", why: "You first get an input for choosing files. To only show files that are already attached, say 'attachment'." },
    { text: "Show the file names as chips", slug: "chip", why: "You get pills with just words and no room for size or status. Say 'attachment card'." },
  ],
  anatomy: {
    markup: [
      "Icon or image preview + name + supporting info (type, size, upload state) + action buttons (shadcn Media, Title, Description, Actions).",
      "A trigger (<button>) covering the whole card sits beneath the action buttons, so both can be focused and pressed separately (shadcn).",
    ],
    aria: [
      "Give icon-only action buttons an aria-label naming both the action and the target (shadcn example: 'Remove sales-dashboard.pdf').",
      "Also give a card trigger with no text an aria-label saying what pressing it does (shadcn).",
      "Leave the failure reason in the description text so it isn't signalled by color alone (shadcn).",
    ],
    keyboard: [
      "The card trigger and the action buttons each receive focus separately (shadcn).",
      "This dictionary's demo: after removing one, focus moves to the next card (or to the input if there is none) and it is announced with role=\"status\".",
    ],
  },
};

export default term;
