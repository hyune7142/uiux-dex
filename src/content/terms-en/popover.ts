import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "popover",
  tagline: "A small window anchored to what you pressed, closed by clicking outside",
  summary: "A small window that appears attached to a button when you press it. It holds a short explanation or a few options, closes when you click outside or press Esc, and does not block the screen behind it.",
  usage: [
    "When laying out a few options close to a button, such as filters or view settings.",
    "Somewhat longer help opened from a '?' button — it may contain links or buttons.",
    "If the content is long or you need an answer, a modal is the right fit.",
  ],
  confusables: [
    { slug: "scale-in", diff: "Scale in is the motion of appearing by growing from a small size. When used for a popover, make it grow from the side of the element that was pressed (this dictionary's note)." },
    { slug: "modal", diff: "A popover attaches next to where you pressed and does not block what is behind it. A modal sits in the center and blocks what is behind it." },
    { slug: "popup", diff: "A popover appears next to something only when you press it. A layer popup appears on its own when you land on the page." },
    { slug: "tooltip", diff: "A tooltip is a single line of text that appears on hover or focus, with nothing to press. A popover opens on press and can contain buttons." },
    { slug: "dialog", diff: "A popover is a lightweight overlay attached to where you pressed and closes itself when you click outside. A dialog is a separate window for an exchange with the user." },
    { slug: "menu-button", diff: "A popover is a small window that holds any content; a menu button's menu holds only action items, chosen with the arrow keys." },
    { slug: "coachmark", diff: "A coachmark is shown by the app first and dims the rest of the screen to point at one spot. A popover is opened by the user pressing something." },
    { slug: "context-menu", diff: "A context menu is a list of actions that appears in place on right-click, chosen with the arrow keys. A popover opens from a button and holds any content." },
    { slug: "hover-card", diff: "A hover card is a preview that appears on hover or focus alone, without pressing. A popover opens on press and closes when you click outside." },
    { slug: "notification-center", diff: "A notification center is the notification list — the 'content' — often placed in a popover (or a side sheet). The popover is the container." },
    { slug: "toggletip", diff: "A toggletip is a short, tooltip-like explanation built on top of a popover component (Carbon, Chakra). A popover holds any content, such as settings or forms." },
    { slug: "disclosure", diff: "A disclosure expands content in place below it and pushes the following content down. A popover floats next to the button and overlaps other content." },
  ],
  wrong: [
    { text: "Show a view settings popup", slug: "popup", why: "You get a popup or modal in the center or a corner of the screen. If it's a small window attached next to the button, it's a popover." },
    { text: "View settings tooltip", slug: "tooltip", why: "You get a text box that appears only on hover, so the checkboxes inside can't be clicked." },
  ],
  anatomy: {
    markup: [
      "<button popovertarget=\"id\"> + <div popover id=\"id\"> — the browser handles closing on outside click and Esc.",
      "A popover is drawn in the top layer. Positioning it next to the button is done with CSS anchor positioning or a script.",
    ],
    aria: [
      "With popovertarget, the expanded state (aria-expanded) is exposed on the button automatically.",
      "If it contains a dialog, give it role=\"dialog\" and a name.",
    ],
    keyboard: ["Enter or Space opens it; pressing Tab moves into the popover.", "Esc closes it and focus returns to the button."],
  },
  libraryNotes: {
    "swiftui:.popover(isPresented:attachmentAnchor:arrowEdge:content:)": "Becomes a sheet on iPhone",
  },
};

export default term;
