import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "time-input",
  tagline: "A time input where you type the hour and minute directly into fields",
  summary:
    "An input where you type the hour and minute (and AM/PM if needed) directly into fields. It's fast: a few digits and you're done, without spinning a wheel. The browser's <input type=\"time\"> is split into hour and minute segments, and ↑/↓ in a segment change it by 1. Make it clear on screen whether it's 24-hour or you choose AM/PM.",
  usage: [
    "When people who know the exact time enter it quickly, as for alarms, bookings or working hours.",
    "If it's a choice among a few time slots (10:00, 10:30…), a list of buttons is better than a time field.",
    "If the minute step is fixed, match it with step (e.g. 600 seconds = 10 minutes), and say why when a value is out of range.",
  ],
  confusables: [
    { slug: "picker", diff: "A picker's time wheel picks by spinning the hour and minute columns. A time input is faster because you type the digits directly. On phones, the two are sometimes offered together." },
    { slug: "date-input", diff: "A date input has year, month and day fields; a time input has hour and minute fields. The method (typing directly into fields) is the same and the values differ. If you need both, put them side by side." },
  ],
  wrong: [
    { text: "Add an alarm time picker", slug: "picker", why: "A spinning wheel comes out, and you can't type '07:30'. To type digits, say 'time input'." },
    { text: "Make a time dropdown", slug: "dropdown", why: "1,440 items from 00:00 to 23:59 can end up in one list." },
  ],
  anatomy: {
    markup: ["<label for> + <input type=\"time\" min max step>. If you build it yourself, group two fields, hour and minute, with a fieldset.", "If you use AM/PM, that's a field too (or a segment)."],
    aria: ["A custom field is role=\"spinbutton\" + aria-valuenow/aria-valuetext ('7 o'clock').", "Format hint ('e.g. 07:30') via aria-describedby."],
    keyboard: ["Digits: fill the field and move to the next. ↑/↓: change the current field by 1. ←/→: move between fields (native)."],
  },
  libraryNotes: {
    "mui:TimeField": "MUI X",
    "shadcn:DatePicker": "Time Picker example",
  },
};

export default term;
