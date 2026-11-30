import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "input-group",
  tagline: "Text or buttons attached before or after an input, grouped to look like one field",
  summary:
    "Fixed text like 'https://', 'won (₩)' or '@', or an 'Apply' button, attached snugly before or after an input and grouped so it looks like a single field. shadcn/ui describes it as \"Add addons, buttons, and helper content to inputs\", and PatternFly says \"An input group combines multiple related controls or inputs to appear as a single control.\" Bootstrap, under the same name, says it lets you \"extend form controls by adding text, buttons, or button groups on either side of textual inputs\", and says to keep the label and help text outside the group.",
  usage: [
    "Values with a fixed unit or prefix (https:// before a web address, won after an amount, @ before a username).",
    "One action directly tied to the field (a coupon's 'Apply', an address's 'Copy').",
    "The attached text has meaning and isn't decoration, so convey it to screen readers too, through the field's name or description.",
  ],
  confusables: [
    { slug: "text-field", diff: "A text field is a single input made of a label, a field and help text. An input group attaches text or buttons before or after that field so it looks like one unit." },
    { slug: "search-field", diff: "A search field is a search-only field with a magnifying glass and a clear button attached. An input group is a general frame for attaching units or buttons to any field, even when it isn't for search." },
  ],
  wrong: [
    { text: "Put an https:// placeholder in the website field", slug: "placeholder", why: "You get gray text that disappears once typing starts, so people have to type https:// again themselves. To keep it always attached, it's an 'input group (prefix)'." },
  ],
  anatomy: {
    markup: [
      "<label> (outside the group) + a <div> containing [addon text/button] [input] [addon text/button] + help text (outside the group) — Bootstrap's guidance.",
      "shadcn puts addons before and after the field (inline-start, inline-end), and they can also go above and below it (block-start, block-end).",
    ],
    aria: [
      "As in Bootstrap's examples, give the addon text an id and reference it from the input's aria-describedby so it's read along with the field name.",
      "An attached button is a regular button, so it gets its own Tab stop and needs a name.",
    ],
    keyboard: ["The field and the attached button each get their own Tab stop. Addon text gets none."],
  },
  libraryNotes: {
    "antd:Space.Compact": "The older Input addonBefore is deprecated",
  },
};

export default term;
