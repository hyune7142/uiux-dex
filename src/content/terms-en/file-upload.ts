import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "file-upload",
  tagline: "An input for choosing and sending files from your device",
  summary: "An input for choosing files on your device with a 'Choose file' button and sending them. On wide screens it also has an area to drag and drop files onto (a dropzone), and for each chosen file it shows the name, size, upload progress and a remove button. It is based on the HTML <input type=\"file\">, so keyboards and screen readers can use it as is. Drag and drop is only a supplement — for people who can't drag, the same thing must be possible with a single press too (WCAG 2.5.7).",
  usage: [
    "When you need a file from the user's device: submitting documents, attaching photos, importing data.",
    "Write the accepted formats and size limit next to the button in advance (e.g. images and PDF, up to 5MB). If a chosen file is wrong, write the reason next to that file.",
    "For multiple files, give each one a progress bar and a 'Remove'. The UK government design system (GOV.UK) published research findings that users of voice recognition tools have difficulty pressing the browser's default file input by command, and released an improved version with a visible place to drop files.",
  ],
  confusables: [
    { slug: "progress-bar", diff: "A progress bar is an indicator showing 'how far along'; a file upload is an input for choosing files. A file upload contains a progress bar for each file." },
    { slug: "empty-state", diff: "An empty state is a screen that fills a spot with guidance when there's no content. A dashed-border dropzone may look empty, but it's an input spot that receives files — sometimes an upload button is placed inside a 'no files yet' empty state." },
    { slug: "attachment", diff: "An attachment is a display of one file that is already attached or can be downloaded, with its name, size and status. A file upload is an input for choosing files." },
  ],
  wrong: [
    { text: "Make an upload progress bar", slug: "progress-bar", why: "You get just a progress bar. If you first need an input for choosing files, say 'file upload'." },
    { text: "Make a drag-and-drop box", why: "You get an area that only works by dragging, which keyboard users and people who find dragging hard can't use. Say 'a choose-file button + drag and drop as a supplement'." },
  ],
  anatomy: {
    markup: [
      "<input type=\"file\" id=\"f\" multiple accept=\"image/*,.pdf\"> + <label for=\"f\">Choose file</label>. When styling it like a button, don't hide the input with display: none (focus disappears) — only move it off screen.",
      "Dropzone: preventDefault on dragover, read e.dataTransfer.files on drop.",
      "A <progress value max> and a 'Remove' button for each file. Check size and format once in the browser and again on the server.",
    ],
    aria: [
      "Link the format and limit guidance to the input with aria-describedby.",
      "Announce uploading, complete and failed with role=\"status\" (WCAG 4.1.3). Include the file name in the remove button's name.",
      "A function must not be completable only by drag and drop (WCAG 2.5.7 Dragging Movements).",
    ],
    keyboard: ["Tab: to choose file", "Enter or Space: open the file picker", "Tab: to each file's remove button"],
  },
  libraryNotes: {
    "shadcn:Input (type=\"file\")": "Only the file-choosing field — build uploading and progress display yourself",
    "swiftui:.fileImporter(isPresented:allowedContentTypes:allowsMultipleSelection:onCompletion:)": "Only the file picker — build uploading yourself",
  },
};

export default term;
