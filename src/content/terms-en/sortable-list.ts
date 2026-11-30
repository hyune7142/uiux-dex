import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "sortable-list",
  tagline: "A list where you drag items to change their order yourself",
  summary:
    "A list where you drag the handle (⠿) next to an item up or down to change the order yourself. It creates 'an order I decided', such as favorites, to-do priorities or photo order. People with limited hand movement or who use only a keyboard can't drag, so always provide 'Move up / Move down' buttons or keyboard moving alongside it (WCAG 2.5.7).",
  usage: [
    "An order the user decides, such as priorities, playlists or menu order.",
    "Things that can be sorted by a rule, like by name or by date, call for a table's sort buttons.",
    "After a move, announce the result, like 'Moved task 3 to position 2', and it's even better if it can be undone.",
    "Dragged state (Material 3 Dragged): \"A dragged state occurs when a user presses and moves an element or component.\" Keep its emphasis low so it doesn't distract from the user's task; list items, chips and cards can also show it with elevation; and there is only one at a time on a screen.",
  ],
  confusables: [
    { slug: "data-table", diff: "Sorting in a data table rearranges all the rows at once by a rule, like by name or by date. In a sortable list, a person drags items one at a time to decide the order." },
    { slug: "listbox", diff: "A listbox is an input for picking one of the options. A sortable list doesn't pick; it changes order (the APG has a listbox example with reorder buttons)." },
    { slug: "list", diff: "A plain list has a fixed order. In a sortable list, a person changes the order of the rows." },
    { slug: "kanban-board", diff: "A kanban board moves cards between status columns. A sortable list only changes order within one list." },
  ],
  wrong: [
    { text: "Add drag and drop to the to-dos", why: "You get a list that only works by dragging with a mouse, so keyboard and screen reader users can't change the order. Also ask for 'an alternative to dragging (Move up / Move down buttons)'." },
    { text: "Add a sort feature to the to-dos", slug: "data-table", why: "You get sort-by-name and sort-by-date buttons. To set the order yourself, say 'a list you drag to reorder'." },
  ],
  anatomy: {
    markup: ["Each <li> inside an <ol> has a handle (⠿) + text + Move up / Move down buttons.", "While dragging, put a shadow on the lifted item and draw a line where it will land."],
    aria: ["The order has meaning, so use <ol>. Put the item's name in the button name ('Move Buy milk up').", "Announce the result of the move (to which position) with role=\"status\"."],
    keyboard: ["Tab: the row's Move up / Move down buttons. Enter/Space: move one position (focus stays on the same button of the same item)."],
  },
};

export default term;
