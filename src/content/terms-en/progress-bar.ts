import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "progress-bar",
  tagline: "An indicator that fills a horizontal bar to show what % of a task is done",
  summary:
    "An indicator that fills a horizontal bar to show how far a time-consuming task, such as an upload or installation, has come. When the remaining amount is known, it fills by % as a 'determinate' bar; when it isn't, it is used as an 'indeterminate' bar that moves back and forth inside. It is 'display-only' — the user can't move it.",
  usage: [
    "For tasks taking more than 10 seconds, a progress bar showing what % is done makes the wait bearable (Nielsen Norman Group).",
    "Show the % and the time remaining as text too, and provide a Cancel button if it takes long.",
    "If it shows not the remaining amount but 'a value within an already fixed range' (disk usage, password strength), it is not a progress bar but a meter.",
  ],
  confusables: [
    { slug: "spinner", diff: "A spinner only spins when the end is unknown; a progress bar fills to show what % is done." },
    { slug: "skeleton", diff: "A skeleton screen draws the shape of the content to be loaded in advance; a progress bar shows how far a task has progressed." },
    { slug: "slider", diff: "A slider is an input whose value you change by dragging a handle; a progress bar only displays and can't be moved." },
    { slug: "count-up", diff: "A count up merely raises a fixed number as decoration; a progress bar shows how far a real task has come." },
    { slug: "goal-gradient-effect", diff: "The goal-gradient effect is the principle that people hurry the closer the end appears; a progress bar is the UI that shows that progress." },
    { slug: "scroll-driven-animation", diff: "A 'how far you've read' bar over an article is decoration tied to scroll position, not task progress, so it is built as a scroll-driven animation." },
    { slug: "file-upload", diff: "A file upload is an input for choosing files. The upload progress of each chosen file is shown with a progress bar." },
    { slug: "step-indicator", diff: "A step indicator has a name and a done/current status for each step. A progress bar fills by % with no names." },
    { slug: "circular-progress", diff: "A circular progress indicator shows the same ratio as a ring, fitting narrow square spots. A progress bar fits wide horizontal spots." },
    { slug: "meter", diff: "A meter shows not progress but a current value within a fixed range, such as battery or fuel level (role=\"meter\"). The APG says to use progressbar rather than meter for progress." },
    { slug: "continuity", diff: "The law of continuity is the perceptual principle of reading along a continuous line. IxDF gives the progress bar, which shows work done and work remaining in one line, as an example." },
    { slug: "bullet-chart", diff: "A bullet chart is a chart that compares a metric's actual value against a target line and rating bands. A progress bar shows only how much of a task is finished." },
  ],
  wrong: [
    { text: "Add an upload loading indicator", slug: "spinner", why: "You get a spinning circle, so you can't tell how much is left. If the remaining amount is known, say progress bar." },
    { text: "Add an upload slider", slug: "slider", why: "You get an input the user drags to change." },
  ],
  anatomy: {
    markup: ["<progress max=\"100\" value=\"45\">. Leaving out value makes it indeterminate.", "If you build it yourself, role=\"progressbar\" + aria-valuenow, aria-valuemin and aria-valuemax."],
    aria: ["Name it with <label for> or aria-label ('Photo upload').", "An indeterminate bar has no aria-valuenow. When finished, announce the result with role=\"status\"."],
    keyboard: ["A progress bar doesn't receive focus. Only the accompanying Cancel button is reached with Tab."],
  },
  libraryNotes: {
    "swiftui:ProgressView": ".progressViewStyle(.linear)",
  },
};

export default term;
