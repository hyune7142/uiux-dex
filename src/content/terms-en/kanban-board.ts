import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "kanban-board",
  tagline: "A board where you move task cards across 'To do → In progress → Done' columns",
  summary:
    "A board where each piece of work is written on one card, and you watch the flow of work by moving cards between status columns such as 'To do · In progress · Done'. Atlassian describes a kanban board as a tool that makes work visible and improves flow by limiting the amount of work in progress (WIP limits), with cards, columns and WIP limits letting you spot bottlenecks right away. On screen it's common to drag cards to move them, but for people who find dragging hard you must also provide buttons that do the same thing (e.g. 'Move to In progress') (WCAG 2.5.7).",
  usage: [
    "When a team looks together at the flow of work that goes through set stages, such as tasks, issues or job applicants.",
    "Add the card count (and WIP limit) to each column heading so blocked stages are visible.",
    "Give every card a 'Move' button or menu that does the same as dragging, and after a move let focus follow the moved card and announce 'Moved to In progress'.",
  ],
  confusables: [
    { slug: "sortable-list", diff: "A sortable list only changes order within one list. A kanban board changes status by moving cards between columns (order within a column can change too)." },
    { slug: "card", diff: "A card is a single panel holding one chunk of content. A kanban board is the whole board where those cards are placed in status columns and moved." },
    { slug: "data-table", diff: "A data table lays work out in rows and shows it by the value in a 'Status' column. A kanban board makes a column for each status and shows it by which column a card is in." },
    { slug: "gantt-chart", diff: "A Gantt chart draws task duration bars on a date axis. A kanban board has no date axis and moves cards through status columns." },
  ],
  wrong: [
    { text: "Let me reorder the to-do list by dragging", slug: "sortable-list", why: "You get reordering of a single list, with no status split like 'In progress' and 'Done'. Moving between status columns is a 'kanban board'." },
    { text: "Let me manage tasks in a table", slug: "data-table", why: "Status goes in as text in one column, so you can't see at a glance which stage work is piling up in." },
  ],
  anatomy: {
    markup: ["Board <section aria-label> > for each column a heading (h3 + card count) + <ul> > card <li> (title, assignee, due date + move buttons).", "Do dragging with HTML drag and drop or pointer events — buttons must be able to do the same thing."],
    aria: ["Put the card and the destination in the move button's name: \"Move 'Design review' to In progress\". In the first and last columns, hide that direction's button or use aria-disabled.", "Announce the result of the move once with role=\"status\"."],
    keyboard: ["Reach the move button inside a card with Tab and press Enter. After the move, focus stays on that card in the new column (on the button for the same direction)."],
  },
};

export default term;
