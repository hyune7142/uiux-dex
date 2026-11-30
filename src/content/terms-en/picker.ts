import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "picker",
  tagline: "An input where you pick a value by spinning wheel columns up and down",
  summary:
    "An input where you pick from fixed options, like hours and minutes or AM/PM, by spinning cylinder-shaped columns (wheels) up and down. Several columns sit side by side to form one value, like '2:30 PM'. Apple HIG says a picker \"displays one or more scrollable lists of distinct values that people can choose from\" and has wheels as one of its styles, and the UIKit documentation explains that you rotate the wheels to align the chosen values with a 'selection indicator'. Ionic also has a setting (preferWheel) that shows date and time inputs as a wheel picker instead of a calendar, and a Picker component made of several columns. Android NumberPicker's Material look puts the selected value in the center with the previous and next values above and below. Tapping a date in a calendar grid is a date picker, and typing the numbers directly is a time input or date input — those are separate.",
  usage: [
    "Values with fixed options that are easy to roll with a finger, such as an alarm time or a timer length (phone screens).",
    "If people need to see the day of the week while picking a date, use a date picker (calendar); if they need to enter it quickly with a keyboard, use a time input or date input.",
    "On the web, <input type=\"time\"> brings up the browser's built-in picking screen. If you build the wheel yourself, you also have to build keyboard and screen reader support.",
  ],
  confusables: [
    { slug: "date-picker", diff: "A date picker lets you tap a date in a calendar grid while seeing the days of the week. A picker (wheel) lets you pick a value by spinning cylinder columns." },
    { slug: "dropdown", diff: "A dropdown picks from a single list of text options. A picker places several columns side by side, like hours and minutes, and you pick by spinning the wheels." },
    { slug: "color-picker", diff: "A color picker is a dedicated input for picking a color from swatches or a color area. A picker lets you pick values like a time by spinning a wheel." },
    { slug: "time-input", diff: "A time input has you type the hour and minute numbers directly. A picker's time wheel has you pick by spinning." },
  ],
  wrong: [
    { text: "Make a dropdown for picking a time", slug: "dropdown", why: "You may get one long list from 00:00 to 23:59. To split hours and minutes into columns you spin, say 'wheel picker'." },
    { text: "Add a calendar picker for the alarm time", slug: "date-picker", why: "You get a date calendar. To pick hours and minutes by spinning, say 'wheel picker'." },
  ],
  anatomy: {
    markup: [
      "Default: <input type=\"time\"> — the browser draws the picking screen and handles accessibility. You can also open it from a button with showPicker().",
      "A custom wheel: one list per column, aligning the chosen row with the selection indicator in the middle. Ionic puts a highlight under the selected item and a fade over the unselected items.",
    ],
    aria: [
      "WAI-ARIA APG has no pattern specifically for wheels. Ionic Picker uses role=\"slider\" for each column. This dictionary's demo uses role=\"listbox\" + aria-label for each column, and role=\"option\" + aria-selected for rows.",
      "Give the whole group of columns role=\"group\" and a name ('Alarm time').",
    ],
    keyboard: [
      "Ionic Picker: when a column has focus, the arrow keys move one step, PageUp/PageDown move by larger steps, and Home/End go to the first and last.", "This dictionary's demo: ↑/↓ and Home/End, Tab to the next column.",
    ],
  },
  libraryNotes: {
    "swiftui:Picker + .pickerStyle(.wheel)": "Picker itself is a 'pick one' component independent of its look, so the wheel is specified as a style",
    "compose:ScrollField, TimeScroll": "Numbers and time only; the documentation doesn't describe it as wheel-shaped",
  },
};

export default term;
