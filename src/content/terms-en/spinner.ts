import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "spinner",
  tagline: "A spinning 'working' indicator for when you don't know when it will finish",
  summary:
    "An indicator that shows, with a spinning circle, that a task of unknown remaining length is in progress. It is the typical form of an 'indeterminate' progress indicator, which does not know the end. It suits waits of a few seconds; for longer ones, a progress bar showing how much is left is better.",
  usage: [
    "When the wait is roughly 2–10 seconds and the remaining amount is unknown, such as saving with a button or refreshing (Nielsen Norman Group). If it finishes within 1 second, show nothing.",
    "If it exceeds 10 seconds or the remaining amount is known, a progress bar is better; when loading the whole screen's content, a skeleton is better.",
    "If it only spins, you can't tell whether it has stalled — add 'Loading…' text and announce it to screen readers too.",
  ],
  confusables: [
    { slug: "spin", diff: "Spin is the rotating motion itself; a spinner is the component (a spinning circle + announcement text) that uses that motion to signal 'working'." },
    { slug: "linear", diff: "Linear is a curve whose speed does not change; a spinner is the 'working' indicator that keeps rotating that way. Fluent 2 says to use linear where a constant speed is needed, such as rotation." },
    { slug: "skeleton", diff: "A skeleton first shows the shape of the content to be loaded as grey placeholders; a spinner only signals 'working' with a single spinning circle and no shape." },
    { slug: "progress-bar", diff: "A progress bar can fill to show what percent is done; a spinner just spins when the end is unknown." },
    { slug: "doherty-threshold", diff: "The Doherty threshold is the standard of responding so fast (within about 0.4 seconds) that no spinner is needed; a spinner is the indicator that signals waiting when it is slower than that." },
    { slug: "empty-state", diff: "An empty state is the result screen shown when the wait is over and there are 0 results. A spinner indicates that you are still waiting." },
    { slug: "circular-progress", diff: "A circular progress indicator fills a ring from 0→100% to show how much is left (determinate). A spinner just spins when the end is unknown (indeterminate)." },
    { slug: "pull-to-refresh", diff: "Pull to refresh is the whole gesture of pulling and releasing a list plus reloading it. A spinner is one spinning indicator that can be shown during that loading." },
    { slug: "loading-state", diff: "A loading state is the state of a button or area while it is working, and the rules for it; a spinner is the spinning indicator (the visual) used at that time." },
  ],
  wrong: [
    { text: "Make a loading screen", slug: "skeleton", why: "You might get a skeleton of grey placeholders, or a loading window covering the whole screen. If it's a small circle indicator, say spinner." },
    { text: "Add a loading bar", slug: "progress-bar", why: "You get a progress bar that fills horizontally." },
  ],
  anatomy: {
    markup: ["A rotating SVG circle (aria-hidden) + visible text 'Loading…'. The rotation is a CSS transform: rotate animation.", "Put aria-busy=\"true\" on the loading area and remove it when done."],
    aria: ["Announce 'Loading' and 'Loaded' with role=\"status\" (a region that announces quietly) (WCAG 4.1.3).", "Stop the rotation under prefers-reduced-motion. Also see the criterion that endless motion lasting more than 5 seconds must be stoppable (2.2.2)."],
    keyboard: ["There is no keyboard interaction. While loading, don't let focus disappear: keep it on the pressed button, or move it to the results when loading finishes."],
  },
  libraryNotes: {
    "swiftui:ProgressView()": "Without a progress value",
    "compose:CircularProgressIndicator()": "Without a progress value",
    "compose:LoadingIndicator": "Not a spinning circle but an indicator in which a polygon changes shape. Experimental API (opt-in required)",
  },
};

export default term;
