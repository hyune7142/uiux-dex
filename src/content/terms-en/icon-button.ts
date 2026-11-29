import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "icon-button",
  tagline: "A button with only a picture and no text",
  summary: "A button made of a single icon with no text. Use it to put actions whose meaning is clear from the picture alone, such as share, delete, close or like, in tight spots. Since there is no visible text, always give it a separate name for screen readers to read (aria-label), and show the same name in a tooltip on hover and focus. Even if the picture is small, make the pressable area at least 24×24px (44–48px recommended).",
  usage: [
    "When space is tight and the same action repeats, as in toolbars, card corners or the ends of list rows.",
    "Only pictures everyone knows, such as close (×), search (magnifying glass) and delete (trash can). If the meaning is ambiguous, a text button is better.",
    "Keep the pressable area generous even if the picture is small. Leave space between adjacent icon buttons.",
  ],
  confusables: [
    { slug: "microinteraction", diff: "A microinteraction is a small response such as the heart filling in and growing slightly when you press a like (♥) icon button. The icon button is the component." },
    { slug: "button", diff: "A button says what it does with visible text. An icon button has only a picture, so its name is given separately with aria-label and a tooltip." },
    { slug: "tooltip", diff: "A tooltip is the label that appears when you hover over or focus an icon button. The icon button is the pressable button itself." },
    { slug: "floating-action-button", diff: "A floating action button also has only an icon, but it floats in a corner of the screen and takes the screen's one primary action. An icon button is a small button placed in position." },
    { slug: "toolbar", diff: "A toolbar is a bar that holds several icon buttons in one row and groups them so you move between them with the arrow keys. An icon button is one button placed inside it." },
    { slug: "copy-button", diff: "A copy button is one use of an icon button: pressing it puts text on the clipboard and briefly changes to 'Copied'." },
    { slug: "closure", diff: "The principle of closure is the perceptual principle of filling in shapes with gaps to see a complete shape. It lets icons drawn with few lines be recognized, but an icon button still needs a name (NN/g)." },
    { slug: "target-size", diff: "Target size is the standard for the size of the pressable area. Even if the icon is small, keep the pressable area (including padding) at or above the standard — this dictionary's note." },
    { slug: "outlined-filled-icons", diff: "Outlined and filled are shape variants of an icon; an icon button is a pressable component with only an icon — it can show the on state with the filled version (this dictionary's note)." },
    { slug: "icon", diff: "An icon is a pictorial symbol used anywhere, in buttons, tabs or lists; an icon button is a pressable button (component) holding only an icon." },
  ],
  wrong: [
    { text: "Add a share icon", slug: "button", why: "You get only a picture that can't be pressed (<img> or <svg>), or a button without a name. Say 'icon button with a name'." },
    { text: "Make a share tooltip", slug: "tooltip", why: "Only the label text box gets built. If you need a pressable button, say 'icon button + tooltip'." },
  ],
  anatomy: {
    markup: ["<button type=\"button\" aria-label=\"Share\"><svg aria-hidden=\"true\">…</svg></button>.", "Widen the pressable area with padding (picture 18–24px, button 40–48px)."],
    aria: ["The name comes from aria-label (or visually hidden text). If you use a tooltip, use the same name as the tooltip text.", "For an on/off icon (like ♥), add aria-pressed to make it a toggle button."],
    keyboard: ["Tab to focus, Enter or Space to press.", "On focus the tooltip appears, and Esc closes only the tooltip."],
  },
  libraryNotes: {
    "compose:IconButton": "FilledIconButton, OutlinedIconButton, etc.",
  },
};

export default term;
