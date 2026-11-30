import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "gantt-chart",
  tagline: "A schedule that draws each task's start and end as a horizontal bar",
  summary:
    "A schedule chart that lists tasks down the side and draws a horizontal start-to-end bar for each task on a time axis. Carbon: it plots project tasks on a time axis over a defined period to show planned work, schedules and progress. DVC: it shows a list of activities (tasks) and their duration over time, showing when each activity starts and ends, and a vertical line running through the chart highlights today's date.",
  usage: [
    "When you want to see at a glance the schedule and progress of overlapping and sequential tasks, such as planning, design, development and testing.",
    "A vertical line running through the chart highlights today's date (DVC). That line separates late tasks from tasks in progress (this dictionary's note).",
    "Bars are sometimes filled in proportion to progress, or tasks are linked with arrows to show dependencies (this dictionary's note).",
  ],
  confusables: [
    { slug: "timeline", diff: "A timeline is a list of things that happened in time order. A Gantt chart draws a duration bar for each task on a time axis to show overlap and progress." },
    { slug: "kanban-board", diff: "A kanban board moves task cards between status columns (to do, in progress, done) — it has no date axis. In a Gantt chart, durations on a date axis are the main point." },
    { slug: "calendar", diff: "A calendar is a calendar screen where events are placed inside date cells. A Gantt chart is a bar chart with tasks as rows and time as the horizontal axis." },
  ],
  wrong: [
    { text: "Make a project timeline", slug: "timeline", why: "You may get a 'timeline' listing what happened in time order. For a duration bar per task, say 'Gantt chart'." },
    { text: "Show the schedule as a task board", slug: "kanban-board", why: "You get a 'kanban board' that splits cards into status columns. If you need a date axis, say 'Gantt chart'." },
  ],
  anatomy: {
    markup: ["<svg> with a task name + duration bar (<rect>) per row, a time scale at the top, vertical grid lines and a today line (this dictionary's demo)."],
    aria: ["A name for each task bar, like 'Build: weeks 4–8, 40% done' (role=img) (this dictionary's demo)."],
    keyboard: ["This dictionary's demo: one Tab to the group of bars, ↑/↓ (or ←/→) to the next task."],
  },
  libraryNotes: {
    "swiftui:BarMark(xStart:xEnd:y:)": "The Gantt chart example in the Swift Charts docs. MUI Gantt isn't available yet, so it isn't included",
  },
};

export default term;
