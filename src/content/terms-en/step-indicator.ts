import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "step-indicator",
  tagline: "A row in a multi-step process that shows which step you're on now",
  summary:
    "In a process split across several screens, like sign-up, checkout or an application, a marker that lines up the step names, '① Details — ② Shipping — ③ Payment', and shows the completed steps, the current step and the steps that remain. Material and several libraries call this a 'stepper', the exact same name as the 'stepper (quantity input)' that increases a number with −/+ — tell the AI 'step indicator' or 'progress stepper'. Carbon calls it a 'progress indicator'; by default it's view-only, and if you want, completed steps can be pressed to go back.",
  usage: [
    "In a sign-up, payment or application form split into 3–5 steps, to show how far you've come and how much is left.",
    "Keep step names short ('Shipping'), and mark the current step with color + weight + '(current)' text. Don't distinguish it by color alone.",
    "Let people go back only to completed steps, and don't let them skip ahead to steps they haven't done yet.",
  ],
  confusables: [
    { slug: "stepper", diff: "It has the same name, 'stepper', but that one is an input that changes a number by 1 with −/+. A step indicator is a navigation marker that shows your position in a multi-step process." },
    { slug: "progress-bar", diff: "A progress bar only fills up to show 'what %' and has no step names. A step indicator has a name for each step and points to the current step." },
    { slug: "breadcrumb", diff: "A breadcrumb shows the 'path up the levels' in the site structure (Home > Appliances). A step indicator shows the 'order, before and after' of a process (Details → Shipping → Payment)." },
    { slug: "page-indicator", diff: "A page indicator only signals 'which page' with unnamed dots. A step indicator has step names and completed, current and remaining states." },
    { slug: "timeline", diff: "A timeline records things that have already happened and when. A step indicator shows the steps still to do and where you are now." },
    { slug: "wizard", diff: "A wizard is the whole flow that splits input into step-by-step screens and leads you with Back and Next. A step indicator is the single row on top of it that shows which step you're on now." },
    { slug: "task-list-screen", diff: "A task list screen lays out several tasks with each one's status (Completed, Not yet started) and, where possible, lets you do them in any order (GOV.UK). A step indicator shows the current position in a process that goes in order." },
    { slug: "uniform-connectedness", diff: "Uniform connectedness is the perceptual principle of seeing things joined by a line as one group. This dictionary's note: the lines between steps make the steps look like one flow." },
  ],
  wrong: [
    { text: "Put a stepper in the checkout steps", slug: "stepper", why: "You may get a number input with −/+ buttons. If it's a marker of your position in the steps, say 'step indicator (progress stepper)'." },
    { text: "Show the order progress", slug: "progress-bar", why: "You get a progress bar that fills horizontally by %, and the step names don't show." },
  ],
  anatomy: {
    markup: [
      "<nav aria-label=\"Checkout steps\"> > <ol> > each <li> has a numbered circle + step name. The lines connecting them are decorative.",
      "Completed steps are <a> (to go back); current and remaining steps are text only.",
    ],
    aria: [
      "aria-current=\"step\" on the current step. Completed and remaining steps are read with hidden text, '(completed)' and '(upcoming)'.",
      "When the step changes, move focus to the new screen's heading (h1), and put 'Step 2 of 3' in the document title too.",
    ],
    keyboard: ["Only the completed-step links are reached with Tab. There's also a variant, like Carbon's, where the steps themselves are buttons and you move between them with ←/→."],
  },
};

export default term;
