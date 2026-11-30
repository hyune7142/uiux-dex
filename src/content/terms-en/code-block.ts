import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "code-block",
  tagline: "A box that shows code or commands in a monospace font, as is, and lets you copy them",
  summary:
    "A box that shows program code or terminal commands in a monospace font with their line breaks and indentation intact. Usually there is a copy button at the top right, the language name on top and line numbers on the left, and each kind of token is colored. In HTML, <code> goes inside <pre> (preformatted). The Carbon Design System divides code snippets into three kinds — a single word within text (inline), single-line and multi-line — shows a 'Copied' confirmation on the copy button, and collapses long code behind 'Show more'. When long lines overflow sideways, only the box scrolls horizontally, and the box gets tabindex=\"0\" so it can be scrolled sideways with the keyboard too.",
  usage: [
    "Commands in developer docs and install guides, configuration examples, API usage examples.",
    "Give code meant to be copied and pasted a copy button, and leave prompt symbols like '$' out of what gets copied.",
    "Long overflowing lines: horizontal scrolling inside the box (code is an exception to WCAG 1.4.10 Reflow) or a button that turns on line wrapping.",
  ],
  confusables: [
    { slug: "copy-button", diff: "A copy button is a single button that puts something on the clipboard and changes to 'Copied'. A code block is the whole box that shows the code, and the copy button is attached at its top right." },
    { slug: "textarea", diff: "A textarea is a field for 'entering' multiple lines of text. A code block is a read-only box that 'shows' code that's already written." },
    { slug: "kbd", diff: "A keyboard key (<kbd>) shows each key the user should press, small, within text. A code block is a box that shows program code across multiple lines." },
    { slug: "highlight", diff: "A highlight (<mark>) marks relevant words. Syntax coloring in code is done with <span> and CSS, not <mark> (MDN)." },
  ],
  wrong: [
    { text: "Show the command in an input field", slug: "textarea", why: "You get an editable field, so users may delete it by accident or it gets mixed into a form. To show it and let people copy it, it's a 'code block'." },
    { text: "Just put a copy icon next to the command", slug: "copy-button", why: "The text wraps in a regular font, which can break the command. A <pre><code> box + a copy button is a 'code block'." },
  ],
  anatomy: {
    markup: ["<figure> (optional) > language name + <pre tabindex=\"0\"><code>…</code></pre> + copy <button>.", "Color only with <span> text colors — don't convey meaning by color alone."],
    aria: ["Give the scrolling <pre> tabindex=\"0\" and a name (aria-label or aria-labelledby) so keyboard users can scroll it sideways.", "Announce the copy result with a change in the button text + role=\"status\"."],
    keyboard: ["Tab stops on the code box and ←/→ scroll it horizontally; the next Tab goes to the copy button, and Enter or Space copies."],
  },
};

export default term;
