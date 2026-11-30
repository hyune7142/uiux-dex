import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "task-list-screen",
  tagline: "A list that lays out several tasks to do, with each one's status, on one screen",
  summary:
    "A screen that splits a long application or setup into several tasks, lays them out on one screen, and shows a status for each task, like 'Completed' or 'Not yet started'. The GOV.UK Design System (Complete multiple tasks) says this screen helps users understand what tasks a transaction involves, what order to do them in, and what they've finished; it says to use it only for long transactions that may be completed over several sessions, and to try making the transaction simpler first. Show this screen when the transaction starts and each time the user returns, group related actions into 'tasks' with names that start with a verb, and write status names short, as adjectives rather than verbs. A task that needs other tasks finished first is left unlinked as 'Cannot start yet'; where possible, let tasks be done in any order; and to let users decide when they're done, ask 'Have you completed this section?' at the end of a task. Shopify (Setup guide) walks new merchants through first setup and configuration tasks with an interactive checklist that has a progress display, says to mark finished tasks as completed to encourage progress, and its example has '0 out of 3 steps completed' and a button to dismiss the guide.",
  usage: [
    "Long applications completed over several sessions (GOV.UK), and a new user's first setup tasks (Shopify).",
    "Attach a status to each task (Completed, Not yet started, In progress, Cannot start yet) (GOV.UK). Show the count of progress on top, like '1 of 3 completed' (Shopify's example: '0 out of 3 steps completed').",
    "A task that needs an earlier task finished is left unlinked as 'Cannot start yet' (GOV.UK).",
  ],
  confusables: [
    { slug: "onboarding", diff: "Onboarding shows a first-time user guide screens to swipe through before entering the real screens. A task list screen lays out tasks and statuses for the user to pick from, and shows again each time they return." },
    { slug: "step-indicator", diff: "A step indicator is a row that shows the current position in a process that goes in order. A task list screen is a single screen that shows each task's status and, where possible, lets you do them in any order." },
    { slug: "wizard", diff: "A wizard moves forward one step at a time in a fixed order. A task list screen lays out tasks and, where possible, lets you do them in any order (GOV.UK), and the inside of a single task can be split up like a wizard." },
  ],
  wrong: [
    { text: "Make a first-run guide screen", slug: "onboarding", why: "You get intro screens to swipe through. If it's a screen that lays out things to do and their statuses, it's a 'task list screen (to-do checklist)'." },
    { text: "Add a step marker to the application process", slug: "step-indicator", why: "You get a progress row that goes in order. To show each task's status and let people pick, it's a 'task list screen'." },
  ],
  anatomy: {
    markup: [
      "<h2> heading → progress <p> ('1 of 4 completed') → task <ul> (each row is a task-name link + status text; tasks that can't be started have no link).",
      "End of a task screen: a 'Have you completed this section?' <fieldset> (Yes / No, I'll come back later) → a 'Save and return' <button>.",
    ],
    aria: [
      "Connect the status text to the task link with aria-describedby (GOV.UK example).",
      "This dictionary's demo: when returning from a task screen, give focus back to that task's link, and read the changed status with role=\"status\".",
    ],
    keyboard: ["Move through the task links with Tab and open one with Enter. Radio buttons on the task screen use the arrow keys."],
  },
};

export default term;
