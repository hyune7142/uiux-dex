import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "tree-select",
  tagline: "A dropdown whose opened list is a tree",
  summary:
    "An input that, like a dropdown, opens a list when you press the button, but that list is a collapsible tree (tree view), so you pick one of the values that have levels, like folders or an organization. Ant Design says \"`TreeSelect` is similar to `Select`, but the values are provided in a tree like structure. Any data whose entries are defined in a hierarchical manner is fit to use this control. Examples of such case may include a corporate hierarchy, a directory structure, and so on.\" Element Plus describes it as \"The tree selector of the dropdown menu, it combines the functions of components `el-tree` and `el-select`.\" The WAI-ARIA APG combobox pattern also allows a tree, not just a list box, as the popup.",
  usage: [
    "When picking one item from data with levels, such as a folder to save to or a department. Whether you can pick only leaf items or any level is a setting — in Element Plus the default is leaf items only, and turning on check-strictly lets you pick any level (this dictionary's demo allows any level).",
    "If it's for browsing while always open, put the tree view itself on the screen. A tree select collapses after you pick.",
    "For data with consistent levels where it's easier to pick by opening each level's list sideways (addresses), a cascader fits.",
  ],
  confusables: [
    { slug: "tree-view", diff: "A tree view is a tree list that stays open on the screen for browsing. A tree select keeps that tree collapsed behind a button, then picks one item as the value and closes." },
    { slug: "cascader", diff: "A cascader adds a list column sideways for each level. A tree select expands levels with indentation inside one list. Whether an intermediate level can be picked as the value depends on settings in both (Element Plus check-strictly, Ant Cascader changeOnSelect)." },
  ],
  wrong: [
    { text: "Add a folder tree view", slug: "tree-view", why: "You get a tree that stays open on the screen and takes up space. To pick, put it in as a value and collapse, say 'tree select'." },
    { text: "Add a dropdown for picking a folder", slug: "dropdown", why: "You get a flat one-level list, so when subfolder names repeat you can't tell them apart. Picking by expanding levels is a 'tree select'." },
  ],
  anatomy: {
    markup: [
      "An opening button (shows the chosen path) + a tree inside the popup panel (<ul role=\"tree\">, items role=\"treeitem\", children role=\"group\").",
      "APG combobox pattern: the popup can be a listbox, grid, tree or dialog.",
    ],
    aria: [
      "If the popup is a tree, aria-haspopup=\"tree\" on the opening element (APG combobox). Open state via aria-expanded.",
      "aria-expanded on folder items, aria-selected on the chosen item (APG tree view).",
    ],
    keyboard: [
      "In the tree: ↑/↓ between visible rows, → expand → first child, ← collapse → parent, Home/End first and last (APG tree view).",
      "This dictionary's demo: Enter picks and closes, Esc only closes the panel and moves focus to the button.",
    ],
  },
};

export default term;
