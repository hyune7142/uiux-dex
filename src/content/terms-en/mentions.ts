import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "mentions",
  tagline: "An input where typing @ while writing opens a list of people to mention",
  summary:
    "An input where, while writing in a comment or message box, typing @ opens a list of candidate people (or documents or channels) right at that spot, and picking one inserts the mention into the text, like '@Hana Kim'. Ant Design and Element Plus both describe it as \"Used to mention someone or something in an input\", and the character that opens the list (the prefix) defaults to @, and several characters can also be set as an array. It is structurally similar to a combobox in that the field you type in stays as it is and only the candidates open up.",
  usage: [
    "When putting a name into a comment, chat or work note so that a particular person gets notified.",
    "If the whole field is for choosing recipients, a combobox or tag input is the right fit, not mentions.",
    "Filter the candidates by the letters typed after @, and when no one matches, show 'No one found'.",
  ],
  confusables: [
    { slug: "combobox", diff: "In a combobox, the whole field is a place to choose one value. In mentions, the candidate list opens only at the spot where you typed @ within freely written text." },
    { slug: "textarea", diff: "A textarea is a multi-line field that only takes text. Mentions attaches an @ candidate list to that field so you can mention people." },
  ],
  wrong: [
    { text: "Add a combobox for picking people to the comment", slug: "combobox", why: "You get a separate 'recipient' field that's disconnected from the comment box. To insert people into the text with @, it's 'mentions'." },
    { text: "Add a tag input for people's names to the comment", slug: "tag-input", why: "Saying 'tag input' gets you an input where names pile up as pills on the field. To insert them into a sentence with @, it's 'mentions'." },
  ],
  anatomy: {
    markup: [
      "A text field (<textarea> or an editable field) + a candidate list (role=\"listbox\") that opens where @ was typed.",
      "An inserted mention stays in the text as '@Name'. The prefix defaults to @ (Ant, Element Plus).",
    ],
    aria: [
      "Like the APG combobox, keep focus in the text field and point to the current candidate with aria-activedescendant.",
      "Announce the number of candidates and 'No one found' with role=\"status\".",
    ],
    keyboard: [
      "Typing @: opens the candidates, and further typing filters them. ↑/↓: move between candidates. Enter or Tab: insert. Esc: close only the list (this dictionary's demo).",
      "When the list is closed, Enter usually inserts a line break.",
    ],
  },
};

export default term;
