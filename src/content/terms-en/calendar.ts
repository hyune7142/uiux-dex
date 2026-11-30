import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "calendar",
  tagline: "A calendar that shows events placed on a grid of date cells",
  summary:
    "A calendar that lays out a month (or a week) as a weekday × week grid and shows each day's events in its cell. It isn't an input for 'picking' a date but a screen for 'seeing' what happens when — meeting schedules, booking status and class timetables are examples. Moving between cells with the keyboard works the same as the WAI-ARIA APG date picker dialog example: the cell grid is role=\"grid\", ←/→ a day, ↑/↓ a week, PageUp/PageDown a month, and Enter opens that day. Picking a single date or a range to put into a cell is a date picker or date range picker; a calendar is the side that lays out the result (the events).",
  usage: [
    "When scanning many events, such as meetings, bookings or shift rosters, by day and finding free days.",
    "On a phone, where cells are narrow, show only dots or counts instead of event titles, and tapping a date expands that day's event list below.",
    "Make cell names read the date + weekday + number of events together, like 'Thursday, December 3, 2 events'.",
  ],
  confusables: [
    { slug: "date-range-picker", diff: "A date range picker enters start and end date values by tapping calendar cells twice. A calendar is a screen that shows events placed in cells." },
    { slug: "date-picker", diff: "A date picker picks one date, puts it into an input field and closes. A calendar stays open and shows events." },
    { slug: "date-input", diff: "A date input is a field where you type the year, month and day numbers directly. A calendar isn't an input but a grid for seeing events by date." },
    { slug: "timeline", diff: "A timeline lays events out in a single line in time order. A calendar places them in the cells of a weekday × week grid so you can see 'which days are busy'." },
    { slug: "gantt-chart", diff: "A Gantt chart is a duration bar chart with tasks as rows and time as the horizontal axis. A calendar shows events inside date cells." },
    { slug: "heatmap", diff: "A calendar heatmap is a chart that shades date cells by color to show patterns in amounts. A calendar is a screen where you see events written in date cells." },
  ],
  wrong: [
    { text: "Add a schedule date picker", slug: "date-picker", why: "You get an input that picks one date and closes, so events aren't visible. For a calendar to see events, say 'calendar (month view)'." },
    { text: "Show events with a range-picking calendar", slug: "date-range-picker", why: "You get an input where you tap twice to pick a range." },
  ],
  anatomy: {
    markup: ["<table role=\"grid\" aria-labelledby=\"month heading\"> + weekday <th scope=\"col\"> + date cells with role=\"gridcell\".", "Event dots inside a cell are aria-hidden, and the count goes in the cell name. The selected day's events go in a <ul> outside the grid."],
    aria: ["Cell name: 'Thursday, December 3, 2 events'. Today has aria-current=\"date\".", "When the month changes, the month heading (aria-live=\"polite\") announces the new month."],
    keyboard: ["One Tab to the grid; inside it ←/→ a day, ↑/↓ a week, Home/End the first and last day of the week, PageUp/PageDown a month, Enter opens that day."],
  },
  libraryNotes: {
    "mui:Event Calendar": "MUI X Scheduler — v9 beta preview, not in the all-components list",
    "shadcn:Calendar": "A calendar for 'picking' a date. Our calendar is a screen for 'seeing' events.",
  },
};

export default term;
