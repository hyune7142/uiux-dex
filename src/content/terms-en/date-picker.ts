import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "date-picker",
  tagline: "An input that opens a calendar beside the field to pick one date",
  summary:
    "An input where pressing the date field or the calendar button beside it opens a one-month calendar, and you pick one date from that grid to put in the field. Ant Design says \"To select or input a date.\" and \"By clicking the input box, you can select a date from a popup calendar.\" Carbon says to use a calendar picker when you need to know how a date relates to other days (what day of the week it is, how close it is to today), and a simple input you type into for easily remembered dates such as a date of birth. The reference for moving around the calendar with a keyboard is the WAI-ARIA APG Date Picker Dialog example.",
  kinds: {
    parent: "Date picker",
    children: [
      { name: "Popup calendar", note: "Pressing the button beside the date field pops up a calendar to pick from (APG Date Picker Dialog example)" },
      { name: "Inline (open) calendar", note: "A calendar laid out on the screen with no input field or popup. Atlassian Calendar: an interactive calendar for date selection — though it says to use a date picker in most cases" },
    ],
  },
  usage: [
    "When picking a near date while seeing the day of the week, such as a booking date, departure date or deadline.",
    "For well-known distant dates such as a date of birth, use a date input (typing into fields) — with a calendar you'd have to page back to a distant year, which is tedious (Carbon: a simple input for easily remembered dates).",
    "Don't offer only a calendar; let people type into the field too — the APG example is also a date input field + a button that opens the calendar.",
    "The web's built-in <input type=\"date\"> also brings up a screen for picking a date, but its look differs by browser and operating system (MDN).",
  ],
  confusables: [
    { slug: "picker", diff: "A picker (wheel picker) picks by spinning columns such as hour and minute. A date picker taps a date in a calendar grid while seeing the day of the week." },
    { slug: "date-input", diff: "A date input has you type digits directly into year, month and day fields. A date picker opens a calendar to look and pick. For known dates a date input is faster; for near dates a date picker is." },
    { slug: "date-range-picker", diff: "A date range picker taps the same calendar twice to pick two values, a start date and an end date. A date picker picks one date and closes." },
    { slug: "calendar", diff: "A calendar is a screen that stays open and shows events in each cell. A date picker opens when needed, puts one date in the field and closes." },
  ],
  wrong: [
    { text: "Attach a date picker for date of birth", slug: "date-input", why: "A calendar opens and you have to page back to a distant year, which is tedious. For known dates, a date input you type into is faster (Carbon: a simple input for easily remembered dates)." },
    { text: "Add a departure picker", slug: "picker", why: "If you just say 'picker', you may get a wheel that spins year, month and day. To pick while seeing the day of the week, say 'date picker (calendar)'." },
    { text: "Add two date pickers for check-in and check-out", slug: "date-range-picker", why: "Two separate calendars open, so the period isn't visible at a glance. For a period, say one 'date range picker'." },
  ],
  anatomy: {
    markup: [
      "Date input field + a 'Choose date' button + a calendar table (<table role=\"grid\">) in the dialog the button opens — the layout of the APG Date Picker Dialog example.",
      "Previous and next month buttons on either side of the month heading (<h2>). If the web's built-in one is enough, <input type=\"date\"> (the value is always yyyy-mm-dd, and the displayed format follows the browser's language setting — MDN).",
    ],
    aria: [
      "role=\"grid\" on the calendar table, and aria-selected=\"true\" only on the chosen day's cell (APG example). The dialog is role=\"dialog\" aria-modal=\"true\".",
      "Icon buttons get a name with aria-label ('Next month'), and the month heading has aria-live=\"polite\" so it's read when the month changes (APG example).",
    ],
    keyboard: [
      "Calendar button: Enter/Space opens it. Calendar: ←/→ one day, ↑/↓ one week, Home/End start and end of the week, PageUp/PageDown one month, Shift+PageUp/PageDown one year.",
      "Enter/Space: pick the date, close, and focus the button. Esc: close and focus the button (APG example).",
    ],
  },
  libraryNotes: {
    "mui:DatePicker": "MUI X",
    "swiftui:DatePicker": "The calendar look is .datePickerStyle(.graphical)",
  },
};

export default term;
