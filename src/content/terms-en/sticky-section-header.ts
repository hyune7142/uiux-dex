import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "sticky-section-header",
  tagline: "A group's title stays stuck on top while you scroll through that group",
  summary:
    "A layout in a long list split into groups where the title of the group you're viewing (A, B, C, dates, etc.) stays stuck at the top of the list until the next group title arrives and pushes it away. Android Compose: the ‘sticky header’ pattern is helpful when displaying lists of grouped data (example: contacts by first letter). Carbon Contained list: the list header area can be fixed in place while the rows below scroll underneath it. MDN: a common use for sticky positioning is the headings in an alphabetized list.",
  usage: [
    "Lists grouped by first letter, like contacts and regions; transaction history and notifications by date.",
    "On the web, give group titles position: sticky; top: 0 — each group becomes the range for its title, so the title gets pushed away when the next group title arrives (MDN example).",
    "SwiftUI uses LazyVStack(pinnedViews: .sectionHeaders), Compose uses stickyHeader().",
  ],
  confusables: [
    { slug: "sticky-header", diff: "A sticky header is the top bar of the page (logo, menu) staying put, while a sticky section header is a group title inside a list that stays put only for that group. Compose's stickyHeader is this one." },
    { slug: "list", diff: "A list is a component that lays out rows, while a sticky section header is a layout that keeps the group titles of a grouped list stuck in place." },
  ],
  wrong: [
    { text: "Add a sticky header", slug: "sticky-header", why: "The top bar of the page gets fixed. To keep group titles inside a list stuck, say 'sticky section header'." },
  ],
  anatomy: {
    markup: ["Per group, <section> > <h2 class=\"sticky top-0\"> + <ul>. The title stays stuck only within the range of the sticky element's parent (the group) (this dictionary's note)."],
    aria: ["Keep titles as real heading elements (h2, etc.) so screen readers can jump between groups (this dictionary's note)."],
    keyboard: ["When moving between rows with Tab, add scroll-margin-top so the focused row isn't hidden under the stuck title (this dictionary's note)."],
  },
};

export default term;
