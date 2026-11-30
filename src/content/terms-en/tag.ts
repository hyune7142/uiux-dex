import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "tag",
  tagline: "A small label attached to a post or product to show its category",
  summary:
    "A small label attached to a post, product or file to show which category it belongs to, such as 'Design', 'Mobile' or 'Beginner'. The Carbon Design System defines tags as follows: \"Tags help label, categorize, and organize items using descriptive keywords, making content easier to find, filter, and manage.\" It divides them into four kinds — read-only, dismissible, selectable and operational — and the default is a read-only tag that can't be pressed. Even with the same look, it's clearer to call it a chip if it's a button you press to filter, and a badge if it announces a number or something new. The UK government (GOV.UK) Design System says tags are only used \"to indicate a status\" and not to make them links or buttons — the meaning differs a little from company to company, so also say what the label does.",
  kinds: {
    parent: "Tag — a label that shows a category (Carbon Design System)",
    children: [
      { name: "Read-only", note: "Can't be pressed. Shows the category of a post or product. The most common use." },
      { name: "Dismissible", note: "Removed with an × button. Applied filter conditions, tags you made yourself." },
      { name: "Selectable", note: "Toggled on and off to filter — Material calls this a filter chip." },
      { name: "Operational", note: "Pressing '+3' shows the hidden tags." },
    ],
  },
  usage: [
    "When showing the categories or keywords attached to a post, product or file (read-only).",
    "When gathering the applied filter conditions and removing them one by one with × (dismissible tags).",
    "Don't style read-only tags like links or buttons — if they look pressable, users press them for nothing.",
  ],
  confusables: [
    { slug: "chip", diff: "A chip is a button you press to filter, add or remove. A tag is by default a category label that can't be pressed; a pressable tag is almost the same as a chip." },
    { slug: "badge", diff: "A badge announces a number or something new, like '3' or 'NEW', and disappears once checked. A tag is the item's category, so it stays attached." },
    { slug: "tag-input", diff: "A tag input is an input field where you type words to create and add tags. A tag is a single label created that way and attached to an item." },
    { slug: "status-dot", diff: "A status dot shows the current state, like 'Operational' or 'Outage', with a colored dot + text. A tag shows a category that doesn't change ('Design') — though some places, like GOV.UK, show status as a tag." },
    { slug: "read-only-state", diff: "This entry's 'read-only tag' is a kind of label that can't be pressed. The read-only state is when an input that could normally be edited is temporarily or by permission made uneditable (Carbon)." },
  ],
  wrong: [
    { text: "Add chips to each post", slug: "chip", why: "You get buttons you press to filter (aria-pressed), and Tab stops at every tag. If it only shows the category, say 'read-only tag'." },
    { text: "Put a category badge on posts", slug: "badge", why: "An eye-catching label like a number or NEW may be stuck on the corner. For a category label, say 'tag'." },
  ],
  anatomy: {
    markup: ["Read-only: <span> text (+ a decorative icon). For several, <ul aria-label=\"Categories\">.", "Dismissible: text + <button aria-label=\"Remove Design tag\">×</button>."],
    aria: ["Don't give read-only tags a role or tabindex (so Tab doesn't stop on them).", "When a tag is removed, announce the changed result (the number of posts) with role=\"status\", and move focus to the next tag or the group's heading."],
    keyboard: ["Read-only tags have no keyboard interaction. For a dismissible tag, Tab to the × button and remove it with Enter or Space."],
  },
};

export default term;
