import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "character-count",
  tagline: "A display telling you how many more characters you can type",
  summary:
    "A display below a field with a character limit that shows how much is left, like '20 characters remaining', and changes to '5 characters too many' when you go over. The GOV.UK Design System and the NHS (UK National Health Service) design system both have a component with this name. Both say \"Always test your service without a character count first\" and to use it only when there's a good reason for the limit (a legal or technical limit, or evidence that people write more than they need to), and neither blocks input past the limit — so people can paste their whole answer and then edit it down. Sighted users see the count change as they type, and screen reader users hear the count when they stop typing.",
  usage: [
    "Fields whose text length must be limited because of a legal or technical limit (reason for an application, a short bio).",
    "If people keep hitting a backend limit, raise the limit rather than adding a character count (GOV.UK).",
    "You can show it only once a set share of the limit (threshold) is passed. In that case, state the limit in the hint text beforehand (GOV.UK, NHS).",
    "You can also count words instead of characters (GOV.UK).",
  ],
  confusables: [
    { slug: "textarea", diff: "A textarea is a field that takes multiple lines of text. A character count is a display attached below that field telling how much is left — it isn't the field itself." },
    { slug: "inline-error", diff: "An inline error message is text attached beside the field after a mistake. A character count always shows how much is left while you type, and if you submit while over the limit, a separate error message is added." },
  ],
  wrong: [
    { text: "Stop people from typing past 200 characters", slug: "textarea", why: "Blocking with maxlength silently cuts off pasted text. GOV.UK and NHS say to let people keep typing past the limit and tell them they're over — say 'character count'." },
  ],
  anatomy: {
    markup: [
      "<label> + hint + <textarea> + the remaining-count text below the field. Without script, only a fixed message like 'You can enter up to 200 characters' is shown (GOV.UK).",
      "Change the field border to the error style only when over the limit (GOV.UK), and if it's sent while over, put an error message above the field along with the count below it (NHS).",
    ],
    aria: [
      "Screen reader users hear the remaining count when they stop typing (GOV.UK, NHS). Delay the announcement so it isn't read on every character.",
      "With the threshold option, screen reader users hear the limit when they first enter the field (NHS).",
    ],
    keyboard: ["No special keys. It counts exactly what you type in the field."],
  },
};

export default term;
