import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "date-range-picker",
  tagline: "An input where you tap a start date and an end date on a calendar to pick a period",
  summary:
    "An input where you tap two dates on a calendar to pick a 'start date – end date' period. The first tap is the start and the second is the end, and the days in between are painted as a band so the period is visible at a glance. It's common for lodging bookings (check-in to check-out) and report periods. Start and end fields where you can type the dates directly are placed alongside it.",
  usage: [
    "Lodging and rental car bookings, the query period of reports and statistics.",
    "Offer frequently used periods like 'Last 7 days' or 'This month' as buttons first.",
    "If the end date tapped is earlier than the start date, take it as a new start date. Say in text whether you're mid-selection (it's the end date's turn).",
  ],
  confusables: [
    { slug: "date-picker", diff: "A date picker picks one date. A date range picker taps the same calendar twice to pick two values, a start and an end." },
    { slug: "range-slider", diff: "A range slider picks a span with two handles on a number track. A date range picker picks a period by tapping calendar cells." },
    { slug: "calendar", diff: "A calendar is a screen that shows events placed in its cells. A date range picker enters start and end date values by tapping calendar cells." },
  ],
  wrong: [
    { text: "Add two date pickers for check-in and check-out", slug: "date-picker", why: "Two separate calendars open so the period isn't visible at a glance, and people make the mistake of picking a check-out date earlier than check-in. Say one 'date range picker'." },
    { text: "Pick the period with a slider", slug: "range-slider", why: "The dates are laid out like numbers on a track, so weekdays and weekends aren't visible." },
  ],
  anatomy: {
    markup: ["Start and end date fields (or a single button) + a calendar dialog (<table role=\"grid\">).", "Give the start date, end date and the days between different shapes (cells rounded at both ends + a light band)."],
    aria: ["Give each date cell the full date name ('Wednesday, December 24'), and aria-selected on chosen days.", "Announce whose turn it is (start/end) and the chosen period with role=\"status\"."],
    keyboard: ["←/→: one day, ↑/↓: one week, PageUp/PageDown: one month. Enter: pick that day. Esc: close the calendar."],
  },
  libraryNotes: {
    "mui:DateRangePicker": "MUI X Pro — paid",
    "shadcn:DatePicker": "Range Picker example",
  },
};

export default term;
