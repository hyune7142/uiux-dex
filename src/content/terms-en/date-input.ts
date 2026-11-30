import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "date-input",
  tagline: "A date input where you type the year, month and day directly into fields",
  summary:
    "An input where you type a date as digits directly into year, month and day fields (or a single date-format field). It's the fastest way to enter a date the user already knows, such as a date of birth or an issue date. The UK government design system (GOV.UK) recommends a three-field date input for known dates, and says to use a calendar picker for picking near dates.",
  usage: [
    "Dates the user has memorized or copies from paper, such as a date of birth, a card expiry date or a document issue date.",
    "Keep what goes in each field (year with 4 digits, month, day) and an example ('For example, 1990 3 7') always visible outside the fields.",
    "For errors such as a date that doesn't exist, like February 30, or a birthday in the future, say in text which field is wrong.",
  ],
  confusables: [
    { slug: "date-picker", diff: "A date picker opens a calendar to look and pick; a date input has you type the digits directly. For distant dates a date input is faster; for near dates (bookings) a date picker is." },
    { slug: "text-field", diff: "A text field is a single field that takes any text. A date input splits year, month and day, takes only digits, and checks that the date actually exists." },
    { slug: "otp-input", diff: "An OTP input also has split boxes, but they all hold one digit of the same kind and together form one value. A date input's fields have different meanings: year, month and day." },
    { slug: "time-input", diff: "A time input enters the hour and minute the same way (typing directly into fields). A date input enters the year, month and day." },
    { slug: "calendar", diff: "A calendar is a grid for viewing events by date, not an input. A date input has you type the year, month and day digits directly." },
  ],
  wrong: [
    { text: "Attach a date picker for date of birth", slug: "date-picker", why: "A calendar opens and you have to page back to a distant year, which is tedious. For known dates, a date input you type into is faster (Carbon: a simple input for easily remembered dates)." },
    { text: "Make one field for date of birth", slug: "text-field", why: "You get a text field with no fixed format, so '90.3.7' and '1990/03/07' get mixed together." },
  ],
  anatomy: {
    markup: [
      "Group the three fields as one question with <fieldset> + <legend>, and attach a <label> (Year, Month, Day) to each field.",
      "type=\"text\" + inputmode=\"numeric\" instead of type=\"number\" — the number keypad appears, without leading zeros disappearing or the value changing with the scroll wheel.",
      "If you need a single field, <input type=\"date\"> (the browser handles the format and picker).",
    ],
    aria: [
      "Connect the hint and error text to the group with aria-describedby, and put aria-invalid=\"true\" only on the wrong fields (WCAG 3.3.1).",
      "Use autocomplete (autocomplete=\"bday-day\" etc.) so people don't have to type again.",
    ],
    keyboard: ["Tab moves through the year → month → day fields in order. Avoid automatically moving to the next field once one is full, as it can make corrections harder."],
  },
  libraryNotes: {
    "mui:DateField": "MUI X",
    "shadcn:DatePicker": "Input example",
    "swiftui:DatePicker + .datePickerStyle(.field)": "macOS only",
  },
};

export default term;
