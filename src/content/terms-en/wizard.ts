import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "wizard",
  tagline: "A flow that splits long input into ordered steps and asks one step at a time",
  summary:
    "A flow that splits long input toward a single goal into several steps, showing one step at a time and leading the user forward. Nielsen Norman Group (Raluca Budiu, 2017) defines a wizard as \"a step-by-step process that allows users to input information in a prescribed order and in which subsequent steps may depend on information entered in previous ones\", and says to use it for tasks done for the first time or rarely, to show the list of steps and the current step, to enforce the order, and to save progress so users can resume if they leave partway. The same article says it's better to put what happens next on the button than generic button names like 'Next' and 'Previous'. ui-patterns.com recommends a title stating each step's purpose, plain language, a summary of the choices before finishing, and good defaults. A wizard can quickly become annoying if the same one has to be used over and over (Nielsen Norman Group).",
  usage: [
    "Long input done for the first time or rarely, such as sign-up, applications and setup. Used repeatedly, it can quickly become annoying and feel overly controlling, so consider using the previous choices as the next defaults (\"Consider reusing the user's selections from previous use as the defaults\"), and give users who repeat it often a faster alternative way to enter it (\"consider offering them another faster alternative for inputting their data\") — both Nielsen Norman Group.",
    "Show the list of steps and the current step, and change the next step based on answers in earlier steps (Nielsen Norman Group). At the end, summarize the choices so users can check them again (ui-patterns.com).",
    "The GOV.UK Design System's Question pages ask one thing per screen (one thing per page), with a back link, a heading for that question and a 'Continue' button (not 'Next') on each screen, and say to add a progress indicator only if testing shows it helps.",
  ],
  confusables: [
    { slug: "step-indicator", diff: "A step indicator is a single part that shows the current position, like '① Delivery ② Payment'. A wizard is the whole flow that bundles that indicator with the per-step screens and the previous and next buttons." },
    { slug: "single-column-form", diff: "A single-column form layout stacks fields in one column within one screen. A wizard splits input across several screens (steps), and the inside of each step can be stacked as a single-column form." },
    { slug: "progressive-disclosure", diff: "Nielsen Norman Group (in its progressive disclosure article) writes: \"Wizards are the classic example of staged disclosure.\" Progressive disclosure mostly ends on the first screen, expanding only advanced settings when wanted, while a wizard goes through every step in order." },
    { slug: "task-list-screen", diff: "A task list screen shows several tasks as a list and lets users do them in any order where possible (GOV.UK). A wizard moves forward one step at a time in a fixed order." },
    { slug: "commitment-consistency", diff: "Commitment and consistency is a persuasion principle in which a small first commitment leads to the next action. Making a wizard's first step easy and low-effort lets that principle help — this dictionary's note." },
    { slug: "hard-to-cancel", diff: "Hard to cancel is a dark pattern that makes the cancellation process longer and more complicated than signing up. Laying out cancellation over several steps like a wizard turns it into the tedious, time-consuming cancellation process the FTC describes — this dictionary's note." },
  ],
  wrong: [
    { text: "Add a 1 2 3 step indicator to the sign-up form", slug: "step-indicator", why: "You only get a step indicator row, and the input isn't split into steps. To split the screen into steps, say 'wizard (multi-step form)'." },
    { text: "Stack the long form in one column", slug: "single-column-form", why: "You get a form with every field stacked in one column on a single screen. To split screens by step, say 'wizard'." },
  ],
  anatomy: {
    markup: [
      "Step list <ol> (completed steps, current step, remaining steps) → the current step's <form> (what it asks, with <fieldset> and <legend>) → 'Back' <button> and 'Next: …' <button>.",
      "The last step has an answer summary <dl> and a 'Submit request' button.",
    ],
    aria: [
      "The current step gets aria-current=\"step\".",
      "This dictionary's demo: when the step changes, focus moves to that step's question (legend), and the submission result is read with role=\"status\".",
    ],
    keyboard: ["Tab passes through options and buttons; inside a radio group, choose with the arrow keys. Enter goes to the next step."],
  },
  libraryNotes: {
    "shadcn:Questionnaire": "A bundle of question-style steps — narrower than a general input-form wizard",
  },
};

export default term;
