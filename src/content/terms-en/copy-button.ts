import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "copy-button",
  tagline: "Press to put text on the clipboard and show 'Copied'",
  summary: "A button that, when pressed, puts the whole of the text beside it (code, an invite link, an account number, etc.) on the clipboard. It removes the mistake of missing part of the text when selecting it by hand. So you can tell it was pressed, the icon or label briefly changes to 'Copied ✓', and the same message is announced to screen readers. On the web it writes with the Clipboard API (navigator.clipboard.writeText); if that fails, it selects the text so you can copy it yourself.",
  usage: [
    "Next to text that will be pasted as-is: code snippets, commands, invite links, coupon codes, account numbers.",
    "After pressing, change it to 'Copied' for 1–2 seconds, then back. A large notice outside the button's spot isn't needed.",
    "Show the text to be copied on screen too. Not knowing what gets copied is unsettling.",
  ],
  confusables: [
    { slug: "icon-button", diff: "An icon button is any button with only a picture. A copy button is the use of one that 'puts text on the clipboard' and briefly changes to 'Copied' after being pressed." },
    { slug: "toast", diff: "A toast is a notice that appears in a corner of the screen and disappears. A copy button usually doesn't show a separate notice; the button itself changes to 'Copied'." },
    { slug: "code-block", diff: "A code block is the whole box that shows code in a monospace font; a copy button is a single button attached to its top-right corner." },
    { slug: "qr-code", diff: "A QR code lets a camera read an address. A copy button puts the address on the clipboard. The two are sometimes placed together." },
  ],
  wrong: [
    { text: "Show a toast when copied", slug: "toast", why: "Only a notice appears in a corner of the screen, weakly tied to which button was pressed. A 'copy button' that itself changes to 'Copied' is better." },
    { text: "Add a copy icon", slug: "icon-button", why: "You may get just a picture, missing the clipboard action and the 'Copied' feedback." },
  ],
  anatomy: {
    markup: ["<button type=\"button\">Copy</button> + the text to copy (<code> or a read-only <input>) beside it.", "navigator.clipboard.writeText(text) works only on a secure connection (https) and within a user action."],
    aria: ["If it's icon-only, aria-label=\"Copy invite link\".", "Announce the result ('Copied') by putting it in a role=\"status\" region. If you also change the button name, use only one so it isn't read twice."],
    keyboard: ["Tab to focus, Enter or Space to copy.", "Keep focus on the button."],
  },
  libraryNotes: {
    "shadcn:CodeBlock (CodeBlockCopyButton)": "A copy button inside a code block — for copying other text, build it yourself",
  },
};

export default term;
