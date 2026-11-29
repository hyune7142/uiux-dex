import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chip",
  tagline: "A small pill-shaped button you press to filter, add or remove",
  summary:
    "A small pill-shaped button that, when pressed, filters a list (filter chip), holds entered values one by one and removes them with × (input chip), or immediately runs a suggested reply or action (suggestion and assist chips). This is Material Design 3's definition. Being pressable is what sets it apart from a badge, which only shows a number or status.",
  kinds: {
    parent: "Chip — a small pill button you can press",
    children: [
      { name: "Filter chip", note: "Turned on and off to filter a list. Several can be on together." },
      { name: "Input chip", note: "Shows entered values one by one, like recipients or tags, and removes them with ×." },
      { name: "Suggestion chip", note: "Pressed to insert something right away, like a suggested search or a quick reply." },
      { name: "Assist (action) chip", note: "Runs a related action, like 'Get directions' or 'Add to calendar'." },
    ],
  },
  usage: [
    "To filter search results by turning conditions such as 'Free shipping' or 'Arrives today' on and off above them (filter chips).",
    "For inputs where you add and remove several values, such as email recipients or interest tags (input chips).",
    "If only one of the options is chosen, a segmented control or radio buttons fit. Chips are strong at filtering with several on together.",
  ],
  confusables: [
    { slug: "badge", diff: "A badge only shows a status like '3' or 'New' and can't be pressed. Pressing a chip filters, adds or runs something." },
    { slug: "segmented-control", diff: "A segmented control picks only one of its joined buttons. Filter chips are separate pills, several of which are turned on and off together." },
    { slug: "toggle-button-group", diff: "A toggle button group also turns several things on and off, but uses joined buttons to turn on actions such as formatting or view options. Filter chips are separate pills that filter a list." },
    { slug: "tag-input", diff: "A tag input is the whole input in which typing a word creates a chip (input chip) that piles up inside the field. A chip is one pill within it." },
    { slug: "tag", diff: "A tag is, by default, a classification label that can't be pressed. A chip is a button you press to filter, add or remove." },
    { slug: "attachment", diff: "An attachment is closer to a card that shows an icon, file name, type, size and status together. A chip shows a single short word in a pill shape." },
    { slug: "filter-panel", diff: "A filter panel is the whole area holding filter criteria across several categories, plus Apply, Clear and the result count. A chip is a single pill within it that turns one criterion on or shows an applied filter." },
    { slug: "similarity", diff: "The law of similarity is the principle that things that look alike are seen as one group. It is why the same pill shape reads as the same kind of function (NN/g — pill-shaped subcategory links)." },
    { slug: "pill-shape", diff: "Pill shape is the name of a shape whose two ends are semicircles. A chip is a button part that is often pill-shaped, and the pill shape is also used for slider tracks, tags and buttons (Fluent)." },
  ],
  wrong: [
    { text: "Put tag badges above the products", slug: "badge", why: "You get display labels that can't be pressed. To filter by pressing, say 'filter chips'." },
    { text: "Make sorting a segment", slug: "segmented-control", why: "You get joined buttons that pick only one. To turn several conditions on together, use chips." },
  ],
  anatomy: {
    markup: [
      "Filter chip: <button aria-pressed>. Input chip: text + a '× remove' <button> (name: 'Remove tag Design').",
      "Give the chip set a role=\"group\" or <fieldset> with a name (e.g. 'Filters').",
    ],
    aria: [
      "Don't signal 'on' by color alone — pair aria-pressed with a shape difference such as a check icon or weight (WCAG 1.4.1).",
      "Announce the filtered result count quietly with role=\"status\" (WCAG 4.1.3).",
    ],
    keyboard: ["Move to each chip with Tab and toggle with Space / Enter. For input chips, focus goes to the remove button, or you delete from the chip with Backspace / Delete."],
  },
};

export default term;
