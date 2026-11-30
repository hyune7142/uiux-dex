import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "text-field",
  tagline: "A single-line field where you type text directly",
  summary:
    "A field where the user types text directly. Not just the box on its own: the label above it, the placeholder inside it, and the helper and error text below it are all considered together as one text field.",
  usage: [
    "When collecting values that can't be chosen from options, such as a name, email or address.",
    "Match the field's width to the expected number of characters (short for a postcode, long for an address) — the width itself becomes a hint (GOV.UK).",
    "Show errors as text below the field saying what's wrong and how to fix it, and connect it to the field with aria-describedby.",
  ],
  confusables: [
    { slug: "inline-edit", diff: "Inline edit normally looks like text and turns into a field only when you edit it. A text field always looks like a field." },
    { slug: "input-group", diff: "An input group attaches text like 'https://' or '₩' (won), or an 'Apply' button, before or after a text field and binds them together as one field." },
    { slug: "label", diff: "A label is the name text above a text field, while a text field is one input that bundles the label, the box and the helper text." },
    { slug: "placeholder", diff: "A placeholder is the faint example text inside a text field, and it disappears when you type." },
    { slug: "combobox", diff: "A combobox is a field where typing opens a suggestion list below it to pick from. In a text field, what you type becomes the value as is." },
    { slug: "stepper", diff: "A stepper is a number field with −/+ buttons attached that change it one step at a time. A text field takes any text you type directly." },
    { slug: "date-input", diff: "A date input splits into year, month and day fields, accepts only numbers and checks that the date actually exists. A text field is a single box that accepts any text." },
    { slug: "single-column-form", diff: "A single-column form layout is a layout rule that stacks several text fields one per row from top to bottom. A text field is one of the fields inside it." },
    { slug: "search-field", diff: "A search field is a search-only field (type=\"search\") with a magnifier and a clear button, where Enter means search. A text field holds a value submitted along with a form." },
    { slug: "textarea", diff: "A textarea takes long, multi-line text, and Enter is a line break. A text field takes a single-line value." },
    { slug: "password-input", diff: "A password input hides what you type as ● and briefly reveals it with a show button. In a text field, what you type is visible as is." },
    { slug: "inline-error", diff: "An inline error message is text attached next to a text field that says what's wrong and how to fix it, connected to the field with aria-describedby." },
    { slug: "read-only-state", diff: "A read-only (readonly) field just can't be changed; focus, copying and form submission still work (MDN). It's one of the states a text field can have." },
  ],
  wrong: [
    { text: "Make a nickname search box", slug: "combobox", why: "You may get a search box or combobox that opens a suggestion list. If it's a field you type into directly, it's a text field." },
    { text: "A field with 'Nickname' in gray text", slug: "placeholder", why: "You get a field with only a placeholder and no label, so the name disappears when you type." },
  ],
  anatomy: {
    markup: ["<label for> + <input type=\"text\" id> + helper <p id>. For multiple lines, <textarea>.", "For email and phone, giving type=\"email\"/\"tel\" and autocomplete matches the phone keyboard and autofill."],
    aria: ["On error, aria-invalid=\"true\", and connect the helper and error text with aria-describedby (WCAG 3.3.1).", "<input type=\"text\"> is read as role=\"textbox\"."],
    keyboard: ["Tab in and type. Enter submits the form (single-line field); in a multi-line field it's a line break."],
  },
};

export default term;
