import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "description-list",
  tagline: "An information list that lays out 'name: value' pairs one after another",
  summary:
    "A list that pairs names (keys) with values, such as 'Recipient: Hana Kim', 'Address: Seoul…', 'Payment: Card'. In HTML's <dl> (description list), the name goes in <dt> and the value in <dd>, so screen readers understand the pairs. The UK government (GOV.UK) Design System's 'Summary list' is exactly this: it shows information such as 'Check your answers' at the end of a form or 'Last updated', with a 'Change' link on each row. GOV.UK says to use it only for information that comes in name–value pairs, a table for data compared across several columns, and <ul> or <ol> for a plain list of items.",
  usage: [
    "Order, booking and application 'review' screens, and the details of a product or file (size, date created, owner).",
    "To let people edit each row, add hidden text to the 'Change' link saying what it changes ('Change address').",
    "If you compare the same keys across several items side by side, it's a data table, not a description list.",
  ],
  confusables: [
    { slug: "inline-edit", diff: "Inline edit turns a description list value into an input in place so it can be edited (PatternFly). A description list itself is a read-only view." },
    { slug: "data-table", diff: "A data table compares many items lined up in the same columns. A description list lays out 'name: value' pairs for one subject from top to bottom." },
    { slug: "list", diff: "A list (<ul>, <ol>) is a run of items of the same kind. In a description list (<dl>), names and values form pairs." },
    { slug: "label", diff: "A label is the name attached to an input that says 'what to enter'. A description list name (<dt>) says what an already-set value is — it's a read-only view that can't be edited." },
    { slug: "review-screen", diff: "A review screen (check answers) is the whole screen that gathers the answers given into an item: value list with a 'Change' on each row (the GOV.UK example is a summary list). A description list is the list component inside it." },
  ],
  wrong: [
    { text: "Show the order information in a table", slug: "data-table", why: "You get a table with a header row and columns, and one order's information gets awkwardly boxed into 'one column, one row'. For name: value pairs, say 'description list (dl)'." },
    { text: "Show the order information as a list", slug: "list", why: "You get a bulleted list (<ul>), and the pairing of 'Recipient' and 'Hana Kim' isn't conveyed to screen readers." },
  ],
  anatomy: {
    markup: ["<dl> > <div> (row) > <dt>name + <dd>value (+ <dd>action link).", "Lay it out with CSS grid — HTML allows <div> row groups inside <dl>."],
    aria: ["<dt>/<dd> convey the pairs, so don't add a role.", "Give each 'Change' link hidden text with the subject's name (sr-only 'address') so you don't end up with several links of the same name."],
    keyboard: ["There is no keyboard interaction. Only the 'Change' links are reached with Tab."],
  },
};

export default term;
