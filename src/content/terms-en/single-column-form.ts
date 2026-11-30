import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "single-column-form",
  tagline: "A form layout that stacks fields one per row from top to bottom",
  summary:
    "A form layout that doesn't place fields side by side but stacks them in a single column from top to bottom, with each label directly above its field. Nielsen Norman Group (Kathryn Whitenton, 2016) says \"Present fields in a single column layout\" — \"Multiple columns interrupt the vertical momentum of moving down the form.\" — and says only short, related fields such as city, state and ZIP code may share a row. The Baymard Institute (2023) also reported that in usability testing, participants often got lost more on multi-column forms than on single-column forms. The UK government design system (GOV.UK) goes further and recommends starting with one question per screen ('one thing per page').",
  usage: [
    "The default for every form that must be filled in completely, such as sign-up, checkout and applications.",
    "Labels above the field, descriptions and errors directly below it. The primary button below the last field, left-aligned (GOV.UK).",
    "Even on wide screens, limit the form's width to a comfortable reading width (about two-thirds of the grid). A field's width hints at the length of what goes in it (short for a postcode).",
  ],
  confusables: [
    { slug: "text-field", diff: "A text field is the part for a single field. A single-column form layout is the layout rule for the order and direction in which those fields are stacked." },
    { slug: "split-screen", diff: "A split screen is a layout that divides the screen in half as brand image | form. Stacking the fields in one column inside that right-hand form is a single-column form layout." },
    { slug: "grid-system", diff: "Even if the grid system has 12 columns, the form is stacked in one column within the width of a few of them. Having many columns doesn't mean placing fields side by side." },
    { slug: "wizard", diff: "A wizard is a flow that splits input across several screens (steps). A single-column form layout stacks fields in one column within one screen, and can be used inside each step of a wizard too." },
    { slug: "form", diff: "A form is the whole thing, including fields, buttons and validation, while a single-column form layout is the way of stacking its fields vertically in one column." },
  ],
  wrong: [
    { text: "Lay the fields out side by side in two columns", why: "You get a two-column form, so the eye zigzags back and forth and the right-hand fields are easy to skip." },
    { text: "Make the sign-up screen a split", slug: "split-screen", why: "You get a layout that divides the screen into brand | form. For the layout of the fields inside the form, separately say 'stack them in one column'." },
  ],
  anatomy: {
    markup: [
      "Inside <form>, a <label for> + <input> for each field, stacked top to bottom. display: grid; gap: 20px; max-width: 30rem.",
      "Group related fields with <fieldset> + <legend> (e.g. address). Only short, related fields (city, postcode) on one row.",
    ],
    aria: [
      "A visible label on every field (WCAG 3.3.2). Connect help and error text to the field with aria-describedby, and give fields with errors aria-invalid=\"true\".",
      "Help autofill with autocomplete attributes (name, email, tel).",
    ],
    keyboard: ["Tab goes down one row at a time from top to bottom — none of the zigzag movement that two-column forms create. Enter submits."],
  },
};

export default term;
