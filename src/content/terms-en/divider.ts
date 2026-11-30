import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "divider",
  tagline: "A single thin line that separates groups of content",
  summary:
    "A thin horizontal or vertical line drawn between list rows, between groups of settings, or between clusters of buttons in a toolbar. Radix defines a separator as something that \"Visually or semantically separates content.\", and offers an option to leave it out of screen readers when it's decorative. HTML's <hr> carries the meaning 'a place where the topic changes', so screen readers read it as a 'separator' (role separator), and a line that's only decoration is drawn with a CSS border. Too many lines actually make things noisy, so if the groups are visible from spacing alone, removing the lines comes first.",
  usage: [
    "To separate groups of a different nature, like settings and menus, and to tell apart rows in a dense list.",
    "If spacing and headings alone reveal the groups, don't draw lines. Put a line on every row and the eye is busy reading lines.",
    "A meaningful separation (a change of topic) is <hr>; a decorative line is a border. A vertical line inside a toolbar is role=\"separator\" aria-orientation=\"vertical\".",
  ],
  confusables: [
    { slug: "toolbar", diff: "A toolbar is a bar that groups buttons in one row. The vertical line that separates clusters of buttons inside it is a divider (role=\"separator\")." },
    { slug: "list", diff: "A list is the whole set of rows. A divider is just one thin line drawn between those rows." },
    { slug: "splitter", diff: "A splitter is a separator that receives focus; you drag it or move it with the arrow keys to change the size of two panes (APG). A divider is a line that doesn't move." },
    { slug: "proximity", diff: "Proximity is the principle of grouping and separating with only the amount of spacing, no lines. This dictionary's note: if the groups are visible from spacing alone, a divider becomes added decoration." },
    { slug: "border", diff: "A border is a boundary line that surrounds a surface, and a divider is a single line that separates content. Atlassian uses the same default width, 1px (border.width), for both." },
  ],
  wrong: [
    { text: "Draw a line on every row", why: "Every row gets a line, and the groups actually become harder to see. Say 'dividers only between groups'." },
    { text: "Put a bar between the buttons", slug: "toolbar", why: "A '|' character gets inserted and screen readers read it as 'vertical bar'. Inside a toolbar, it's a vertical divider with role=\"separator\"." },
  ],
  anatomy: {
    markup: ["A change of topic: <hr>. Decoration: border-top or an aria-hidden element.", "A vertical divider: role=\"separator\" aria-orientation=\"vertical\" (inside a toolbar or menu)."],
    aria: ["<hr> is read with the role separator. Overuse <hr> for decorative lines and 'separator' keeps getting read out.", "A line doesn't need 3:1 contrast against the background, but if the line alone conveys the meaning of a group, add a heading too."],
    keyboard: ["There is no keyboard interaction. (A splitter you drag to resize is a different widget that receives focus.)"],
  },
};

export default term;
